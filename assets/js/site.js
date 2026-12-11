'use strict';
document.documentElement.classList.add('js');
const root = document.documentElement;
const theme = document.getElementById('theme-toggle');
function updateThemeLabel(){const dark=root.dataset.theme==='dark';theme.setAttribute('aria-label',dark?'Switch to light theme':'Switch to dark theme');theme.textContent=dark?'☀':'◐';}
theme.hidden=false;updateThemeLabel();theme.addEventListener('click',()=>{root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';try{localStorage.setItem('ema-theme',root.dataset.theme);}catch(_){}updateThemeLabel();});
const menu=document.getElementById('menu-toggle'),nav=document.getElementById('navigation'),small=matchMedia('(max-width: 680px)');
function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');}
function syncMenu(){menu.hidden=!small.matches;closeMenu();}syncMenu();small.addEventListener('change',syncMenu);
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});nav.addEventListener('click',e=>{if(e.target.closest('a'))closeMenu();});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){closeMenu();menu.focus();}});
document.getElementById('year').textContent=new Date().getFullYear();
const media=window.portfolioMedia||{};
for(const panel of document.querySelectorAll('[data-media]')){const item=media[panel.dataset.media];if(!item||!item.src)continue;const img=new Image();img.alt=item.alt||'';img.decoding='async';if(panel.dataset.media!=='portrait')img.loading='lazy';img.addEventListener('load',()=>{panel.querySelector('.art-fallback').hidden=true;},{once:true});img.addEventListener('error',()=>{img.remove();},{once:true});img.src=item.src;panel.append(img);}
if(media.cv){for(const link of document.querySelectorAll('[data-cv]')){link.href=media.cv;link.hidden=false;}}
if(media.email){for(const link of document.querySelectorAll('[data-email]')){link.href='mailto:'+media.email;link.hidden=false;}}
