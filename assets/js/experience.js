/* CDL Studio Experience V16: progressive enhancement, no dependencies or data transmission. */
(() => {
  'use strict';
  const qs=(r,s)=>r.querySelector(s), qsa=(r,s)=>[...r.querySelectorAll(s)];
  const pref=window.matchMedia('(prefers-reduced-motion: reduce)');
  let localOff=false;
  try { localOff=sessionStorage.getItem('cdl-motion-off')==='1'; }catch{}
  const applyMotion=()=>{
    const disabled=localOff||pref.matches;
    document.body.classList.toggle('motion-off',disabled);
    document.documentElement.classList.toggle('motion-off',disabled);
    qsa(document,'[data-motion-toggle]').forEach(btn=>{
      btn.hidden=false;btn.setAttribute('aria-pressed',String(disabled));
      btn.textContent=btn.dataset.labelOn;
      btn.disabled=pref.matches;
    });
    document.dispatchEvent(new Event('cdl-motion-change'));
  };
  applyMotion();
  pref.addEventListener?.('change',applyMotion);
  qsa(document,'[data-motion-toggle]').forEach(btn=>btn.addEventListener('click',()=>{
    localOff=!localOff;
    try{sessionStorage.setItem('cdl-motion-off',localOff?'1':'0')}catch{}
    applyMotion();
  }));
  function pulse(el,cls){
    if(!el)return;
    el.classList.remove(cls);void el.offsetWidth;el.classList.add(cls);
  }
  const motionTargets=qsa(document,'.motion-explorer,.motion-visual-grid,.motion-flow,.motion-portfolio-tools,.motion-context-image,.motion-guide-search');
  if('IntersectionObserver' in window){
    const obs=new IntersectionObserver(entries=>{
      entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('motion-arrived');obs.unobserve(e.target);}});
    },{threshold:.12});
    motionTargets.forEach(el=>obs.observe(el));
  }
  qsa(document,'[data-explorer]').forEach(root=>{
    const nodes=qsa(root,'.motion-detail'), image=qs(root,'.motion-explorer-visual img'), title=qs(root,'[data-explore-title]');
    const actions=qs(root,'.motion-explorer-actions');
    const select=details=>{
      if(!details.open)return;
      const next=details.dataset.art;
      const heading=qs(details,'summary h2,summary h3');
      if(image && next && image.getAttribute('src')!==next){
        image.setAttribute('src',next);pulse(image,'motion-image-change');
      }
      if(heading&&title){title.textContent=heading.textContent.trim();pulse(title,'motion-copy-change');}
    };
    nodes.forEach(details=>details.addEventListener('toggle',()=>select(details)));
    if(actions){
      actions.hidden=false;
      qs(actions,'[data-details-expand]')?.addEventListener('click',()=>nodes.forEach(n=>{n.open=true;}));
      qs(actions,'[data-details-collapse]')?.addEventListener('click',()=>nodes.forEach(n=>{n.open=false;}));
    }
  });
  qsa(document,'[data-checklist]').forEach(root=>{
    const checks=qsa(root,'input[type=checkbox]'),count=qs(root,'.motion-check-count'),progress=qs(root,'progress');
    const update=()=>{
      const n=checks.filter(i=>i.checked).length;
      if(count)count.textContent=root.dataset.checkedLabel+': '+n+'/'+checks.length;
      if(progress)progress.value=n;
    };
    checks.forEach(c=>c.addEventListener('change',update));
    qs(root,'.motion-reset')?.addEventListener('click',()=>{checks.forEach(i=>i.checked=false);update();});
    update();
  });
  const normalize=s=>s.toLocaleLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim();
  qsa(document,'[data-guide-search]').forEach(root=>{
    const grid=qs(document,'[data-guide-grid]'),input=qs(root,'input'),count=qs(root,'[data-guide-count]'),empty=qs(root,'[data-guide-empty]');
    if(!grid||!input)return;
    const cards=qsa(grid,'article');root.hidden=false;
    const apply=()=>{
      const query=normalize(input.value);
      let shown=0;cards.forEach(card=>{const match=normalize(card.textContent).includes(query);card.hidden=!match;if(match)shown++;});
      count.textContent=root.dataset.resultsLabel+': '+shown+' / '+cards.length;
      empty.hidden=shown!==0;
    };
    input.addEventListener('input',apply);apply();
  });
  qsa(document,'[data-portfolio-filters]').forEach(root=>{
    const cards=qsa(document,'#motion-portfolio-grid .portfolio-item'),buttons=qsa(root,'[data-filter]'),count=qs(root,'.motion-filter-count');
    if(!cards.length)return;root.hidden=false;
    buttons.forEach(btn=>btn.addEventListener('click',()=>{
      const filter=btn.dataset.filter;let visible=0;
      cards.forEach(card=>{const show=filter==='all'||card.dataset.category===filter;card.hidden=!show;if(show)visible++;});
      buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));
      count.textContent=visible+' / '+cards.length;
    }));
  });
  qsa(document,'[data-flow]').forEach(root=>{
    const steps=qsa(root,'[data-flow-index]'),prev=qs(root,'.motion-flow-prev'),next=qs(root,'.motion-flow-next'),title=qs(root,'[data-flow-title]'),desc=qs(root,'[data-flow-text]'),counter=qs(root,'.motion-flow-count'),media=qs(root,'.motion-flow-media'),image=qs(root,'.motion-flow-media img');
    let active=0, start=null;
    const show=(index,focus=false)=>{
      active=Math.min(steps.length-1,Math.max(0,index));const step=steps[active];
      if(!step)return;
      steps.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===active)));
      prev.disabled=active===0;next.disabled=active===steps.length-1;
      title.textContent=step.dataset.title;desc.textContent=step.dataset.desc;
      image.setAttribute('src',step.dataset.art);counter.textContent=root.dataset.stepLabel+' '+(active+1)+'/'+steps.length;
      pulse(image,'motion-image-change');pulse(title.parentElement,'motion-copy-change');
      if(focus)step.focus();
    };
    steps.forEach((b,i)=>b.addEventListener('click',()=>show(i)));
    prev.addEventListener('click',()=>show(active-1));next.addEventListener('click',()=>show(active+1));
    root.addEventListener('keydown',e=>{if(e.target.closest('[data-flow-index]')&&(e.key==='ArrowRight'||e.key==='ArrowLeft')){e.preventDefault();show(active+(e.key==='ArrowRight'?1:-1),true);}});
    media.style.touchAction='pan-y';
    media.addEventListener('pointerdown',e=>{if(e.isPrimary&&e.button===0){start={id:e.pointerId,x:e.clientX,y:e.clientY};media.setPointerCapture?.(e.pointerId);}});
    media.addEventListener('pointerup',e=>{if(!start||start.id!==e.pointerId)return;const dx=e.clientX-start.x,dy=e.clientY-start.y;start=null;if(Math.abs(dx)>50&&Math.abs(dx)>1.3*Math.abs(dy))show(active+(dx<0?1:-1));});
    media.addEventListener('pointercancel',()=>start=null);media.addEventListener('dragstart',e=>e.preventDefault());
  });
  // Keep the active item visible within a horizontally scrollable section index.
  const index=qs(document,'.studio-index-links');
  if(index&&'MutationObserver' in window){
    const watch=new MutationObserver(()=>{
      const active=qs(index,'[aria-current=location]');if(!active)return;
      const a=active.getBoundingClientRect(),b=index.getBoundingClientRect();
      if(a.left<b.left||a.right>b.right)index.scrollLeft+=a.left-b.left-(b.width-a.width)/2;
    });
    watch.observe(index,{subtree:true,attributes:true,attributeFilter:['aria-current']});
  }
})();
