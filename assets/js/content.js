'use strict';
(async()=>{
 const load=async name=>{const r=await fetch('content/'+name+'.json');if(!r.ok)throw Error(name);return r.json();};
 const el=(tag,txt,cls)=>{const n=document.createElement(tag);n.textContent=txt;if(cls)n.className=cls;return n;};
 const link=(url,label)=>{const n=el('a',label);if(/^https:\/\//.test(url))n.href=url;return n;};
 const update=async(name,fn)=>{try{fn(await load(name));}catch(e){console.warn('Content fallback:',name,e);}};
 await Promise.all([
 update('profile',x=>{document.querySelector('.hero-lead').textContent=x.title;const n=document.querySelector('#about .prose');n.replaceChildren(...x.bio.map(t=>el('p',t)));}),
 ...['experience','education','teaching'].map(k=>update(k,x=>{document.querySelector('#'+k+' .timeline').replaceChildren(...x.map(([date,title,desc])=>{const n=el('article','');n.append(el('p',date,'meta'),el('h3',title),el('p',desc));return n;}));})),
 ...['research','skills'].map(k=>update(k,x=>{document.querySelector('#'+k+' .teaching-grid').replaceChildren(...x.map(([title,desc])=>{const n=el('article','');n.append(el('h3',title),el('p',desc));return n;}));})),
 update('engagement',x=>{document.querySelector('#engagement .prose').replaceChildren(...x.map(([title,desc])=>el('p',desc)));}),
 update('publications',x=>{document.querySelector('.publication-list').replaceChildren(...x.map(v=>{const n=el('article','');n.append(el('p',v.year,'meta'),el('h3',v.title),el('p',v.authors),el('p',v.venue),link(v.url,v.label+' ↗'));return n;}));}),
 update('projects',x=>{for(const v of x){const n=document.querySelector('[data-media="'+CSS.escape(v.slug)+'"]')?.closest('.project');if(!n)continue; n.querySelector('h3').textContent=v.title;n.querySelector('.meta').textContent=v.meta;n.querySelector('.project-body > p:not(.meta):not(.project-link)').textContent=v.summary;n.querySelector('.tags').replaceChildren(...v.tags.map(t=>el('span',t)));}})
 ]);
})();
