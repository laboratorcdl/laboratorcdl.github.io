/* CDL Studio: native horizontally snapping rails; mouse drag, keyboard and section guidance. */
(() => {
  'use strict';
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  const behavior = () => reduce.matches || document.body.classList.contains('motion-off') ? 'instant' : 'smooth';
  document.querySelectorAll('[data-rail-controls]').forEach(controls => {
    const rail = document.getElementById(controls.dataset.railControls);
    const prev = controls.querySelector('.rail-prev'), next = controls.querySelector('.rail-next');
    if (!rail || !prev || !next) return;
    const cards = [...rail.children];
    const step = () => cards.length > 1
      ? cards[1].offsetLeft - cards[0].offsetLeft
      : rail.clientWidth;
    // Show the real current position on phones, without altering the desktop controls.
    let position = null;
    if (rail.id === 'solution-rail' && cards.length) {
      position = document.createElement('span');
      position.className = 'rail-position';
      position.setAttribute('aria-hidden', 'true');
      controls.prepend(position);
      // Do not let the floating contact shortcuts obscure the mobile card text.
      if ('IntersectionObserver' in window) {
        const contactGuard = new IntersectionObserver(entries => {
          document.body.classList.toggle('solutions-rail-visible', entries[0].isIntersecting);
        }, { threshold: 0.05 });
        contactGuard.observe(rail);
      }
    }
    const refresh = () => {
      prev.disabled = rail.scrollLeft <= 2;
      next.disabled = rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 3;
      if (position) {
        const index = Math.max(0, Math.min(cards.length-1, Math.round(rail.scrollLeft / Math.max(1, step()))));
        const label = (index+1) + ' / ' + cards.length;
        if (position.textContent !== label) position.textContent = label;
      }
    };
    const shift = d => {
      const mode = behavior();
      rail.scrollBy({left:step()*d,behavior:mode});
      if (mode === 'instant') refresh();
    };
    prev.addEventListener('click',()=>shift(-1));next.addEventListener('click',()=>shift(1));
    rail.addEventListener('scroll',refresh,{passive:true});
    rail.addEventListener('scrollend',refresh,{passive:true});
    window.addEventListener('resize',refresh,{passive:true});refresh();
    rail.addEventListener('keydown',e=>{if(e.target!==rail)return;if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();shift(e.key==='ArrowLeft'?-1:1);}});
    let held=false,moved=false,origin=0,start=0,pointer=0;
    rail.addEventListener('pointerdown', e => {
      if(e.pointerType!=='mouse'||e.button!==0)return;
      held=true;moved=false;origin=e.clientX;start=rail.scrollLeft;pointer=e.pointerId;
    });
    rail.addEventListener('pointermove', e => {
      if(!held||e.pointerId!==pointer)return;
      if(Math.abs(e.clientX-origin)>7){moved=true;rail.classList.add('is-dragging');rail.setPointerCapture(pointer);}
      if(moved){rail.scrollLeft=start-(e.clientX-origin);e.preventDefault();}
    });
    const finish=()=>{held=false;rail.classList.remove('is-dragging');setTimeout(()=>{moved=false;},0);};
    rail.addEventListener('pointerup',finish);rail.addEventListener('pointercancel',finish);rail.addEventListener('lostpointercapture',finish);
    rail.addEventListener('click', e=>{if(moved){e.preventDefault();e.stopPropagation();}},true);
    rail.addEventListener('dragstart',e=>e.preventDefault());
  });
  const links=[...document.querySelectorAll('.studio-index a[href^="#"]')];
  const sections=links.map(a=>[a,document.getElementById(a.hash.slice(1))]).filter(x=>x[1]);
  const progress=document.querySelector('.reading-bar span');
  let scheduled=false;
  const update=()=>{
    scheduled=false;
    const max=document.documentElement.scrollHeight-window.innerHeight;
    if(progress)progress.style.width=(max>0?Math.min(100,window.scrollY/max*100):0)+'%';
    let match=null;
    for(const [a,section] of sections){if(section.getBoundingClientRect().top<=Math.min(190,window.innerHeight/3))match=a;}
    if(!match&&sections.length&&sections[0][1].getBoundingClientRect().top<window.innerHeight*.55)match=sections[0][0];
    for(const [a] of sections){if(a===match)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');}
  };
  window.addEventListener('scroll',()=>{if(!scheduled){requestAnimationFrame(update);scheduled=true;}},{passive:true});update();
  /* Existing carousel supplies keyboard, next/previous, touch and play/pause.
     Add pointer swipe for desktop; do not intercept touch/vertical scrolling. */
  document.querySelectorAll('.hero-showcase__viewport').forEach(v=>{
    let x,y,down=false;
    v.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&e.button===0){x=e.clientX;y=e.clientY;down=true;v.setPointerCapture(e.pointerId);}});
    v.addEventListener('pointerup',e=>{if(!down)return;down=false;let dx=e.clientX-x,dy=e.clientY-y;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.3)v.closest('.hero-showcase').querySelector(dx<0?'.hero-showcase__next':'.hero-showcase__prev')?.click();});
    v.addEventListener('pointercancel',()=>down=false);v.addEventListener('dragstart',e=>e.preventDefault());
  });
  /* The lightbox is created by main.js; support mouse and finger swipes there as well. */
  document.addEventListener('pointerdown',e=>{
    const f=e.target.closest('.portfolio-lightbox__figure');if(!f||e.pointerType!=='mouse')return;
    const x=e.clientX,y=e.clientY,id=e.pointerId;
    f.addEventListener('pointerup',event=>{if(event.pointerId!==id)return;const dx=event.clientX-x,dy=event.clientY-y;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.3)f.closest('.portfolio-lightbox').querySelector(dx<0?'.portfolio-lightbox__next':'.portfolio-lightbox__prev')?.click();},{once:true});
  });
})();
