"use strict";
const toggler=document.querySelector("[data-menu]"),nav=document.querySelector(".main-nav");
function closeMenu(){if(toggler&&nav){toggler.setAttribute("aria-expanded","false");nav.classList.remove("open")}}
if(toggler&&nav){toggler.addEventListener("click",()=>{const open=toggler.getAttribute("aria-expanded")==="true";toggler.setAttribute("aria-expanded",String(!open));nav.classList.toggle("open",!open)});nav.addEventListener("click",e=>{if(e.target.closest("a"))closeMenu()});document.addEventListener("keydown",e=>{if(e.key==="Escape")closeMenu()})}
const filters=[...document.querySelectorAll("[data-filter]")],cards=[...document.querySelectorAll("[data-category]")];
filters.forEach(button=>button.addEventListener("click",()=>{filters.forEach(b=>b.setAttribute("aria-pressed",String(b===button)));let count=0;cards.forEach(card=>{const show=button.dataset.filter==="All"||card.dataset.category===button.dataset.filter;card.hidden=!show;if(show)count++});const status=document.querySelector("#project-status");if(status)status.textContent=count+" projects shown"}));
document.querySelectorAll("[data-print]").forEach(b=>b.addEventListener("click",()=>window.print()));
document.querySelectorAll("[data-copy]").forEach(button=>button.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(button.dataset.copy);button.textContent="Copied";setTimeout(()=>{button.textContent="Copy email"},1700)}catch{const status=document.querySelector("#copy-status");if(status)status.textContent="Copy manually: "+button.dataset.copy}}));
