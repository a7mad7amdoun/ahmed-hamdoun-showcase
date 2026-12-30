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
    identity:["Ahmed Hamdoun","أحمد حمدون"],portfolio:["Portfolio","معرض الأعمال"],
    work:["Work","الأعمال"],about:["About","نبذة"],resume:["Résumé","السيرة الذاتية"],contact:["Contact","التواصل"],
    eyebrow:["Frontend developer · Design · QA","تطوير الواجهات · التصميم · ضمان الجودة"],
    title:["Bilingual interfaces,<br><em>built to work.</em>","واجهات ثنائية اللغة،<br><em>مصممة للعمل.</em>"],
    intro:["I’m Ahmed Hamdoun. I build bilingual interfaces, responsive storefronts and verification tools for product teams.","أنا أحمد حمدون. أبني واجهات ثنائية اللغة ومتاجر متجاوبة وأدوات للتحقق لفرق المنتجات."],
    explore:["Explore selected work","استكشف الأعمال المختارة"],brief:["Recruiter brief","ملخص التوظيف"],
    location:["Tetouan / Tangier, Morocco","تطوان / طنجة، المغرب"],
    art:["Selected identity","هوية مختارة"],artCaption:["Identity & web application","الهوية وتطبيقها على الموقع"],
    selected:["Selected work","أعمال مختارة"],workIntro:["Explore my contributions and the decisions behind each project.","استكشف مساهماتي والقرارات وراء كل مشروع."],
    all:["All work","كل الأعمال"],design:["Frontend & design","الواجهات والتصميم"],ecom:["E-commerce","التجارة الإلكترونية"],ops:["QA & operations","الجودة والعمليات"],
    gallery:["Open the full comparison gallery","افتح معرض المقارنات الكامل"],labs:["Explore interactive labs","استكشف التجارب التفاعلية"],
    approach:["A practical approach to product work.","نهج عملي لتطوير المنتجات."],
    aboutCopy:["I combine visual design with frontend implementation and quality checks. On shared projects, I separate my contributions from Hamza Abdul-Tawwaab’s production work.","أجمع بين التصميم البصري وتطوير الواجهات وفحوص الجودة. في المشاريع المشتركة أوضح مساهماتي وأميزها عن عمل حمزة عبد التواب في الإنتاج."],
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
    eyebrow:".hero .eyebrow",title:"#hero-title",intro:".intro",explore:".hero-actions .primary",brief:"#hero-brief",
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
