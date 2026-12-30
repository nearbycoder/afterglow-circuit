import {ArrowUpRight,ChevronsRight,Gamepad2,Keyboard,Plus,Smartphone} from 'lucide-react';
import {base,play} from '@/lib/root';
import {home} from '@/lib/catalog';

const doc=home+'/blob/main/';
const groups=[
 ['Community',['Join development',doc+'CONTRIBUTING.md'],['Share a route',home+'/discussions'],['Report a problem',home+'/issues/new/choose'],['Buy me a coffee','https://buymeacoffee.com/nearbycoder']],
 ['Under the hood',['Source code',home],['Engine guide',doc+'docs/engine.md'],['Art pipeline',doc+'docs/assets.md']],
 ['Credits',['Contributors',home+'/graphs/contributors'],['Code license',doc+'LICENSE'],['Art & music credits',doc+'ASSETS.md']]
] as const;
export function Notes(){
 return <>
  <section id="updates" className="news"><div className="spread">
   <div className="edition">
    <div><h2>Bay <em>bulletin</em></h2><p>Afterglow Circuit is free and open source. Help build a new shortcut, swap mural designs or tell us where you got stuck.</p>
     <a className="stamp" href={home}>Find us on GitHub <ArrowUpRight/></a></div>
    <div className="bulletin">
     <details open><summary>Release notes <Plus/></summary>
      <h3>0.1 &nbsp; / &nbsp; First broadcast</h3>
      <p>Race Val through the Old Quarter, chase all twelve crew times or carry Prism FM through 95 gates in All Frequencies. Practice 40 moves in the 3D Trick Book. Try F8 for mouse steering, tune your Xbox sticks or turn on the floating joystick for touch. Replay your last eight seconds in Photo mode or send a friend your best ghost from Routes.</p>
      <a href={doc+'CHANGELOG.md'}>Full changelog <ArrowUpRight/></a>
     </details>
     <details><summary>What’s next <Plus/></summary>
      <p>Tell us which line you rode and where you missed a landing. We’re working on longer story routes and testing more controllers and phones.</p>
      <a href={doc+'docs/roadmap.md'}>Development roadmap <ArrowUpRight/></a>
     </details>
     <details><summary>Built in Blood <Plus/></summary>
      <p>The skating engine runs at 120 simulation steps a second. Blood compiles it to WebAssembly. Bloodshot builds the gear, characters and street kit, and a custom WebGPU or WebGL 2 renderer draws every frame.</p>
      <a href="https://blood-lang.org/">Blood <ArrowUpRight/></a> <a href="https://github.com/anomalyco/bloodshot">Bloodshot <ArrowUpRight/></a>
     </details>
     <details><summary>Credits & licenses <Plus/></summary>
      <p>By the Afterglow Circuit contributors. We used OpenAI image generation for the illustrations and OpenAI Sound for the original instrumental recordings. The code is under MIT. Our creative assets use CC BY 4.0 where we hold rights.</p>
      <a href={doc+'ASSETS.md'}>Credits and attribution <ArrowUpRight/></a>
     </details>
    </div>
   </div>
  </div></section>
  <section className="encore" aria-label="Start playing">
   <img src={base+'stills/ride-7.webp'} alt="" loading="lazy"/>
   <div className="spread">
    <h2>See you <br/>on the <em>roof.</em></h2>
    <a className="slab go" href={play}><span>Play now <ChevronsRight strokeWidth={3.1}/></span></a>
    <div className="machines"><span><Keyboard/>Keyboard & mouse</span><span><Gamepad2/>Gamepad</span><span><Smartphone/>Touch</span></div>
   </div>
  </section>
  <footer><div className="spread">
   <a href="#home" aria-label="Back to top"><img src={base+'art/ac.webp'} loading="lazy" alt="AC"/></a>
   {groups.map(([heading,...links])=><div key={heading}><h3>{heading}</h3>{links.map(([name,link])=><a href={link} key={link}>{name}<ArrowUpRight/></a>)}</div>)}
   <small>No accounts, cookies or player tracking. This website counts visitors, page views and play clicks anonymously.<br/>Afterglow Circuit &nbsp; / &nbsp; 0.1</small>
  </div></footer>
 </>
}
