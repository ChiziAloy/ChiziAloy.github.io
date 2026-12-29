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
