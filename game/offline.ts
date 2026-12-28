// Distributed only by the static release. The Linux build is self-contained.
export function offlinePanel(){
 if(!document.querySelector('meta[name=afterglow-offline]')||!('serviceWorker' in navigator))return '';
 return '<h3>Offline play</h3><p id="pack-status" aria-live="polite">Checking the city download…</p><button id="pack-city" disabled>Download city + radio</button>';
}
export function attachPack(root:HTMLElement){
 const note=root.querySelector<HTMLElement>('#pack-status'),btn=root.querySelector<HTMLButtonElement>('#pack-city');
 if(!note||!btn)return;
 let saved=false;
 function status(available:boolean){
  saved=available;btn!.disabled=false;
  note!.textContent=available?'All seven districts and 21 tracks are saved for offline play. Your browser may clear downloads to free space.':'Keep the game and all 21 tracks on this device. About 40 MB including artwork. The trailer streams online.';
  btn!.textContent=available?'Remove offline download':'Download city + radio';
 }
 async function use(command:string){
  const button=btn!,label=note!;
  button.disabled=true;
  const fail=()=>{
   button.disabled=false;
   label.textContent='The offline download is unavailable. Check the connection and free space, then try again.';
  };
  let timer=setTimeout(fail,12000);
  const channel=new MessageChannel();
  try{
   const target=await navigator.serviceWorker.ready;
   if(!target.active||!button.isConnected){clearTimeout(timer);return}
   channel.port1.onmessage=({data})=>{
    clearTimeout(timer);
    if(data.done){
     timer=setTimeout(fail,60000);
     label.textContent='Saving Prism Bay  •  '+data.done+' / '+data.total;
    }else{
     channel.port1.close();
     if(data.error)fail();else status(data.ready);
    }
   };
   target.active.postMessage(command,[channel.port2]);
  }catch{clearTimeout(timer);fail()}
 }
 btn.onclick=()=>{
  note.textContent=saved?'Removing the offline copy…':'Preparing the city…';
  void use(saved?'pack-clear':'pack-save');
 };
 void use('pack-status');
}
