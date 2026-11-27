(() => {
  'use strict';
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const glyphs = {
    F:['11111','10000','10000','11110','10000','10000','10000'],
    I:['11111','00100','00100','00100','00100','00100','11111'],
    D:['11110','10001','10001','10001','10001','10001','11110'],
    G:['01111','10000','10000','10111','10001','10001','01111'],
    E:['11111','10000','10000','11110','10000','10000','11111'],
    T:['11111','00100','00100','00100','00100','00100','00100'],
    R:['11110','10001','10001','11110','10100','10010','10001'],
    Y:['10001','10001','01010','00100','00100','00100','00100']
  };
  const WORD = 'FIDGETRY';
  const VIEW_W = WORD.length * 84 - 14;
  const wordmark = document.querySelector('#pixel-wordmark');
  wordmark.setAttribute('viewBox', `0 0 ${VIEW_W + 6} 112`);
  const cells = [];
  let shadowPath = '';
  let markup = '';
  [...WORD].forEach((letter, character) => glyphs[letter].forEach((row, y) => [...row].forEach((pixel, x) => {
    if (pixel !== '1') return;
    const left = (character * 6 + x) * 14;
    const top = y * 14 + 3;
    shadowPath += `M${left+4} ${top+5}h13v13h-13z`;
    markup += `<rect class="pixel-cell" style="--d:${character*70 + y*28 + x*12}ms" x="${left}" y="${top}" width="13" height="13" fill="currentColor"/>`;
    cells.push({x:left+6.5,y:top+6.5});
  })));
  wordmark.innerHTML = `<title>Fidgetry — made of tiny squares</title><path class="wordmark-shadow" d="${shadowPath}"/><g>${markup}</g>`;
  const rects = [...wordmark.querySelectorAll('.pixel-cell')];
  let wordmarkFrame;
  let latestPointer;
  wordmark.addEventListener('pointermove', event => {
    if (reducedMotion.matches || document.body.classList.contains('motion-paused')) return;
    const bounds = wordmark.getBoundingClientRect();
    latestPointer = {x:(event.clientX-bounds.left)/bounds.width*(VIEW_W+6),y:(event.clientY-bounds.top)/bounds.height*112};
    if (wordmarkFrame) return;
    wordmarkFrame = requestAnimationFrame(() => {
      wordmarkFrame = null;
      rects.forEach((rect,index) => {
        const distance = Math.hypot(cells[index].x-latestPointer.x,cells[index].y-latestPointer.y);
        rect.style.setProperty('--lift', `${distance<55 ? -Math.pow(1-distance/55,1.2)*20 : 0}px`);
      });
    });
  });
  wordmark.addEventListener('pointerleave', () => {
    cancelAnimationFrame(wordmarkFrame); wordmarkFrame = null;
    rects.forEach(rect => rect.style.removeProperty('--lift'));
  });

  const stage = document.querySelector('#motion-stage');
  const mascot = document.querySelector('[data-mascot]');
  const pause = document.querySelector('[data-motion-toggle]');
  const gif = document.querySelector('#hero-gif');
  const palette = ['#c6f432','#ff5498','#58c8ff','#ffd23f','#ff6b4a'];
  let x = 40;
  let y = 47;
  let paused = reducedMotion.matches;
  let dragging = null;
  let moved = false;
  let jumpTimeout;
  function setPosition(nextX,nextY) {
    x=Math.max(10,Math.min(90,nextX)); y=Math.max(17,Math.min(83,nextY));
    stage.style.setProperty('--dot-x',`${x}%`);stage.style.setProperty('--dot-y',`${y}%`);
    document.querySelector('[data-coordinate-x]').textContent=String(Math.round(x*9)).padStart(3,'0');
    document.querySelector('[data-coordinate-y]').textContent=String(Math.round(y*6)).padStart(3,'0');
  }
  function syncAnimation() {
    stage.dataset.paused=String(paused);
    document.body.classList.toggle('motion-paused',paused);
    pause.setAttribute('aria-pressed',String(paused));
    pause.setAttribute('aria-label',`${paused?'Play':'Pause'} playground animation`);
    pause.innerHTML=`<svg aria-hidden="true"><use href="assets/pixel/icons.svg#${paused?'play':'pause'}"/></svg><span>${paused?'Play':'Pause'}</span>`;
    const still = paused || document.hidden;
    const source = still?'assets/pixel/dot-still.svg':'assets/pixel/dot-hop.gif';
    if (gif.getAttribute('src')!==source) gif.src=source;
  }
  function burst(count=16,originX=x,originY=y) {
    if (stage.querySelectorAll('.pixel-particle').length>100) return;
    for(let i=0;i<count;i++) {
      const particle=document.createElement('i');
      particle.className='pixel-particle'; particle.setAttribute('aria-hidden','true');
      const angle=i/count*Math.PI*2;
      particle.style.setProperty('--particle-x',`${originX}%`);
      particle.style.setProperty('--particle-y',`${originY}%`);
      particle.style.setProperty('--particle-color',palette[i%palette.length]);
      particle.style.setProperty('--travel-x',`${Math.cos(angle)*(45+(i%4)*19)}px`);
      particle.style.setProperty('--travel-y',`${Math.sin(angle)*65-35}px`);
      particle.style.setProperty('--particle-turn',`${(i%5-2)*90}deg`);
      stage.append(particle);setTimeout(()=>particle.remove(),1000);
    }
  }
  function jump() {
    if(moved) return;
    mascot.classList.remove('is-jumping');
    requestAnimationFrame(()=>mascot.classList.add('is-jumping'));
    clearTimeout(jumpTimeout);jumpTimeout=setTimeout(()=>mascot.classList.remove('is-jumping'),700);
    burst(9);
  }
  document.querySelectorAll('[data-scene-mode]').forEach(button=>button.addEventListener('click',()=>{
    stage.dataset.mode=button.dataset.sceneMode;
    document.querySelectorAll('[data-scene-mode]').forEach(item=>item.setAttribute('aria-pressed',String(item===button)));
  }));
  pause.addEventListener('click',()=>{paused=!paused;syncAnimation();});
  document.querySelector('[data-burst]').addEventListener('click',()=>{burst(28,50,48);jump();});
  mascot.addEventListener('click',jump);
  mascot.addEventListener('pointerdown',event=>{
    if(event.button!==0) return;
    dragging={id:event.pointerId,startX:event.clientX,startY:event.clientY,x,y};moved=false;
    mascot.setPointerCapture(event.pointerId);
  });
  mascot.addEventListener('pointermove',event=>{
    if(!dragging||dragging.id!==event.pointerId) return;
    const bounds=stage.getBoundingClientRect();
    if(Math.hypot(event.clientX-dragging.startX,event.clientY-dragging.startY)>4) moved=true;
    if(moved) setPosition(dragging.x+(event.clientX-dragging.startX)/bounds.width*100,dragging.y+(event.clientY-dragging.startY)/bounds.height*100);
  });
  const release=event=>{
    if(dragging?.id!==event.pointerId) return;
    if(mascot.hasPointerCapture(event.pointerId)) mascot.releasePointerCapture(event.pointerId);
    if(moved) burst(8);dragging=null;setTimeout(()=>{moved=false;},0);
  };
  mascot.addEventListener('pointerup',release);mascot.addEventListener('pointercancel',release);
  mascot.addEventListener('keydown',event=>{
    const directions={ArrowLeft:[-3,0],ArrowRight:[3,0],ArrowUp:[0,-3],ArrowDown:[0,3]};
    const direction=directions[event.key];if(!direction) return;
    event.preventDefault();setPosition(x+direction[0],y+direction[1]);
  });
  const header=document.querySelector('.pixel-header');
  window.addEventListener('scroll',()=>header.classList.toggle('is-scrolled',scrollY>15),{passive:true});
  reducedMotion.addEventListener('change',()=>{paused=reducedMotion.matches;syncAnimation();});
  document.addEventListener('visibilitychange',()=>{
    document.body.classList.toggle('home-motion-suspended',document.hidden);syncAnimation();
  });
  setPosition(x,y);syncAnimation();
})();
