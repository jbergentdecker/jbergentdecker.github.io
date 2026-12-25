(() => {
  const params = new URLSearchParams(location.search);
  let stored;
  try { stored = localStorage.getItem('jbedde-language'); } catch (_) {}
  const englishTitle = document.title;
  const meta = document.querySelector('meta[name=description]');
  const englishDescription = meta?.content;
  const translations = [...document.querySelectorAll('[data-de]')].map(el => [el,el.textContent]);
  const altTranslations = [...document.querySelectorAll('[data-alt-de]')].map(el=>[el,el.alt]);
  const labels = [...document.querySelectorAll('[data-aria-de]')].map(el=>[el,el.getAttribute('aria-label')]);
  let locale = 'en';
  const baseLinks = [...document.querySelectorAll('a[href]')].map(el=>[el,el.getAttribute('href')]);
  function setLanguage(next,updateURL=true){
    locale = next === 'de' ? 'de' : 'en';
    const de = locale === 'de';
    document.documentElement.lang = locale;
    if(de)document.title=document.documentElement.dataset.titleDe;
    else document.title=englishTitle;
    if(meta)meta.content=de?document.documentElement.dataset.descriptionDe:englishDescription;
    translations.forEach(([el,en])=>{el.textContent=de?el.dataset.de:en});
    altTranslations.forEach(([el,en])=>{el.alt=de?el.dataset.altDe:en});
    labels.forEach(([el,en])=>{el.setAttribute('aria-label',de?el.dataset.ariaDe:en)});
    document.querySelectorAll('[data-lang]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.lang===locale)));
    baseLinks.forEach(([el,href])=>{
      if(!href||href.startsWith('#')||/^[a-z][a-z0-9+.-]*:/i.test(href)) return;
      const target=new URL(href,location.href);target.searchParams.set('lang',locale);
      // Preserve relative navigation when opened locally as well as over HTTPS.
      const [path]=href.split('?');let hash='';
      if(path.includes('#')) hash=path.slice(path.indexOf('#'));
      el.setAttribute('href',path.split('#')[0]+'?'+target.searchParams.toString()+hash);
    });
    try{localStorage.setItem('jbedde-language',locale)}catch(_){}
    if(updateURL){try{const url=new URL(location.href);url.searchParams.set('lang',locale);history.replaceState(null,'',url)}catch(_){}}
    document.dispatchEvent(new CustomEvent('site-language-changed',{detail:locale}));
  }
  document.querySelectorAll('[data-lang]').forEach(button=>button.addEventListener('click',()=>setLanguage(button.dataset.lang)));
  const queryLang=params.get('lang');setLanguage(queryLang==='en'||queryLang==='de'?queryLang:stored,false);
  const viewer=document.querySelector('.viewer');
  if(viewer){
    const cards=[...document.querySelectorAll('.image-open')];
    let active=0,previousButton=null;
    const enquiry=viewer.querySelector('#licence-link');
    const viewerImg=viewer.querySelector('#viewer-image'),cap=viewer.querySelector('#viewer-caption'),count=viewer.querySelector('#image-count');
    function show(i){
      active=(i+cards.length)%cards.length;const source=cards[active].querySelector('img');
      viewerImg.src=source.src;viewerImg.alt=source.alt;
      cap.textContent=cards[active].closest('figure').querySelector('figcaption').textContent;
      const de=locale==='de';
      const name=source.getAttribute('src').split('/').pop();
      const subject=(de?'Bildanfrage':'Photograph enquiry')+' — '+cap.textContent+' ('+name+')';
      const body=(de?'Ich interessiere mich für dieses Bild':'I’m interested in this photograph')+'\n'+cap.textContent+'\n'+new URL(source.getAttribute('src'),'https://jbedde.com/').href;
      enquiry.href='mailto:contact@jbedde.com?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
      count.textContent=(active+1)+' / '+cards.length;
    }
    let start=null;
    viewer.addEventListener('touchstart', event=>{
      start=event.touches.length===1 ? event.touches[0] : null;
    },{passive:true});
    viewer.addEventListener('touchcancel',()=>{start=null});
    viewer.addEventListener('touchend', event=>{
      if(!start || event.touches.length || (window.visualViewport?.scale || 1)>1) return;
      const end=event.changedTouches[0];
      const dx=end.clientX-start.clientX, dy=end.clientY-start.clientY;
      start=null;
      if(Math.abs(dx)>50 && Math.abs(dx)>Math.abs(dy)*1.5) show(active+(dx<0?1:-1));
    },{passive:true});
    cards.forEach((card,i)=>card.addEventListener('click',()=>{
      previousButton=card;show(i);viewer.showModal();document.body.style.overflow='hidden';viewer.querySelector('.viewer-close').focus();
    }));
    viewer.querySelector('.viewer-close').addEventListener('click',()=>viewer.close());
    viewer.querySelector('.viewer-prev').addEventListener('click',()=>show(active-1));
    viewer.querySelector('.viewer-next').addEventListener('click',()=>show(active+1));
    viewer.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();show(active+1)}else if(e.key==='ArrowLeft'){e.preventDefault();show(active-1)}});
    viewer.addEventListener('close',()=>{document.body.style.overflow='';previousButton?.focus()});
    document.addEventListener('site-language-changed',()=>{if(viewer.open)show(active)});
  }
})();
