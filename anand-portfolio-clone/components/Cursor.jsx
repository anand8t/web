'use client';
import { useEffect } from 'react';

export default function Cursor() {
  useEffect(() => {
    const cursor = document.createElement('div');
    cursor.className = 'cursor';
    document.body.appendChild(cursor);

    function move(e){
      cursor.style.left = e.clientX + 'px';
      cursor.style.top = e.clientY + 'px';
    }
    window.addEventListener('mousemove', move);

    // magnetic hover
    const magnets = document.querySelectorAll('.magnet');
    function magnetize(e) {
      const mX = e.clientX;
      const mY = e.clientY;
      magnets.forEach(el => {
        const box = el.getBoundingClientRect();
        const centerX = box.left + box.width/2;
        const centerY = box.top + box.height/2;
        const dist = Math.hypot(centerX - mX, centerY - mY);
        if (dist < 120) {
          const dx = (mX - centerX) * 0.15;
          const dy = (mY - centerY) * 0.15;
          el.style.transform = `translate(${dx}px, ${dy}px)`;
          cursor.style.transform = 'translate(-50%, -50%) scale(0.7)';
        } else {
          el.style.transform = '';
          cursor.style.transform = 'translate(-50%, -50%) scale(1)';
        }
      });
    }
    window.addEventListener('mousemove', magnetize);

    return () => {
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mousemove', magnetize);
      cursor.remove();
    };
  }, []);

  return null;
}
