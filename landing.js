(() => {
  "use strict";
  const tracks = new Set(["all","design","ecom","ops"]);
  const buttons = [...document.querySelectorAll("[data-track]")];
  const cards = [...document.querySelectorAll(".project")];
  const brief = document.querySelectorAll("#nav-brief,#hero-brief,#contact-brief");
  const email = document.querySelector("#email-link");
  function apply(track, update) {
    if (!tracks.has(track)) track="all";
    buttons.forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.track===track)));
    let count=0;
    cards.forEach(c=>{
      c.hidden=track!=="all" && !c.dataset.tags.split(" ").includes(track);
      if(!c.hidden) count++;
      const a=c.querySelector("a"), url=new URL(a.getAttribute("href"),location.href);
      if(track==="all") url.searchParams.delete("track"); else url.searchParams.set("track",track);
      a.href=url.href;
    });
    document.querySelector("#filter-status").textContent=count+" projects shown";
    const suffix=track==="all"?"":"?track="+track;
    brief.forEach(a=>a.setAttribute("href","./recruiter-brief.html"+suffix));
    const role={all:"Portfolio role",design:"Frontend and design",ecom:"E-commerce",ops:"QA and operations"}[track];
    email.href="mailto:aissatiahmed2@gmail.com?subject="+encodeURIComponent(role+" inquiry");
    if(update){
      const url=new URL(location.href);
      if(track==="all") url.searchParams.delete("track"); else url.searchParams.set("track",track);
      history.pushState(null,"",url);
    }
  }
  buttons.forEach(b=>b.addEventListener("click",()=>apply(b.dataset.track,true)));
  const fromUrl=()=>apply(new URLSearchParams(location.search).get("track")||"all",false);
  window.addEventListener("popstate",fromUrl);
  fromUrl();
})();

// Language preferences apply to the homepage. Project workbenches retain their own controls.
(() => {
  const root=document.documentElement, theme=document.querySelector("#theme-control"), language=document.querySelector("#language-control");
  const translations={
    identity:["Ahmed Hamdoun","أحمد حمدون"],portfolio:["Humanest Ghost","Humanest Ghost"],
    work:["Work","الأعمال"],about:["About","نبذة"],resume:["Résumé","السيرة الذاتية"],contact:["Contact","التواصل"],
    eyebrow:["Frontend developer · Design · QA","تطوير الواجهات · التصميم · ضمان الجودة"],
    title:["Bilingual interfaces,<br><em>built to work.</em>","واجهات ثنائية اللغة،<br><em>مصممة للعمل.</em>"],
    intro:["I’m Ahmed Hamdoun. I build bilingual interfaces, responsive storefronts and verification tools for product teams.","متحف للقرارات التي اتخذتها أثناء بناء المواقع وأدوات التعلّم والتحقّق من الاقتباسات."],
    explore:["Explore selected work","استكشف الأعمال المختارة"],brief:["Recruiter brief","ملخص التوظيف"],
    location:["Tetouan / Tangier, Morocco","تطوان / طنجة، المغرب"],
    art:["Selected identity","هوية مختارة"],artCaption:["Identity & web application","الهوية وتطبيقها على الموقع"],
    selected:["Selected work","تسعة معروضات"],workIntro:["Explore my contributions and the decisions behind each project.","استكشف مساهماتي والقرارات وراء كل مشروع."],
    all:["All work","كل الأعمال"],design:["Frontend & design","الواجهات والتصميم"],ecom:["E-commerce","التجارة الإلكترونية"],ops:["QA & operations","الجودة والعمليات"],
    gallery:["Open the full comparison gallery","افتح معرض المقارنات الكامل"],labs:["Explore interactive labs","استكشف التجارب التفاعلية"],
    approach:["A practical approach to product work.","كيف أستخدم الذكاء الاصطناعي"],
    aboutCopy:["I combine visual design with frontend implementation and quality checks. On shared projects, I separate my contributions from Hamza Abdul-Tawwaab’s production work.","أستخدم Claude وCodex وGemini مع VS Code وAntigravity. أبدأ بسؤال عن مكان البحث أو وضوح الشعار على الهاتف أو دقة الاقتباس."],
    tools:["Tools","الأدوات"],languages:["Languages","اللغات"],experience:["Experience","الخبرة"],education:["Education","التعليم"],
    languageCopy:["Arabic native · English IELTS Speaking 7.0 · French ~B1 · Spanish ~A2+","العربية لغة أم · الإنجليزية آيلتس المحادثة 7.0 · الفرنسية نحو B1 · الإسبانية نحو A2+"],
    experienceCopy:["14 months of Spanish/Arabic live support at HMN Call Center, Tangier","14 شهرًا من الدعم المباشر بالإسبانية والعربية في مركز اتصالات HMN بطنجة"],
    educationCopy:["Moroccan Baccalaureate, 13.84/20. No completed university degree.","البكالوريا المغربية، 13.84/20. لم أكمل شهادة جامعية."],
    discuss:["Discuss a role.","لنناقش فرصة عمل."],contactCopy:["For frontend, web production or QA opportunities, share your team’s needs.","لفرص تطوير الواجهات أو إنتاج المواقع أو ضمان الجودة، أخبرني باحتياجات فريقك."],
    email:["Email Ahmed","راسل أحمد"],onepage:["One-page brief","ملخص من صفحة واحدة"],top:["Back to top","العودة للأعلى"]
  };
  const selectors={
    identity:".identity-name",portfolio:".identity small",
    work:"nav a:nth-child(1)",about:"nav a:nth-child(2)",resume:"nav a:nth-child(3)",contact:".contact-nav",
    eyebrow:".hero .eyebrow",intro:".intro",explore:".hero-actions .primary",brief:"#hero-brief",
    location:".location-name",art:".art-top span:first-child",artCaption:".art-caption span:first-child",
    selected:"#work-title",workIntro:".section-heading > p",all:'[data-track="all"]',design:'[data-track="design"]',
    ecom:'[data-track="ecom"]',ops:'[data-track="ops"]',gallery:".more-work a:first-child",labs:".more-work a:last-child",
    approach:"#about-title",aboutCopy:".about-copy > p",tools:"dl div:nth-child(1) dt",languages:"dl div:nth-child(2) dt",
    experience:"dl div:nth-child(3) dt",education:"dl div:nth-child(4) dt",languageCopy:"dl div:nth-child(2) dd",
    experienceCopy:"dl div:nth-child(3) dd",educationCopy:"dl div:nth-child(4) dd",discuss:"#contact-title",
    contactCopy:".contact-inner p:not(.eyebrow)",email:"#email-link",onepage:"#contact-brief",top:".footer a"
  };
  const originals={};
  for(const [key,sel] of Object.entries(selectors)){
    const el=document.querySelector(sel); if(el) originals[key]=el.innerHTML;
  }
  const projectTranslations={
    musayyir:["الهوية والواجهات","صممت العلامة ثنائية اللغة والموقع الأول بالعربية والإنجليزية، وشخصت مشكلة حجم الشعار على الهاتف.","إنتاج مشترك مع حمزة عبد التواب"],
    wonder:["التجارة الإلكترونية","شاركت في تأسيس العلامة وبناء متجر Next.js مع تحويل الدفع إلى Etsy.","مشروع بثلاثة شركاء"],
    scholarcomp:["الجودة وPython","كتبت أداة للتحقق من الاقتباسات وراجعت 320 صفًا يتضمن ادعاءات.","الفهرس من بناء حمزة عبد التواب"],
    tetoutalk:["تطوير المنتجات","بنيت تطبيقًا لتعلم الدارجة يعمل دون اتصال وكتبت منهجه.","مشروع مستقل"],
    room:["الفكرة والتفاعل","استكشفت تجربة بحث داخل مشهد قاعة صلاة.","الهندسة الإنتاجية لحمزة عبد التواب"],
    lit:["التوجيه الفني","نظمت الصفحة حول ثلاث احتياجات ووجهت تصميم ساحة الرعاية.","رسوم شجرة البلوط لحمزة عبد التواب"],
    inheriting:["التصميم البصري","استكشفت نظامًا بصريًا وقائمة قرآن مفتوحة لمسارات التعلم.","تحسين الإنتاج مع حمزة عبد التواب"],
    firstadhan:["تصميم السمات","استكشفت سمات القراءة النهارية والنيليّة لدليل المولود.","تحسين الإنتاج مع حمزة عبد التواب"],
    camp:["نموذج تجربة المستخدم","صممت نموذج بطاقات الرعاية وحاسبة الرسوم وقائمة تجهيز قابلة للطباعة.","نموذج إعادة تصميم"]
  };
  const projects=[...document.querySelectorAll(".project")].map(el=>({el,html:[".category",".project-body > p:not(.category)",".project-body small"].map(s=>el.querySelector(s).innerHTML)}));
  function setTheme(dark){
    root.dataset.theme=dark?"dark":"light";
    theme.setAttribute("aria-pressed",String(dark));
    theme.textContent=root.dir==="rtl"?(dark?"فاتح":"داكن"):(dark?"Light":"Dark");
    try{localStorage.setItem("ah-home-theme",root.dataset.theme)}catch{}
  }
  function setLanguage(ar){
    root.lang=ar?"ar":"en";root.dir=ar?"rtl":"ltr";
    language.textContent=ar?"English":"العربية";language.lang=ar?"en":"ar";
    language.setAttribute("aria-pressed",String(ar));
    for(const [key,sel] of Object.entries(selectors)){
      const el=document.querySelector(sel); if(!el)continue;
      if(ar) el.innerHTML=translations[key][1]; else el.innerHTML=originals[key];
    }
    for(const {el,html} of projects){
      const values=projectTranslations[el.dataset.case];
      [".category",".project-body > p:not(.category)",".project-body small"].forEach((sel,i)=>{
        el.querySelector(sel).innerHTML=ar?values[i]:html[i];
      });
    }
    setTheme(root.dataset.theme==="dark");
    try{localStorage.setItem("ah-home-language",ar?"ar":"en")}catch{}
  }
  let dark=false,ar=false;
  try{dark=localStorage.getItem("ah-home-theme")==="dark";ar=localStorage.getItem("ah-home-language")==="ar"}catch{}
  setTheme(dark);setLanguage(ar);
  theme.addEventListener("click",()=>setTheme(root.dataset.theme!=="dark"));
  language.addEventListener("click",()=>setLanguage(root.lang!=="ar"));
})();

(()=>{
const collection=[["Musayyir", "musayyir", "./assets/featured/lockup-en.webp", "./assets/verified-captures/musayyir-home-desktop-light.jpg", "Approved wordmark", "Homepage in use", "I paired a Latin y with an Arabic shadda and built the first English and Arabic site. When the mark shrank on mobile, I traced the sizing problem.", "Hamza Abdul-Tawwaab and I continued the production work together. The header shows how the mark fits beside the navigation.", "Brand design & frontend", "Shared production"], ["A Room to Pray", "room", "./assets/featured/warm.webp", "./assets/verified-captures/room-home-desktop-light.jpg", "Warm wall study", "Daylight search", "I put the search field on the prayer room wall so a traveler could start searching inside a familiar scene.", "Hamza Abdul-Tawwaab worked on Astro, maps and multilingual indexing. The site covers airports, universities and hospitals. Airport photo by Supanut Arunoprayote (CC BY 4.0).", "Concept & interaction design", "Production engineering"], ["Life Is Temporary", "lit", "./assets/codex-proof/care-light.png", "./assets/verified-captures/lit-home-desktop-light.jpg", "Care courtyard study", "Three paths on the homepage", "I organized the page around the visitor’s situation, whether someone died, they were grieving or they wanted to help. I also directed the care courtyard.", "Hamza Abdul-Tawwaab drew the engraved oak. The homepage uses it above the choices. The live site also offers planning guides and a directory.", "Art direction & navigation", "Illustration & product"], ["Inheriting Islam", "inheriting", "./assets/codex-proof/quran-navigation-editorial.png", "./assets/verified-captures/iq-home-desktop-dark.jpg", "Navigation study", "Qur’an learning interface", "I designed the early visual system and explored how an open Qur’an menu could keep lessons and teacher information within reach.", "Hamza Abdul-Tawwaab refined the production interfaces. Compare my navigation study with the learning screen, each serving a different task.", "Visual design & prototyping", "Production refinement"], ["First Adhān", "inheriting", "./assets/verified-captures/firstadhan-home-desktop-light.jpg", "./assets/verified-captures/firstadhan-home-desktop-dark.jpg", "Dawn theme", "Indigo theme", "I explored how the newborn guide could move from warm daylight to indigo at night while keeping its reading hierarchy familiar.", "Hamza Abdul-Tawwaab helped refine the production interface. The guide groups advice by moments such as the first hours and seventh day. Both images are theme variants.", "Theme design", "Production refinement"], ["ScholarComp", "scholarcomp", "./assets/verified-captures/scholarcomp-home-desktop-light.jpg", "./assets/verified-captures/scholarcomp-cat-desktop-dark.jpg", "Editorial homepage", "Competition catalog", "I wrote a Python verifier that rejects quotations stitched from unrelated passages. I audited 320 rows, checked 305 quotations and corrected 40 link or copy issues.", "Hamza Abdul-Tawwaab built the catalog. The screens show what I audited. The interactive quote test demonstrates my verification rule.", "QA & Python development", "Catalog engineering"], ["The Wonder Bazzar", "wonder", "./assets/verified-captures/wonder-shop-desktop-light.jpg", "./assets/verified-captures/wonder-product-desktop-light.jpg", "Browse the collection", "Inspect a product", "I co-founded the label and built the Next.js storefront with two partners. I kept product browsing on our site and handed checkout to Etsy.", "Three of us worked on the brand and store. These are two steps in the shopping flow. Etsy handles the transaction.", "Co-founder & frontend developer", "Team of three"], ["TetouTalk", "tetoutalk", "./assets/verified-captures/tetoutalk-desktop-light.jpg", "./assets/verified-captures/tetoutalk-mobile-light.jpg", "Desktop lesson view", "Mobile lesson view", "I wrote the Tetouani Darija curriculum and built the study app. I used IndexedDB so learners can keep practicing offline.", "I designed the lessons, review schedule and teacher tools. The two screens show how the same product fits different devices.", "Solo developer & curriculum author", "Independent build"], ["Camp ISMAH", "camp", "./assets/verified-captures/camp-ismah-live-baseline-desktop.jpg", "./assets/verified-captures/camp-ismah-desktop-light.jpg", "Existing website", "My redesign prototype", "I developed an 11-page Astra prototype with illustrated care cards, a tuition estimator and a printable packing list.", "The redesign is a concept. Open the full case to use the comparison slider.", "UX design & prototyping", "Concept only"]];
const labels=[
 ["Approved mark","Header in use","الشعار المعتمد","الشعار في الترويسة"],
 ["Warm wall study","Search interface","دراسة الجدار","واجهة البحث"],
 ["Courtyard study","Three ways to start","دراسة الفناء","ثلاث نقاط بداية"],
 ["Navigation study","Lesson interface","دراسة التصفح","واجهة الدروس"],
 ["Dawn","Indigo","الفجر","النيلي"],
 ["Editorial homepage","Catalog I audited","الصفحة الرئيسية","الفهرس الذي راجعته"],
 ["Collection","Product detail","المجموعة","تفاصيل المنتج"],
 ["Desktop lesson","Mobile lesson","الدرس على الحاسوب","الدرس على الهاتف"],
 ["Existing site","My prototype","الموقع القائم","نموذجي الأولي"]
];
const q=s=>document.querySelector(s), dialog=q('#exhibit'), cards=[...document.querySelectorAll('.project')];
const key=i=>i===4?'firstadhan':collection[i][1];
let pos=0;
const ar=()=>document.documentElement.lang==='ar';
function show(i){
 pos=(i+collection.length)%collection.length;
 const [title,id,left,right,a,b,mine,credit,role,context]=collection[pos];
 const card=cards.find(c=>c.dataset.case===key(pos)), arabic=ar();
 const [first,second]=labels[pos].slice(arabic?2:0);
 const figures=[left,right].map((src,n)=>'<figure><a href="'+src+'" target="_blank" rel="noopener"><img src="'+src+'" alt="'+[first,second][n]+'"></a><figcaption>'+[first,second][n]+' ↗</figcaption></figure>').join('');
 q('#object').innerHTML='<p class="category">'+(arabic?card.querySelector(".category").textContent:role)+'</p><h2 id="object-title">'+title+'</h2><div class="pair">'+figures+'</div><div class="pair notes"><div><b>'+(arabic?'مساهمتي':'My contribution')+'</b><p>'+(arabic?card.querySelector("p:not(.category)").textContent:mine)+'</p></div><div><b>'+(arabic?'سياق العمل':context)+'</b><p>'+(arabic?card.querySelector("small").textContent:credit)+'</p></div></div><a class="text-link" href="'+card.querySelector('a').href+'">'+(arabic?'التفاصيل بالإنجليزية':'Explore the full case')+' ↗</a>';
 dialog.scrollTop=0;
}
function enter(e,k){
 if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
 e.preventDefault();show(collection.findIndex((_,i)=>key(i)===k));dialog.showModal();q('#close').focus();
}
cards.forEach(c=>c.querySelector('a').addEventListener('click',e=>enter(e,c.dataset.case)));
q('#opening').addEventListener('click',e=>enter(e,'room'));
q('#close').onclick=()=>dialog.close();
q('#next').onclick=()=>show(pos+1);
q('#previous').onclick=()=>show(pos-1);
dialog.onkeydown=e=>{if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();show(pos+((e.key==='ArrowRight')!==ar()?1:-1))}};
for(const [sel,translation] of Object.entries({'.byline':'أحمد حمدون · التصميم والتطوير بمساعدة الذكاء الاصطناعي','.wall-credit':'A Room to Pray · دراسة الجدار','#opening':'كيف صار الجدار مساحة للبحث؟ ↗','#next':'التالي','#previous':'السابق','#close':'إغلاق ×'})){
 const el=q(sel), english=el.textContent;
 const en={'.byline':'Ahmed Hamdoun · AI-assisted design & development','.wall-credit':'A Room to Pray · Warm wall study','#opening':'See how the wall became a search field ↗'}[sel]||english;
 const update=()=>el.textContent=ar()?translation:en;update();q('#language-control').addEventListener('click',update);
}
})();
