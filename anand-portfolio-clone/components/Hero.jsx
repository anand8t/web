'use client';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

export default function Hero(){
  const wrap = useRef(null);
  useEffect(()=>{
    const ctx = gsap.context(()=>{
      const tl = gsap.timeline();
      tl.from('.hero-line', { y: 120, opacity: 0, duration: 1.1, ease: 'power4.out', stagger: 0.08 });
      tl.from('.hero-sub', { y: 40, opacity: 0, duration: 1.1, ease: 'power4.out' }, '-=0.6');
    }, wrap);
    return ()=> ctx.revert();
  },[]);
  return (
    <section className="min-h-screen flex items-center section" ref={wrap}>
      <div className="container">
        <h1 className="heading-xl overflow-hidden">
          <span className="block hero-line">ANAND</span>
        </h1>
        <p className="mt-6 text-xl text-neutral-400 hero-sub">Product Designer | UI/UX | Motion</p>
      </div>
    </section>
  );
}
