// Exercise exactly the files that will go to Pages, including subpath links,
// offline navigation and byte-range requests. Always shut down our own host.
import {spawn} from 'node:child_process';
import {setTimeout as delay} from 'node:timers/promises';
const port=process.env.AC_PORT||'4174';
const base='http://127.0.0.1:'+port+(process.env.AC_BASE||'/');
const host=spawn(process.execPath,['tools/serve.mjs'],{env:{...process.env,AC_PORT:port},stdio:'inherit'});
try{
 let ready=false;
 for(let attempt=0;attempt<50;attempt++){
  if(host.exitCode!==null)break;
  try{
   const res=await fetch(base+'release.json');
   ready=res.ok&&!!(await res.json()).revision;
   if(ready)break;
  }catch{}
  await delay(100);
 }
 if(!ready)throw Error('Build this AC_BASE with npm run build first, and ensure port '+port+' is free.');
 const args=process.argv.slice(2);
 if(!args.some(s=>s.startsWith('--project')))args.push('--project=chromium');
 const suite=spawn(process.execPath,['node_modules/@playwright/test/cli.js','test',...args],{
  env:{...process.env,AC_URL:base},stdio:'inherit'
 });
 process.exitCode=await new Promise((resolve,reject)=>{
  suite.on('error',reject);suite.on('exit',code=>resolve(code??1));
 });
}finally{host.kill()}
