import {defineConfig} from '@playwright/test';
const port=Number(process.env.AC_PORT||3000);
const baseURL=process.env.AC_URL||'http://localhost:'+port+'/';
const common=['--enable-gpu','--ignore-gpu-blocklist'];
export default defineConfig({
 testDir:'./tests/browser',
 workers:1,forbidOnly:!!process.env.CI,retries:0,timeout:process.env.CI?135000:75000,expect:{timeout:18000},
 reporter:'list',outputDir:'test-results/browser',
 use:{baseURL,viewport:{width:1024,height:640},screenshot:'only-on-failure',trace:'retain-on-failure'},
 webServer:process.env.AC_URL?undefined:{
  command:'npm --prefix website run dev -- --host localhost --port '+port,
  url:baseURL,reuseExistingServer:!process.env.CI,timeout:120000
 },
 projects:[
  {name:'chromium',use:{browserName:'chromium',launchOptions:{args:[...common,'--enable-unsafe-swiftshader','--use-angle=swiftshader']}}},
  {name:'firefox',use:{browserName:'firefox',launchOptions:{firefoxUserPrefs:{'webgl.force-enabled':true,'webgl.disabled':false,'gfx.webrender.all':true}}}},
  {name:'webkit',use:{browserName:'webkit',launchOptions:{executablePath:process.env.AC_WEBKIT}}},
  {name:'vulkan',use:{browserName:'chromium',channel:'chromium',launchOptions:{args:[...common,'--enable-unsafe-webgpu','--enable-features=Vulkan','--use-angle=vulkan','--use-vulkan=native','--disable-features=SkiaGraphite','--disable-gpu-compositing']}}},
  {name:'dawn',use:{browserName:'chromium',launchOptions:{args:[...common,'--enable-unsafe-webgpu','--enable-unsafe-swiftshader','--use-angle=swiftshader','--use-vulkan=swiftshader','--enable-features=Vulkan','--disable-vulkan-surface']}}}
 ]
});

