// Native Blood ABI in the sandboxed GTK web process. Only the bundled entry
// points get the bridge. JS supplies an ArrayBuffer and 32-bit offsets.
// Numeric arguments are read and checked before borrowing any buffer data.
#include <webkit/webkit-web-process-extension.h>
#include <math.h>
#include <string.h>
#include "circuit.h"

static gboolean range(double address, double count, size_t size, size_t cap) {
    return address >= 16 && address <= cap && (uint32_t)address == address &&
        !((uint32_t)address & 3) && count >= 0 && count <= (cap - (size_t)address) / size &&
        (uint32_t)count == count;
}

static gint dispatch(GPtrArray *values, gpointer unused) {
    (void)unused;
    static const guint arity[] = {8, 5, 10, 10, 2, 5, 1, 3, 4};
    if (values->len < 2 || !jsc_value_is_number(values->pdata[0])) return -1;
    guint op = jsc_value_to_int32(values->pdata[0]);
    if (op >= G_N_ELEMENTS(arity) || values->len != arity[op] + 2) return -1;
    JSCValue *arena = values->pdata[1];
    if (!jsc_value_is_array_buffer(arena)) return -1;
    double v[10] = {0};
    for (guint n = 0; n < arity[op]; n++) {
        JSCValue *arg = values->pdata[n + 2];
        if (!jsc_value_is_number(arg)) return -1;
        v[n] = jsc_value_to_double(arg);
        if (!isfinite(v[n]) || fabs(v[n]) > 1e9) return -1;
    }
    size_t cap = 0;
    unsigned char *base = jsc_value_array_buffer_get_data(arena, &cap);
    if (!base || cap != 4 * 1024 * 1024 || ((uintptr_t)base & 3)) return -2;
    // Blood export wrappers enforce disjoint mutable borrows. Check the entire
    // typed range here, including element count, before deriving any pointers.
#define SPAN(i, type, len) if (!range(v[i], (len), sizeof(type), cap)) return -3
#define ITEM(i, type) SPAN(i, circuit_##type, 1)
#define PTR(i) ((void *)(base + (size_t)v[i]))
#define UINT(i) ((uint32_t)(int32_t)v[i])
    uint32_t result = 0;
    switch (op) {
    case 0:
        ITEM(0, Rider); SPAN(1, circuit_Shape, v[2]);
        ac_step(PTR(0), PTR(1), v[2], v[3], v[4], UINT(5), UINT(6), v[7]);
        break;
    case 1:
        ITEM(0, Rider); ITEM(1, Look); SPAN(2, circuit_Stamp, v[3]);
        result = ac_pose(PTR(0), PTR(1), PTR(2), v[3], UINT(4));
        break;
    case 2:
        SPAN(0, float, v[1]);
        ac_view(PTR(0), v[1], v[2], v[3], v[4], v[5], v[6], v[7], v[8], v[9]);
        break;
    case 3:
        ITEM(0, Rider); SPAN(4, circuit_Stamp, v[5]); SPAN(6, circuit_Shape, v[7]); SPAN(8, uint32_t, v[9]);
        result = ac_live(PTR(0), UINT(1), v[2], UINT(3), PTR(4), v[5], PTR(6), v[7], PTR(8), v[9]);
        break;
    case 4:
        SPAN(0, circuit_Stamp, v[1]);
        result = ac_harbor(PTR(0), v[1]);
        break;
    case 5:
        ITEM(0, Contract); ITEM(1, Rider); SPAN(2, circuit_Gate, v[3]);
        ac_contract(PTR(0), PTR(1), PTR(2), v[3], UINT(4));
        break;
    case 6:
        ITEM(0, Rider); ac_bank(PTR(0)); break;
    case 7:
        ITEM(0, Rider); ac_reward(PTR(0), UINT(1), v[2]); break;
    case 8:
        SPAN(2, circuit_V, v[3]);
        result = ac_walks(UINT(0), v[1], PTR(2), v[3]);
        break;
    }
    return blood_last_trap_code() ? -4 : (gint)result;
}

static void cleared(WebKitScriptWorld *world, WebKitWebPage *page, WebKitFrame *frame, gpointer unused) {
    (void)world; (void)page; (void)unused;
    const char *url = webkit_frame_get_uri(frame);
    if (!webkit_frame_is_main_frame(frame) || !url || !g_str_has_prefix(url, "prism://bay/")) return;
    g_autoptr(JSCContext) js = webkit_frame_get_js_context(frame);
    g_autoptr(JSCValue) fn = jsc_value_new_function_variadic(js, "afterglowBlood",
        G_CALLBACK(dispatch), NULL, NULL, G_TYPE_INT);
    jsc_context_set_value(js, "afterglowBlood", fn);
}

G_MODULE_EXPORT void webkit_web_process_extension_initialize(WebKitWebProcessExtension *extension) {
    (void)extension;
    if (blood_thread_enter() != 0) return;
    g_signal_connect(webkit_script_world_get_default(), "window-object-cleared", G_CALLBACK(cleared), NULL);
}
