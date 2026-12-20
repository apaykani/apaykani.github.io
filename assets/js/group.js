const $ = s => document.querySelector(s);
const menu = $('#menu'), toggle = $('#toggle'), theme = $('#theme');
const path = location.pathname.replace(/index\.html$/,'').replace(/\/$/,'');
const current = path.split('/')[1] || '';
for(const link of menu.children){
  if((link.pathname.split('/')[1]||'')===current)link.setAttribute('aria-current',path.split('/').length>2?'location':'page');
}
function showMenu(open){
  menu.classList.toggle('open',open);
  toggle.setAttribute('aria-expanded',String(open));
}
toggle.onclick=()=>showMenu(!menu.classList.contains('open'));
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&menu.classList.contains('open')){showMenu(false);toggle.focus()}
});
document.addEventListener('click',e=>{if(!toggle.contains(e.target))showMenu(false)});
function reflect(){
  const dark = document.documentElement.dataset.theme==='dark';
  theme.setAttribute('aria-pressed',String(dark));
  theme.title=dark?'Use light mode':'Use dark mode';
  theme.querySelector('svg').innerHTML=dark?'<circle cx="12" cy="12" r="4"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"/>':'<path d="M21 13A9 9 0 0 1 11 3 9.1 9.1 0 1 0 21 13Z"/>';
}
theme.onclick=()=>{
  const mode=document.documentElement.dataset.theme==='dark'?'light':'dark';
  document.documentElement.dataset.theme=mode;
  try{localStorage.setItem('paykani-theme',mode)}catch(e){}
  reflect();
};
reflect();
const field=$('#query');
if(field){
  const entries=[...document.querySelectorAll('li .entry')], year=$('#year'), clear=$('#clear');
  const years=[...new Set(entries.map(e=>e.dataset.year))].sort().reverse();
  years.forEach(y=>year.add(new Option(y,y)));
  const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[₂₃₄]/g,x=>({'₂':2,'₃':3,'₄':4})[x]);
  function filter(){
    let n=0;
    const terms=norm(field.value.trim()).split(/\s+/);
    for(const entry of entries){
      const text=norm([...entry.children].map(el=>el.textContent).join(' '));
      const ok=(!year.value||year.value===entry.dataset.year)&&terms.every(t=>text.includes(t));
      entry.closest('li').hidden=!ok;
      if(ok)n++;
    }
    for(const list of document.querySelectorAll('ol.bibliography')){
      list.hidden=!list.querySelector('li:not([hidden])');
      const prev=list.previousElementSibling;
      if(prev&&prev.matches('h2,h3,h4'))prev.hidden=list.hidden;
    }
    $('#count').textContent=n?n+' of '+entries.length+' papers':'No matching papers. Try another author, keyword or year.';
    clear.disabled=!(year.value||field.value);
  }
  field.oninput=year.onchange=filter;
  clear.onclick=()=>{field.value=year.value='';filter();field.focus()};
  function reveal(){
    const target=document.getElementById(location.hash.slice(1));
    if(target&&target.closest('li')?.hidden){clear.click();target.scrollIntoView()}
  }
  window.addEventListener('hashchange',reveal);
  filter();reveal();
}
