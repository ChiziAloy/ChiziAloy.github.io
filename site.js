"use strict";
const toggler=document.querySelector("[data-menu]"),nav=document.querySelector(".main-nav");
function closeMenu(){if(toggler&&nav){toggler.setAttribute("aria-expanded","false");nav.classList.remove("open")}}
if(toggler&&nav){toggler.addEventListener("click",()=>{const open=toggler.getAttribute("aria-expanded")==="true";toggler.setAttribute("aria-expanded",String(!open));nav.classList.toggle("open",!open)});nav.addEventListener("click",e=>{if(e.target.closest("a"))closeMenu()});document.addEventListener("keydown",e=>{if(e.key==="Escape")closeMenu()})}
const filters=[...document.querySelectorAll("[data-filter]")],cards=[...document.querySelectorAll("[data-category]")];
filters.forEach(button=>button.addEventListener("click",()=>{filters.forEach(b=>b.setAttribute("aria-pressed",String(b===button)));let count=0;cards.forEach(card=>{const show=button.dataset.filter==="All"||card.dataset.category===button.dataset.filter;card.hidden=!show;if(show)count++});const status=document.querySelector("#project-status");if(status)status.textContent=count+" projects shown"}));
document.querySelectorAll("[data-print]").forEach(b=>b.addEventListener("click",()=>window.print()));
document.querySelectorAll("[data-copy]").forEach(button=>button.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(button.dataset.copy);button.textContent="Copied";setTimeout(()=>{button.textContent="Copy email"},1700)}catch{const status=document.querySelector("#copy-status");if(status)status.textContent="Copy manually: "+button.dataset.copy}}));

/* Keep the navigation oriented to the current section, and provide a return to top. */
(()=>{
  const menuLinks=[...document.querySelectorAll('.main-nav a[href*="#"]')];
  const sections=menuLinks.map(link=>{
    const id=link.getAttribute('href').split('#')[1];
    return {link,section:document.getElementById(id)};
  }).filter(item=>item.section);
  const back=document.createElement('button');
  back.type='button';back.className='back-top';back.textContent='↑';
  back.setAttribute('aria-label','Back to top');back.title='Back to top';
  back.addEventListener('click',()=>window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'}));
  document.body.append(back);
  let queued=false;
  const refresh=()=>{
    queued=false;let current=null;
    for(const item of sections)if(item.section.getBoundingClientRect().top<155)current=item.link;
    for(const item of sections){
      if(item.link===current)item.link.setAttribute('aria-current','location');
      else item.link.removeAttribute('aria-current');
    }
    back.classList.toggle('visible',window.scrollY>500);
  };
  const schedule=()=>{if(!queued){queued=true;requestAnimationFrame(refresh)}};
  window.addEventListener('scroll',schedule,{passive:true});
  window.addEventListener('resize',schedule,{passive:true});
  refresh();
})();

/* Persistent colour theme, with safe fallback when browser storage is disabled. */
(()=>{
 const key='chizi-portfolio-theme';let theme='light';
 try{theme=localStorage.getItem(key)==='dark'?'dark':'light'}catch{}
 const apply=()=>{
  document.documentElement.dataset.theme=theme;
  document.querySelectorAll('[data-theme-toggle]').forEach(b=>{
   const dark=theme==='dark';b.setAttribute('aria-pressed',String(dark));b.setAttribute('aria-label',dark?'Switch to light mode':'Switch to dark mode');
   b.querySelector('[data-theme-icon]').textContent=dark?'☀':'☾';b.querySelector('[data-theme-label]').textContent=dark?'Light mode':'Dark mode';
  });
 };
 apply();
 document.querySelectorAll('[data-theme-toggle]').forEach(b=>b.addEventListener('click',()=>{theme=theme==='dark'?'light':'dark';try{localStorage.setItem(key,theme)}catch{}apply()}));
 document.querySelectorAll('[data-tech-logo]').forEach(img=>{
  const loaded=()=>{if(img.naturalWidth)img.parentElement.classList.add('logo-loaded')};
  img.addEventListener('load',loaded);img.addEventListener('error',()=>img.remove());if(img.complete)loaded();
 });
 /* Dedicated and shareable project views. */
 const panels=[...document.querySelectorAll('[data-case-panel]')];
 if(panels.length){
  const select=()=>{
   const wanted=decodeURIComponent(location.hash.slice(1));
   const current=panels.find(p=>p.id===wanted)||panels[0];
   panels.forEach(p=>p.hidden=p!==current);
   document.querySelectorAll('[data-case-link]').forEach(a=>{
    if(a.dataset.caseLink===current.id)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')
   });
   document.title=current.querySelector('h2').textContent+' | Research portfolio';
  };
  window.addEventListener('hashchange',select);select();
  document.querySelectorAll('[data-case-link]').forEach(a=>a.addEventListener('click',()=>{if(location.hash===a.hash)select()}));
 }
 /* Journal search, year filter and citation copying. */
 const pubs=[...document.querySelectorAll('[data-publication]')],search=document.querySelector('[data-pub-search]'),year=document.querySelector('[data-pub-year]');
 if(search&&year){
  const update=()=>{let count=0;const q=search.value.trim().toLowerCase();
   pubs.forEach(p=>{const matches=(!q||p.textContent.toLowerCase().includes(q))&&(year.value==='all'||p.dataset.year===year.value);p.hidden=!matches;if(matches)count++});
   document.querySelector('[data-pub-count]').textContent=count+' publication'+(count===1?'':'s');document.querySelector('[data-pub-empty]').hidden=count!==0;
  };search.addEventListener('input',update);year.addEventListener('change',update);update();
 }
 const copy=async(value)=>{
  try{await navigator.clipboard.writeText(value);return true}catch{
   const area=document.createElement('textarea');area.value=value;area.setAttribute('readonly','');area.style.cssText='position:fixed;left:-9999px';document.body.append(area);area.select();let ok=false;
   try{ok=document.execCommand('copy')}catch{}area.remove();return ok;
  }
 };
 document.querySelectorAll('[data-citation]').forEach(b=>b.addEventListener('click',async()=>{
  const ok=await copy(b.dataset.citation);const status=document.querySelector('[data-citation-status]');
  if(ok){b.textContent='Citation copied';if(status)status.textContent='Citation copied to clipboard';setTimeout(()=>b.textContent='Copy citation',1800)}
  else{const existing=b.closest('.publication-card').querySelector('.citation-select');if(existing){existing.focus();existing.select();return}const area=document.createElement('textarea');area.className='citation-select';area.setAttribute('aria-label','Citation to copy');area.readOnly=true;area.value=b.dataset.citation;b.closest('.publication-card').append(area);area.focus();area.select();if(status)status.textContent='Citation selected for manual copying'}
 }));
 /* Native submission preserves FormSubmit anti-spam verification. Never send preview data. */
 document.querySelectorAll('[data-contact-form]').forEach(form=>{
  form.addEventListener('submit',ev=>{
   const status=form.querySelector('[data-form-status]');if(window.__portfolioPreview||location.hostname==='127.0.0.1'){ev.preventDefault();status.textContent='Preview only — no message was sent.';return}
   status.textContent='Continuing to secure verification…';
  });
 });
 /* Subtle motion only when requested by the visitor's system preferences. */
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&'IntersectionObserver' in window){
  const observer=new IntersectionObserver(entries=>{for(const entry of entries)if(entry.isIntersecting){entry.target.classList.add('entered');observer.unobserve(entry.target)}},{threshold:.12});
  document.querySelectorAll('.section-head,.tech-tile,.timeline-row,.project-card,.publication-card,.education-card').forEach(el=>observer.observe(el));
 }
})();
