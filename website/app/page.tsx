'use client';

import { ArrowDown, ArrowUpRight, AudioLines, ChevronsRight, CirclePlay, Menu, Play, SkipForward } from 'lucide-react';
import { Button } from '@/components/ui/button';

const links = [['Home','home'],['The city','city'],['Skaters','skaters'],['Soundtrack','soundtrack'],['Updates','updates']];
export default function Home() {
  return (
    <main>
      <header className="mast">
        <a className="brand" aria-label="Afterglow Circuit home" href="#home"><img src="/art/ac.webp" alt="AC"/></a>
        <nav>{links.map(([title,id]) => <a key={id} className={id === 'home' ? 'current' : ''} href={'#'+id}>{title}</a>)}</nav>
        <div className="utility">
          <Button variant="ghost" className="audioToggle"><AudioLines/>Sound off</Button>
          <a href="https://github.com/nearbycoder/afterglow-circuit" target="_blank" rel="noopener">GitHub <ArrowUpRight size={19}/></a>
          <Button className="burger" aria-label="Menu"><Menu/></Button>
        </div>
      </header>
      <section className="hero" id="home">
        <div className="cover"><img src="/art/high-tide.webp" alt="" fetchPriority="high"/></div>
        <div className="heroInner">
          <h1><img src="/art/title.webp" alt="Afterglow Circuit" fetchPriority="high"/></h1>
          <p>Open-world inline skating in Prism Bay.</p>
          <div className="actions">
            <a className="slab go" href="/play"><span>Play now <ChevronsRight strokeWidth={3.1}/></span></a>
            <Button className="slab watch"><span><CirclePlay/> Watch trailer</span></Button>
          </div>
        </div>
        <div className="heroFoot">
          <a href="#city" className="scroll"><ArrowDown size={20} strokeWidth={2.5}/>Scroll to explore</a>
          <div className="player">
            <div className="sleeve"></div>
            <div className="track"><strong>Sunskip</strong><small>Prism FM</small></div>
            <Button aria-label="Play Sunskip"><Play fill="currentColor"/></Button>
            <Button aria-label="Next track"><SkipForward fill="currentColor"/></Button>
          </div>
        </div>
      </section>
    </main>
  );
}
