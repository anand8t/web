'use client';
import { useEffect } from 'react';
import { gsap } from 'gsap';

export default function PageTransition(){
  useEffect(()=>{
    const el = document.createElement('div');
    el.style.position = 'fixed';
    el.style.inset = '0';
    el.style.background = '#080808';
    el.style.zIndex = 9998;
    el.style.transformOrigin = 'left';
    document.body.appendChild(el);
    gsap.to(el, { scaleX: 0, duration: 0.9, ease: 'power3.out', transformOrigin: 'left' });
    setTimeout(()=> {
      el.remove();
    }, 1200);
    return ()=> {};
  }, []);
  return null;
}
