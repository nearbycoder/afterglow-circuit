// Linux desktop shell. Assets are served only from this install, with no
// listening socket or local HTTP daemon. The game runs in a sandboxed process.
#include <webkit/webkit.h>
#include <libsoup/soup.h>
#include <gst/gst.h>
#include <string.h>

static gboolean self_test;
static int test_result = 1;
static char *directory;
static const char origin[] = "prism://bay/";

static const char *media_type(const char *path) {
    static const char *types[][2] = {
        {".html","text/html"}, {".js","text/javascript"},
        {".json","application/json"}, {".css","text/css"},
        {".webmanifest","application/manifest+json"}, {".woff2","font/woff2"},
        {".webp","image/webp"}, {".png","image/png"}, {".bin","application/octet-stream"},
        {".mp3","audio/mpeg"}, {".mp4","video/mp4"}, {".webm","video/webm"}, {".vtt","text/vtt"}
    };
    for (guint i = 0; i < G_N_ELEMENTS(types); i++)
        if (g_str_has_suffix(path, types[i][0])) return types[i][1];
    return NULL;
}

static void resource(WebKitURISchemeRequest *req, gpointer unused) {
    (void)unused;
    const char *uri = webkit_uri_scheme_request_get_uri(req);
    const char *path = webkit_uri_scheme_request_get_path(req);
    g_autoptr(GError) error = NULL;
    if (!strcmp(path, "/play") || !strcmp(path, "/play/")) path = "/play/index.html";
    if (!strcmp(path, "/")) path = "/index.html";
    const char *mime = media_type(path);
    gboolean ok = g_str_has_prefix(uri, origin) && mime && !strstr(path, "..");
    for (const char *s = path; *s; ++s)
        if (!g_ascii_isalnum(*s) && !strchr("_./-", *s)) ok = FALSE;
    if (!ok) {
        g_set_error_literal(&error, G_IO_ERROR, G_IO_ERROR_NOT_FOUND, "Unknown package resource");
        webkit_uri_scheme_request_finish_error(req, error);
        return;
    }
    g_autofree char *full = g_build_filename(directory, "data", path+1, NULL);
    g_autoptr(GMappedFile) file = g_mapped_file_new(full, FALSE, &error);
    if (!file) {
        g_warning("Could not open %s", path);
        webkit_uri_scheme_request_finish_error(req, error);
        return;
    }
    g_autoptr(GBytes) data = g_mapped_file_get_bytes(file);
    SoupMessageHeaders *in = webkit_uri_scheme_request_get_http_headers(req);
    SoupMessageHeaders *out = soup_message_headers_new(SOUP_MESSAGE_HEADERS_RESPONSE);
    soup_message_headers_append(out, "Content-Type", mime);
    soup_message_headers_append(out, "Access-Control-Allow-Origin", "prism://bay");
    soup_message_headers_append(out, "Accept-Ranges", "bytes");
    soup_message_headers_append(out, "X-Content-Type-Options", "nosniff");
    if (g_str_has_suffix(path, ".html"))
        soup_message_headers_append(out, "Content-Security-Policy",
            "default-src 'self' prism:; style-src 'self' prism: 'unsafe-inline'; img-src 'self' prism: data: blob:; "
            "media-src 'self' prism: blob:; object-src 'none'; frame-src 'none'; base-uri 'none'");
    SoupRange *ranges = NULL;
    int count = 0;
    gsize length = g_bytes_get_size(data);
    int status = 200;
    if (in && soup_message_headers_get_ranges(in, length, &ranges, &count)) {
        if (count && ranges[0].start >= 0 && ranges[0].end >= ranges[0].start &&
                ranges[0].end < (goffset)length) {
            goffset start = ranges[0].start, end = ranges[0].end;
            soup_message_headers_set_content_range(out, start, end, length);
            GBytes *part = g_bytes_new_from_bytes(data, start, end-start+1);
            g_bytes_unref(data);
            data = part;
            status = 206;
        }
        soup_message_headers_free_ranges(in, ranges);
    }
    g_autoptr(GInputStream) stream = g_memory_input_stream_new_from_bytes(data);
    g_autoptr(WebKitURISchemeResponse) response = webkit_uri_scheme_response_new(stream, g_bytes_get_size(data));
    webkit_uri_scheme_response_set_http_headers(response, out);
    webkit_uri_scheme_response_set_content_type(response, mime);
    webkit_uri_scheme_response_set_status(response, status, NULL);
    webkit_uri_scheme_request_finish_with_response(req, response);
}

static gboolean navigate(WebKitWebView *view, WebKitPolicyDecision *decision,
                         WebKitPolicyDecisionType type, gpointer unused) {
    (void)view; (void)unused;
    if (type == WEBKIT_POLICY_DECISION_TYPE_RESPONSE) return FALSE;
    WebKitNavigationAction *action = webkit_navigation_policy_decision_get_navigation_action(
        WEBKIT_NAVIGATION_POLICY_DECISION(decision));
    const char *uri = webkit_uri_request_get_uri(webkit_navigation_action_get_request(action));
    if (g_str_has_prefix(uri, origin) || g_str_has_prefix(uri, "blob:prism://bay/")) return FALSE;
    webkit_policy_decision_ignore(decision);
    if (g_str_has_prefix(uri,"https://") && webkit_navigation_action_is_user_gesture(action))
        g_app_info_launch_default_for_uri(uri, NULL, NULL);
    return TRUE;
}

static gboolean timeout_test(gpointer app) {
    g_printerr("Desktop test timed out.\n");
    g_application_quit(app);
    return G_SOURCE_REMOVE;
}

static gboolean check_game(gpointer view);
static void checked(GObject *view, GAsyncResult *res, gpointer unused) {
    (void)unused;
    g_autoptr(GError) error = NULL;
    g_autoptr(JSCValue) result = webkit_web_view_evaluate_javascript_finish(WEBKIT_WEB_VIEW(view), res, &error);
    g_autofree char *answer = result ? jsc_value_to_string(result) : g_strdup(error->message);
    if (!g_strcmp0(answer,"loading")) {g_timeout_add(250, check_game, view);return;}
    test_result = !g_str_has_prefix(answer, "OK ");
    g_print("Desktop check    %s\n", answer);
    g_application_quit(g_application_get_default());
}

static gboolean check_game(gpointer view) {
    // Exercise movement, an isolated preview and a native clean landing.
    // The desktop package intentionally contains no Wasm fallback.
    const char *probe =
        "(()=>{const q=s=>document.querySelector(s),loader=q('#loader');"
        "if(!loader)return 'loading';"
        "if(!q('#loader button').hidden)return 'Load failure '+q('#loader output').innerText;"
        "if(!loader.hidden)return 'loading';"
        "if(typeof afterglowBlood!=='function')return 'No extension';"
        "if(!window.__acPressed){window.__acPressed=true;"
        "q('#stage').dispatchEvent(new KeyboardEvent('keydown',{key:'w',code:'KeyW',bubbles:true}));return 'loading'}"
        "const km=window.__acSpeed||Number(q('#speed')?.textContent);if(!(km>18))return 'loading';"
        "const key=(code,kind='keydown')=>window.dispatchEvent(new KeyboardEvent(kind,{code,bubbles:true}));"
        "if(!window.AudioContext&&!q('#btn-sound')?.title.includes('unavailable'))return 'Silent HUD not set';"
        "if(!window.__acCheck){window.__acSpeed=km;key('KeyW','keyup');key('Escape');"
        "q('[data-act=trickbook]').click();q('[data-act=move-17]').click();"
        "window.__acCheck=1;return 'loading'}"
        "if(__acCheck===1){if(!q('#model')||!q('#move-cue')?.textContent.includes('L'))return 'No flip cue';"
        "q('[data-act=try]').click();window.__acCheck=2;return 'loading'}"
        "if(__acCheck===2){if(!q('#pause').hidden)return 'loading';"
        "key('KeyL');key('KeyL','keyup');window.__acCheck=3;return 'loading'}"
        "if(!q('.conversation'))return 'loading';"
        "const stage=q('#stage');const profile=JSON.parse(localStorage.getItem('afterglow-circuit:1'));"
        "if(profile?.latestZone!==0)return 'No persistent profile';"
        "if(!profile.stamps?.includes(17)||!profile.records['trick-17'])return 'Missing stamp';"
        "return 'OK native Blood  '+km+' km/h  '+stage.width+'x'+stage.height+'  flip and storage ready  '+(window.AudioContext?'Web Audio':'silent')})()";
    webkit_web_view_evaluate_javascript(view, probe, -1, NULL, NULL, NULL, checked, NULL);
    return G_SOURCE_REMOVE;
}

// Some WebKitGTK builds terminate the web process on the first AudioContext
// when the automatic output plugin is absent. Probe it in the host before
// enabling Web Audio. Do not open an output device or play test sounds.
static gboolean audio_ready(void) {
    if (g_strcmp0(g_getenv("AC_NO_AUDIO"), "1") == 0) return FALSE;
    if (!gst_init_check(NULL, NULL, NULL)) return FALSE;
    g_autoptr(GstElement) sink = gst_element_factory_make("autoaudiosink", NULL);
    return sink != NULL;
}

static void activate(GtkApplication *app, gpointer unused) {
    (void)unused;
    GtkWidget *window = gtk_application_window_new(app);
    gboolean audio = audio_ready();
    if (!audio) g_printerr("Starting without sound. Check AC_NO_AUDIO and the GStreamer autoaudiosink plugin.\n");
    gtk_window_set_title(GTK_WINDOW(window), audio ? "Afterglow Circuit" : "Afterglow Circuit · Sound unavailable");
    gtk_window_set_default_size(GTK_WINDOW(window), self_test ? 920 : 1280, self_test ? 560 : 760);
    WebKitWebContext *context = webkit_web_context_get_default();
    g_autofree char *extensions = g_build_filename(directory, "extensions", NULL);
    webkit_web_context_add_path_to_sandbox(context, extensions, TRUE);
    webkit_web_context_set_web_process_extensions_directory(context, extensions);
    webkit_web_context_register_uri_scheme(context, "prism", resource, NULL, NULL);
    WebKitSecurityManager *security = webkit_web_context_get_security_manager(context);
    webkit_security_manager_register_uri_scheme_as_cors_enabled(security, "prism");
    webkit_security_manager_register_uri_scheme_as_secure(security, "prism");
    WebKitWebView *view = WEBKIT_WEB_VIEW(webkit_web_view_new());
    WebKitSettings *settings = webkit_web_view_get_settings(view);
    webkit_settings_set_enable_webgl(settings, TRUE);
    webkit_settings_set_enable_fullscreen(settings, TRUE);
    webkit_settings_set_enable_webaudio(settings, audio);
    webkit_settings_set_enable_write_console_messages_to_stdout(settings, self_test);
    g_signal_connect(view,"decide-policy",G_CALLBACK(navigate),NULL);
    gtk_window_set_child(GTK_WINDOW(window),GTK_WIDGET(view));
    gtk_window_present(GTK_WINDOW(window));
    webkit_web_view_load_uri(view, self_test ? "prism://bay/play/#zone-0" : "prism://bay/play/");
    if (self_test) {
        g_timeout_add(400, check_game, view);
        g_timeout_add_seconds(35, timeout_test, app);
    }
}

int main(int argc, char **argv) {
    g_autofree char *exe = g_file_read_link("/proc/self/exe", NULL);
    if (!exe) return 2;
    directory = g_path_get_dirname(exe);
    self_test = argc == 2 && strcmp(argv[1],"--self-test") == 0;
    g_set_application_name("Afterglow Circuit");
    g_set_prgname("afterglow-circuit");
    g_autoptr(GtkApplication) app = gtk_application_new("org.prismbay.AfterglowCircuit", G_APPLICATION_NON_UNIQUE);
    g_signal_connect(app,"activate",G_CALLBACK(activate),NULL);
    int code = g_application_run(G_APPLICATION(app), self_test ? 1 : argc, argv);
    g_free(directory);
    return self_test ? test_result : code;
}
