(function(){
  var T={
    ru:{lab:"Реальная цена из текущей подборки",h:"Один и тот же отель.<br>Одна и та же неделя.<br><em>Две разные цены.</em>",
        pub:"Обычная цена",club:"Цена в клубе",
        diff:"Разница: <b>{d}</b> за одну неделю отдыха.",q:"Хотите узнать, почему так бывает?",
        go:"Да, покажите",no:"Просто посмотреть сайт",note:"{h} · {dt} · 7 ночей, 2 взрослых, с налогами"},
    de:{lab:"Echter Preis aus der aktuellen Auswahl",h:"Dasselbe Hotel.<br>Dieselbe Woche.<br><em>Zwei verschiedene Preise.</em>",
        pub:"Normaler Preis",club:"Preis im Club",
        diff:"Unterschied: <b>{d}</b> für eine Woche Urlaub.",q:"Willst du wissen, wie das geht?",
        go:"Ja, zeig es mir",no:"Nur die Seite ansehen",note:"{h} · {dt} · 7 Nächte, 2 Erwachsene, inkl. Steuern"},
    en:{lab:"A real price from the current selection",h:"The same hotel.<br>The same week.<br><em>Two different prices.</em>",
        pub:"Regular price",club:"Price in the club",
        diff:"The difference: <b>{d}</b> for one week away.",q:"Want to know how that works?",
        go:"Yes, show me",no:"Just browse the site",note:"{h} · {dt} · 7 nights, 2 adults, taxes included"}
  };
  function run(){
    try{
      if(sessionStorage.getItem('wwHook'))return;
      if(/[?&]nopop/.test(location.search)||location.hash.length>1)return;
    }catch(e){}
    var list=(window.OFFERS||[]).filter(function(o){return o.type==='hotel'&&o.old&&o.price&&o.price<=3000});
    if(!list.length)return;
    var o=list.sort(function(a,b){return (b.old-b.price)-(a.old-a.price)})[0];
    var lang=window.LANG||'ru',t=T[lang]||T.ru;
    var loc=lang==='en'?'en-GB':(lang==='de'?'de-DE':'ru-RU');
    function eur(n){return lang==='en'?'€'+n.toLocaleString(loc):n.toLocaleString(loc)+' €'}
    var name=window.tr?tr(o,'name'):o.name, dates=window.tr?tr(o,'dates'):o.dates;
    var css=document.createElement('style');
    css.textContent=
'#wwh{position:fixed;inset:0;z-index:9999;display:flex;align-items:center;justify-content:center;padding:18px;background:rgba(5,4,3,.72);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);opacity:0;transition:opacity .45s}'+
'#wwh.on{opacity:1}'+
'#wwh .box{position:relative;width:min(440px,100%);max-height:94vh;overflow:auto;background:#181818;border:1px solid rgba(201,162,39,.35);border-radius:24px;box-shadow:0 30px 90px rgba(0,0,0,.6);transform:translateY(24px) scale(.97);transition:transform .55s cubic-bezier(.2,.7,.2,1);color:#FAF7F0;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif}'+
'#wwh.on .box{transform:none}'+
'#wwh .pic{height:170px;background:#111111 center/cover no-repeat;border-radius:24px 24px 0 0;position:relative}'+
'#wwh .pic:after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(24,24,24,0) 40%,#181818 100%);border-radius:inherit}'+
'#wwh .x{position:absolute;top:12px;right:12px;z-index:2;width:40px;height:40px;border-radius:50%;border:1px solid rgba(255,255,255,.35);background:rgba(17,17,17,.55);color:#fff;font-size:22px;line-height:38px;text-align:center;cursor:pointer}'+
'#wwh .in{padding:0 26px 24px;margin-top:-28px;position:relative;z-index:1;text-align:center}'+
'#wwh .lab{display:inline-block;font-size:11px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#111111;background:linear-gradient(#C9A227,#C9A227);padding:6px 12px;border-radius:99px}'+
'#wwh h2{font-family:"Cormorant Garamond",Georgia,serif;font-weight:600;font-size:31px;line-height:1.12;margin:16px 0 18px}'+
'#wwh h2 em{font-style:italic;background:linear-gradient(#C9A227,#C9A227);-webkit-background-clip:text;background-clip:text;color:transparent}'+
'#wwh .pr{display:grid;grid-template-columns:1fr 1fr;gap:10px}'+
'#wwh .pr div{border:1px solid rgba(201,162,39,.22);border-radius:16px;padding:12px 8px}'+
'#wwh .pr small{display:block;font-size:11.5px;color:#9E9A92;line-height:1.3;min-height:30px}'+
'#wwh .pr s{font-size:24px;font-weight:700;color:#9E9A92;text-decoration-thickness:2px}'+
'#wwh .pr .c{border-color:rgba(201,162,39,.6);background:rgba(201,162,39,.07)}'+
'#wwh .pr b{font-size:26px;font-weight:700;background:linear-gradient(#C9A227,#C9A227);-webkit-background-clip:text;background-clip:text;color:transparent}'+
'#wwh .d{margin:14px 0 4px;font-size:15px}#wwh .d b{color:#D9B43A}'+
'#wwh .q{font-family:"Cormorant Garamond",Georgia,serif;font-style:italic;font-size:22px;margin:6px 0 16px}'+
'#wwh .go{display:block;width:100%;border:0;border-radius:99px;padding:15px;font:700 16px -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif;color:#111111;background:linear-gradient(#C9A227,#C9A227);cursor:pointer;animation:wwhb 2.4s ease-in-out infinite}'+
'@keyframes wwhb{50%{box-shadow:0 0 0 8px rgba(201,162,39,.12)}}'+
'#wwh .no{margin-top:10px;background:none;border:0;color:#9E9A92;font:500 14px -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif;text-decoration:underline;cursor:pointer}'+
'#wwh .nt{margin-top:12px;font-size:11px;color:#7d766a;line-height:1.4}'+
'@media(max-width:420px){#wwh .lab{font-size:10px;letter-spacing:.07em;padding:6px 10px}#wwh h2{font-size:27px}#wwh .pic{height:140px}#wwh .pr s{font-size:20px}#wwh .pr b{font-size:22px}}';
    document.head.appendChild(css);
    var w=document.createElement('div');w.id='wwh';w.setAttribute('role','dialog');w.setAttribute('aria-modal','true');
    w.innerHTML='<div class="box"><button class="x" aria-label="Close">&times;</button>'+
      '<div class="pic" style="background-image:url('+o.img+')"></div><div class="in">'+
      '<span class="lab">'+t.lab+'</span><h2>'+t.h+'</h2>'+
      '<div class="pr"><div><small>'+t.pub+'</small><s>'+eur(o.old)+'</s></div><div class="c"><small>'+t.club+'</small><b>'+eur(o.price)+'</b></div></div>'+
      '<p class="d">'+t.diff.replace('{d}',eur(o.old-o.price))+'</p><p class="q">'+t.q+'</p>'+
      '<button class="go">'+t.go+'</button><button class="no">'+t.no+'</button>'+
      '<p class="nt">'+t.note.replace('{h}',name).replace('{dt}',dates)+'</p></div></div>';
    document.body.appendChild(w);document.documentElement.style.overflow='hidden';
    requestAnimationFrame(function(){requestAnimationFrame(function(){w.classList.add('on')})});
    function close(go){
      try{sessionStorage.setItem('wwHook','1')}catch(e){}
      w.classList.remove('on');document.documentElement.style.overflow='';
      setTimeout(function(){w.remove()},450);
      if(go){var s=document.getElementById('trips');if(s)setTimeout(function(){s.scrollIntoView({behavior:'smooth'})},150)}
    }
    w.querySelector('.x').onclick=function(){close()};
    w.querySelector('.no').onclick=function(){close()};
    w.querySelector('.go').onclick=function(){close(true)};
    w.onclick=function(e){if(e.target===w)close()};
    document.addEventListener('keydown',function k(e){if(e.key==='Escape'){close();document.removeEventListener('keydown',k)}});
  }
  function pickLang(next){
    try{
      if(sessionStorage.getItem('wwLang')||/[?&]lang=/.test(location.search)||/[?&]nopop/.test(location.search)||location.hash.length>1)return next();
    }catch(e){return next()}
    var c=document.createElement('style');
    c.textContent=
'#wwl{position:fixed;inset:0;z-index:10000;display:flex;align-items:center;justify-content:center;padding:18px;background:rgba(5,4,3,.78);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);opacity:0;transition:opacity .4s}'+
'#wwl.on{opacity:1}'+
'#wwl .box{width:min(380px,100%);background:#181818;border:1px solid rgba(201,162,39,.35);border-radius:24px;box-shadow:0 30px 90px rgba(0,0,0,.6);padding:30px 26px 26px;text-align:center;color:#FAF7F0;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif;transform:translateY(20px) scale(.97);transition:transform .5s cubic-bezier(.2,.7,.2,1)}'+
'#wwl.on .box{transform:none}'+
'#wwl h2{font-family:"Cormorant Garamond",Georgia,serif;font-weight:600;font-size:30px;margin:0 0 6px;background:linear-gradient(#C9A227,#C9A227);-webkit-background-clip:text;background-clip:text;color:transparent}'+
'#wwl p{margin:0 0 20px;font-size:13px;color:#9E9A92;letter-spacing:.04em}'+
'#wwl button{display:flex;align-items:center;justify-content:space-between;width:100%;margin-top:10px;padding:15px 20px;border-radius:16px;border:1px solid rgba(201,162,39,.35);background:rgba(201,162,39,.05);color:#FAF7F0;font:600 17px -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif;cursor:pointer;transition:background .2s,border-color .2s}'+
'#wwl button:hover,#wwl button:focus-visible{background:rgba(201,162,39,.14);border-color:rgba(201,162,39,.8);outline:0}'+
'#wwl button b{font-size:13px;letter-spacing:.14em;color:#C9A227}';
    document.head.appendChild(c);
    var cur=window.LANG||'ru';
    var opts=[['ru','Русский','RU'],['de','Deutsch','DE'],['en','English','EN']];
    var w=document.createElement('div');w.id='wwl';w.setAttribute('role','dialog');w.setAttribute('aria-modal','true');w.setAttribute('aria-label','Language');
    w.innerHTML='<div class="box"><h2>Language</h2><p>Язык · Sprache · Language</p>'+
      opts.map(function(o){return '<button data-l="'+o[0]+'"><span>'+o[1]+'</span><b>'+o[2]+'</b></button>'}).join('')+'</div>';
    document.body.appendChild(w);document.documentElement.style.overflow='hidden';
    requestAnimationFrame(function(){requestAnimationFrame(function(){w.classList.add('on')})});
    w.querySelectorAll('button').forEach(function(b){b.onclick=function(){
      var l=b.getAttribute('data-l');
      try{sessionStorage.setItem('wwLang',l)}catch(e){}
      if(l!==window.LANG&&window.setLang)window.setLang(l);
      w.classList.remove('on');document.documentElement.style.overflow='';
      setTimeout(function(){w.remove();setTimeout(next,250)},400);
    }});
  }
  function start(){pickLang(run)}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){setTimeout(start,400)});
  else setTimeout(start,400);
})();
