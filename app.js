"use strict";
const WHATSAPP_NUMBER="201223862890";
let currentLanguage="ar";
let currentFilter="all";
const langBtn=document.getElementById("langBtn");
const menuBtn=document.getElementById("menuBtn");
const navlinks=document.getElementById("navlinks");
const searchInput=document.getElementById("projectSearch");

function setLanguage(lang){
 currentLanguage=lang;
 document.documentElement.lang=lang;
 document.documentElement.dir=lang==="ar"?"rtl":"ltr";
 document.body.classList.toggle("en",lang==="en");
 document.querySelectorAll("[data-ar][data-en]").forEach(el=>{el.textContent=el.dataset[lang];});
 document.querySelectorAll("[data-placeholder-ar]").forEach(el=>{el.placeholder=el.dataset[lang==="ar"?"placeholderAr":"placeholderEn"];});
 langBtn.textContent=lang==="ar"?"EN":"عربي";
 updateFilters();
 filterProjects();
 updateFormEstimate();
 if(detailsModal.classList.contains("open")&&activeProjectId)renderProjectDetails(activeProjectId);
}
langBtn.addEventListener("click",()=>setLanguage(currentLanguage==="ar"?"en":"ar"));
menuBtn.addEventListener("click",()=>{
 const opened=navlinks.classList.toggle("open");
 menuBtn.setAttribute("aria-expanded",String(opened));
 menuBtn.setAttribute("aria-label",opened?"Close menu":"Open menu");
});
navlinks.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{
 navlinks.classList.remove("open");
 menuBtn.setAttribute("aria-expanded","false");
}));
function updateFilters(){
 document.querySelectorAll(".filter").forEach(btn=>{
  const active=btn.dataset.filter===currentFilter;
  btn.classList.toggle("active",active);
  btn.setAttribute("aria-pressed",String(active));
 });
}
document.querySelectorAll(".filter").forEach(btn=>btn.addEventListener("click",()=>{
 currentFilter=btn.dataset.filter;
 updateFilters();
 filterProjects();
}));
searchInput.addEventListener("input",filterProjects);
function filterProjects(){
 const search=searchInput.value.trim().toLowerCase();
 let count=0;
 document.querySelectorAll(".project").forEach(card=>{
  const category=card.dataset.category;
  const name=(card.dataset.name||"").toLowerCase();
  const title=card.querySelector("h3").textContent.toLowerCase();
  const description=card.querySelector("p").textContent.toLowerCase();
  const favIdx=[...document.querySelectorAll(".project")].indexOf(card);
  const isFav=Array.isArray(savedFavs)&&savedFavs.includes(favIdx);
  const catMatch=currentFilter==="all"||(currentFilter==="favorites"?isFav:category===currentFilter);
  const visible=catMatch&&(!search||(name+" "+title+" "+description).includes(search));
  card.style.display=visible?"":"none";
  if(visible)count++;
 });
 document.getElementById("emptyMessage").style.display=count?"none":"block";
}
/* Service cards prefill the project request form */
document.querySelectorAll("[data-service-select]").forEach(link=>{
 link.addEventListener("click",function(){
  const selectedType=this.dataset.serviceSelect;
  const typeSelect=document.getElementById("clientType");
  if(typeSelect){
   typeSelect.value=selectedType;
   typeSelect.dispatchEvent(new Event("change",{bubbles:true}));
  }
  const detailsField=document.getElementById("clientMessage");
  const serviceTitle=this.closest(".service")?.querySelector("h3");
  const serviceName=serviceTitle?serviceTitle.textContent.trim():"";
  if(detailsField && serviceName){
   const line=currentLanguage==="ar"?`الخدمة المطلوبة: ${serviceName}`:`Requested service: ${serviceName}`;
   if(!detailsField.value.includes(serviceName))detailsField.value=detailsField.value.trim()?detailsField.value.trim()+"\n"+line:line;
  }
  updateFormEstimate();
 });
});
/* Project request form estimate & WhatsApp */
const contactForm=document.getElementById("contactForm");
const clientTypeSelect=document.getElementById("clientType");
const estPagesCountEl=document.getElementById("estPagesCount");
const estTimelineTextEl=document.getElementById("estTimelineText");
const copySummaryBtn=document.getElementById("copySummaryBtn");
const formStatusEl=document.getElementById("formStatus");

function getSelectedPages(){
 return [...document.querySelectorAll('input[name="pages"]:checked')].map(x=>x.nextElementSibling.textContent.trim());
}

function getEstimateSummaryText(){
 const pagesCount=getSelectedPages().length;
 const baseDays=parseInt(clientTypeSelect.selectedOptions[0]?.dataset.days||"0",10);
 if(!baseDays){
  return currentLanguage==="ar"?"يُحدد بعد اختيار النوع":"Set after choosing type";
 }
 const extraPageDays=Math.max(0,pagesCount-2);
 const total=baseDays+extraPageDays;
 return currentLanguage==="ar"
  ?`حوالي ${total} - ${total+3} أيام عمل`
  :`Approx. ${total} - ${total+3} business days`;
}

function updateFormEstimate(){
 if(!estPagesCountEl||!estTimelineTextEl)return;
 estPagesCountEl.textContent=String(getSelectedPages().length);
 estTimelineTextEl.textContent=getEstimateSummaryText();
}

function buildProjectRequestMessage(){
 const name=document.getElementById("clientName").value.trim()||"---";
 const email=document.getElementById("clientEmail").value.trim()||"---";
 const type=clientTypeSelect.selectedOptions[0]?.textContent.trim()||"---";
 const country=document.getElementById("clientCountry").value.trim()||"---";
 const pages=getSelectedPages();
 const details=document.getElementById("clientMessage").value.trim();
 const estimate=getEstimateSummaryText();
 return currentLanguage==="ar"
  ?`مرحباً ABDO WEB STUDIO، أريد مناقشة مشروع موقع جديد.\n\nالاسم: ${name}\nالبريد الإلكتروني: ${email}\nنوع الموقع: ${type}\nالدولة: ${country}\nالصفحات المطلوبة: ${pages.length?pages.join("، "):"لم أحدد بعد"}\nالمدة المبدئية التقديرية: ${estimate}\nتفاصيل إضافية: ${details||"أرغب في مناقشة التفاصيل."}\n\nيرجى التواصل معي لمناقشة الخطوات التالية.`
  :`Hello ABDO WEB STUDIO, I would like to discuss a new website project.\n\nName: ${name}\nEmail: ${email}\nWebsite type: ${type}\nCountry: ${country}\nRequired pages: ${pages.length?pages.join(", "):"Not selected yet"}\nEstimated timeline: ${estimate}\nAdditional details: ${details||"I would like to discuss the details."}\n\nPlease contact me to discuss the next steps.`;
}

clientTypeSelect.addEventListener("change",updateFormEstimate);
document.querySelectorAll('input[name="pages"]').forEach(chk=>{
 chk.addEventListener("change",updateFormEstimate);
});
updateFormEstimate();

copySummaryBtn.addEventListener("click",async()=>{
 const message=buildProjectRequestMessage();
 try{
  await navigator.clipboard.writeText(message);
  formStatusEl.textContent=currentLanguage==="ar"?"تم نسخ ملخص المشروع إلى الحافظة.":"Project summary copied to clipboard.";
 }catch{
  formStatusEl.textContent=currentLanguage==="ar"?"تعذر النسخ تلقائياً، يمكنك الإرسال عبر واتساب مباشرة.":"Could not copy automatically; use WhatsApp button instead.";
 }
});

contactForm.addEventListener("submit",function(e){
 e.preventDefault();
 if(!/^\d{10,15}$/.test(WHATSAPP_NUMBER)){alert("WhatsApp number is invalid.");return;}
 const text=buildProjectRequestMessage();
 const url=`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
 formStatusEl.textContent=currentLanguage==="ar"?"تم تجهيز رسالة المشروع لواتساب.":"Project message prepared for WhatsApp.";
 const opened=window.open(url,"_blank","noopener,noreferrer");
 if(!opened)window.location.href=url;
});
/* بيانات تفاصيل المشاريع */
const projectDetails={
 "abdo-web":{
  title:"ABDO WEB STUDIO",
  category:{ar:"مشروع شخصي • Portfolio",en:"Personal Project • Portfolio"},
  description:{ar:"الموقع الشخصي لعبدو سعد، وهو معرض أعمال رقمي لعرض المشاريع والخدمات والمهارات. تم تصميمه ليكون متجاوباً مع الهواتف وأجهزة الكمبيوتر، ويحتوي على أقسام متعددة ومعرض صور تفاعلي.",en:"Abdo Saad's personal portfolio website, built to showcase projects, services and skills. It features a responsive layout, multiple sections and an interactive image showcase."},
  technologies:["HTML5","CSS3","JavaScript","Responsive Design","GitHub Pages"],
  status:{ar:"الحالة: موقع شخصي منشور ويعمل على الإنترنت.",en:"Status: Published personal website available online."},
  url:"https://20069213.github.io/abdo-web-studio/"
 },
 "abdo-food":{
  title:"ABDO FOOD",
  category:{ar:"مشروع تجريبي • مطعم",en:"Demo Project • Restaurant"},
  description:{ar:"موقع مطعم تجريبي لعرض الأكلات والمشروبات والحلويات بطريقة منظمة. يتضمن واجهة لعرض المنتجات والبحث والتصنيفات وسلة طلبات تفاعلية.",en:"A restaurant demo website for presenting food, drinks and desserts in an organized layout. It includes product listings, search, categories and an interactive order cart."},
  technologies:["HTML5","CSS3","JavaScript","Responsive Design"],
  status:{ar:"الحالة: مشروع تجريبي. يمكنك فتح صفحة المطعم لمعاينته.",en:"Status: Demo project. Open the restaurant page to preview it."},
  url:"food.html"
 },
 "abdo-store":{
  title:"ABDO STORE",
  category:{ar:"مشروع تجريبي • متجر إلكتروني",en:"Demo Project • E-commerce"},
  description:{ar:"متجر إلكتروني تجريبي لعرض المنتجات وتنظيمها في تصنيفات، مع إمكانية البحث والتفاعل مع سلة المشتريات.",en:"An online store demo for displaying products and organizing them into categories, with search and an interactive shopping cart."},
  technologies:["HTML5","CSS3","JavaScript","Responsive Design"],
  status:{ar:"الحالة: مشروع تجريبي. يمكنك فتح صفحة المتجر لمعاينته.",en:"Status: Demo project. Open the store page to preview it."},
  url:"store.html"
 },
 "upcoming":{
  title:{ar:"مشروع قادم",en:"Upcoming Project"},
  category:{ar:"مشروع جديد",en:"New Project"},
  description:{ar:"هذا المكان مخصص للمشروع القادم. ستتم إضافة وصف المشروع وصوره ورابطه بعد الانتهاء من تطويره.",en:"This space is reserved for the next project. Its description, images and link will be added after development is complete."},
  technologies:["Coming Soon"],
  status:{ar:"الحالة: لم يتم نشر المشروع بعد.",en:"Status: This project has not been published yet."},
  url:null
 },
 "joes-pizza":{
  title:"Joe's Pizza",
  category:{ar:"موقع خارجي • للإلهام",en:"External Website • Inspiration"},
  description:{ar:"موقع مطعم حقيقي يمكن زيارته للاطلاع على طريقة عرض قوائم الطعام وتصميم مواقع المطاعم. هذا الموقع ليس من تنفيذ ABDO WEB STUDIO، وإنما تمت إضافته كمثال للإلهام.",en:"An existing restaurant website that can be explored for menu presentation and restaurant web design inspiration. This website was not created by ABDO WEB STUDIO; it is included as an inspiration example."},
  technologies:["External Website","Restaurant Design","Inspiration"],
  status:{ar:"الحالة: موقع خارجي مستقل، وليس مشروعاً منفذاً بواسطة ABDO WEB STUDIO.",en:"Status: Independent external website, not developed by ABDO WEB STUDIO."},
  url:"https://www.joespizzanyc.com/"
 },
 "levain":{
  title:"Levain Bakery",
  category:{ar:"موقع خارجي • للإلهام",en:"External Website • Inspiration"},
  description:{ar:"موقع مخبوزات حقيقي يمكن زيارته للاطلاع على طريقة عرض المنتجات والصور وتجربة المستخدم. هذا الموقع ليس من تنفيذ ABDO WEB STUDIO، وإنما تمت إضافته كمثال للإلهام.",en:"An existing bakery website to explore product presentation, imagery and user experience. This website was not created by ABDO WEB STUDIO; it is included as an inspiration example."},
  technologies:["External Website","Bakery Design","Inspiration"],
  status:{ar:"الحالة: موقع خارجي مستقل، وليس مشروعاً منفذاً بواسطة ABDO WEB STUDIO.",en:"Status: Independent external website, not developed by ABDO WEB STUDIO."},
  url:"https://levainbakery.com/"
 }
};
/* التحكم في نافذة تفاصيل المشروع */
const detailsModal=document.getElementById("detailsModal");
const detailsClose=document.getElementById("detailsClose");
const detailsDone=document.getElementById("detailsDone");
const detailsCategory=document.getElementById("detailsCategory");
const detailsTitle=document.getElementById("detailsTitle");
const detailsDescription=document.getElementById("detailsDescription");
const detailsTech=document.getElementById("detailsTech");
const detailsStatus=document.getElementById("detailsStatus");
const detailsVisit=document.getElementById("detailsVisit");
let activeProjectId=null;
let previousFocusedElement=null;
function renderProjectDetails(projectId){
 const project=projectDetails[projectId];
 if(!project)return;
 const lang=currentLanguage;
 const title=typeof project.title==="string"?project.title:project.title[lang];
 detailsTitle.textContent=title;
 detailsCategory.textContent=project.category[lang];
 detailsDescription.textContent=project.description[lang];
 detailsStatus.textContent=project.status[lang];
 detailsTech.replaceChildren();
 project.technologies.forEach(tech=>{
  const tag=document.createElement("span");
  tag.textContent=tech;
  detailsTech.appendChild(tag);
 });
 if(project.url){
  detailsVisit.href=project.url;
  detailsVisit.style.display="inline-flex";
 }else{
  detailsVisit.removeAttribute("href");
  detailsVisit.style.display="none";
 }
}
function openProjectDetails(projectId){
 if(!projectDetails[projectId])return;
 activeProjectId=projectId;
 previousFocusedElement=document.activeElement;
 renderProjectDetails(projectId);
 detailsModal.classList.add("open");
 detailsModal.setAttribute("aria-hidden","false");
 document.body.style.overflow="hidden";
 detailsClose.focus();
}
function closeProjectDetails(){
 detailsModal.classList.remove("open");
 detailsModal.setAttribute("aria-hidden","true");
 document.body.style.overflow="";
 activeProjectId=null;
 if(previousFocusedElement&&typeof previousFocusedElement.focus==="function")previousFocusedElement.focus();
}
document.querySelectorAll(".details-trigger").forEach(button=>button.addEventListener("click",()=>openProjectDetails(button.dataset.project)));
detailsClose.addEventListener("click",closeProjectDetails);
detailsDone.addEventListener("click",closeProjectDetails);
detailsModal.addEventListener("click",event=>{if(event.target===detailsModal)closeProjectDetails();});
document.addEventListener("keydown",event=>{
 if(event.key==="Escape"&&detailsModal.classList.contains("open"))closeProjectDetails();
});
/* تكبير صور المشاريع */
const imageLightbox=document.getElementById("imageLightbox");
const lightboxImage=document.getElementById("lightboxImage");
const lightboxCaption=document.getElementById("lightboxCaption");
const imageLightboxClose=document.getElementById("imageLightboxClose");
let lightboxPreviousFocus=null;
function openProjectImage(img){
 if(!img)return;
 lightboxPreviousFocus=document.activeElement;
 lightboxImage.src=img.currentSrc||img.src;
 lightboxImage.alt=img.alt||"Project image";
 const project=img.closest(".project");
 const title=project?.querySelector("h3");
 lightboxCaption.textContent=title?title.textContent:"";
 imageLightbox.classList.add("open");
 imageLightbox.setAttribute("aria-hidden","false");
 document.body.style.overflow="hidden";
 imageLightboxClose.focus();
}
function closeProjectImage(){
 if(!imageLightbox.classList.contains("open"))return;
 imageLightbox.classList.remove("open");
 imageLightbox.setAttribute("aria-hidden","true");
 lightboxImage.removeAttribute("src");
 lightboxImage.alt="";
 lightboxCaption.textContent="";
 document.body.style.overflow="";
 if(lightboxPreviousFocus&&typeof lightboxPreviousFocus.focus==="function")lightboxPreviousFocus.focus();
}
document.querySelectorAll(".project-image img").forEach(img=>{
 img.setAttribute("tabindex","0");
 img.setAttribute("role","button");
 img.setAttribute("aria-label",currentLanguage==="ar"?"تكبير صورة المشروع":"Enlarge project image");
 img.addEventListener("click",()=>openProjectImage(img));
 img.addEventListener("keydown",event=>{
  if(event.key==="Enter"||event.key===" "){event.preventDefault();openProjectImage(img);}
 });
});
imageLightboxClose.addEventListener("click",closeProjectImage);
imageLightbox.addEventListener("click",event=>{if(event.target===imageLightbox)closeProjectImage();});
document.addEventListener("keydown",event=>{
 if(event.key==="Escape"&&imageLightbox.classList.contains("open"))closeProjectImage();
});
/* معرض الصور المتحرك */
const showcaseSlides=[...document.querySelectorAll(".showcase-slide")];
const showcaseDots=document.getElementById("showcaseDots");
const showcaseCount=document.getElementById("showcaseCount");
const showcaseFrame=document.getElementById("showcaseFrame");
let showcaseIndex=0;
let showcaseTimer=null;
let showcasePaused=false;
showcaseSlides.forEach((slide,index)=>{
 const dot=document.createElement("button");
 dot.type="button";
 dot.className="showcase-dot"+(index===0?" active":"");
 dot.setAttribute("aria-label",`عرض الصورة ${index+1}`);
 dot.addEventListener("click",()=>{showShowcase(index);restartShowcaseTimer();});
 showcaseDots.appendChild(dot);
});
function showShowcase(nextIndex){
 const oldIndex=showcaseIndex;
 nextIndex=(nextIndex+showcaseSlides.length)%showcaseSlides.length;
 if(nextIndex===oldIndex)return;
 const oldSlide=showcaseSlides[oldIndex];
 const newSlide=showcaseSlides[nextIndex];
 oldSlide.classList.remove("active");
 oldSlide.classList.add("exit-right");
 newSlide.classList.remove("exit-right");
 newSlide.classList.add("active");
 showcaseSlides.forEach((slide,index)=>{
  if(index!==oldIndex&&index!==nextIndex)slide.classList.remove("active","exit-right");
 });
 showcaseIndex=nextIndex;
 [...showcaseDots.children].forEach((dot,index)=>dot.classList.toggle("active",index===showcaseIndex));
 showcaseCount.textContent=`${String(showcaseIndex+1).padStart(2,"0")} / ${String(showcaseSlides.length).padStart(2,"0")}`;
 setTimeout(()=>oldSlide.classList.remove("exit-right"),850);
}
function nextShowcase(){showShowcase(showcaseIndex+1);}
function previousShowcase(){showShowcase(showcaseIndex-1);}
document.getElementById("showcaseNext").addEventListener("click",()=>{nextShowcase();restartShowcaseTimer();});
document.getElementById("showcasePrev").addEventListener("click",()=>{previousShowcase();restartShowcaseTimer();});
function startShowcaseTimer(){
 if(showcaseTimer||showcasePaused||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
 showcaseTimer=setInterval(nextShowcase,3000);
}
function stopShowcaseTimer(){clearInterval(showcaseTimer);showcaseTimer=null;}
function restartShowcaseTimer(){stopShowcaseTimer();startShowcaseTimer();}
showcaseFrame.addEventListener("mouseenter",()=>{showcasePaused=true;stopShowcaseTimer();});
showcaseFrame.addEventListener("mouseleave",()=>{showcasePaused=false;startShowcaseTimer();});
showcaseFrame.addEventListener("touchstart",()=>{showcasePaused=true;stopShowcaseTimer();},{passive:true});
showcaseFrame.addEventListener("touchend",()=>{showcasePaused=false;startShowcaseTimer();},{passive:true});
document.addEventListener("visibilitychange",()=>{if(document.hidden)stopShowcaseTimer();else startShowcaseTimer();});
startShowcaseTimer();
/* ظهور العناصر عند التمرير */
const reduceMotion=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if("IntersectionObserver"in window&&!reduceMotion){
 const observer=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
   if(entry.isIntersecting){entry.target.classList.add("show");observer.unobserve(entry.target);}
  });
 },{threshold:.12});
 document.querySelectorAll(".reveal").forEach(el=>observer.observe(el));
}else{
 document.querySelectorAll(".reveal").forEach(el=>el.classList.add("show"));
}

/* === v2 Interactive Enhancements === */
const scrollProgressBar=document.getElementById("scrollProgressBar");
const backToTopBtn=document.getElementById("backToTopBtn");
const toastMsg=document.getElementById("toastMsg");
let toastTimer=null;

function showToast(text){
 if(!toastMsg)return;
 toastMsg.textContent=text;
 toastMsg.classList.add("show");
 clearTimeout(toastTimer);
 toastTimer=setTimeout(()=>toastMsg.classList.remove("show"),2600);
}

// Update scroll progress bar & Back-to-top button
function handleScrollUI(){
 const scrollTop=window.scrollY||document.documentElement.scrollTop;
 const docHeight=document.documentElement.scrollHeight-window.innerHeight;
 const pct=docHeight>0?Math.min(100,Math.max(0,(scrollTop/docHeight)*100)):0;
 if(scrollProgressBar)scrollProgressBar.style.width=pct+"%";
 if(backToTopBtn)backToTopBtn.classList.toggle("visible",scrollTop>420);
}
window.addEventListener("scroll",handleScrollUI,{passive:true});
handleScrollUI();
if(backToTopBtn){
 backToTopBtn.addEventListener("click",()=>window.scrollTo({top:0,behavior:"smooth"}));
}

// Scrollspy for active navigation link
const navSectionLinks=[...document.querySelectorAll('.navlinks a[href^="#"]')];
const trackedSections=navSectionLinks.map(a=>document.querySelector(a.getAttribute("href"))).filter(Boolean);
if("IntersectionObserver" in window && trackedSections.length){
 const spyObserver=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
   if(entry.isIntersecting){
    const id="#"+entry.target.id;
    navSectionLinks.forEach(link=>link.classList.toggle("active-link",link.getAttribute("href")===id));
   }
  });
 },{rootMargin:"-35% 0px -55% 0px"});
 trackedSections.forEach(sec=>spyObserver.observe(sec));
}

// Toast feedback on copy summary
if(copySummaryBtn){
 copySummaryBtn.addEventListener("click",()=>{
  setTimeout(()=>{
   if(formStatusEl && formStatusEl.textContent)showToast(formStatusEl.textContent);
  },60);
 });
}

// Showcase manual Pause/Play & Swipe support
const showcasePauseBtn=document.getElementById("showcasePauseBtn");
const showcaseProgressFill=document.getElementById("showcaseProgressFill");
let manualPause=false;
function animateShowcaseProgress(){
 if(!showcaseProgressFill)return;
 showcaseProgressFill.style.transition="none";
 showcaseProgressFill.style.width="0%";
 if(showcasePaused||manualPause)return;
 requestAnimationFrame(()=>{
  requestAnimationFrame(()=>{
   showcaseProgressFill.style.transition="width 3s linear";
   showcaseProgressFill.style.width="100%";
  });
 });
}
if(showcasePauseBtn){
 showcasePauseBtn.addEventListener("click",()=>{
  manualPause=!manualPause;
  showcasePaused=manualPause;
  showcasePauseBtn.textContent=manualPause?"▶":"❚❚";
  showcasePauseBtn.setAttribute("aria-label",manualPause?"تشغيل العرض":"إيقاف مؤقت");
  if(manualPause){
   stopShowcaseTimer();
   if(showcaseProgressFill){showcaseProgressFill.style.transition="none";showcaseProgressFill.style.width="0%";}
  }else{
   startShowcaseTimer();
   animateShowcaseProgress();
  }
 });
}
// Touch swipe for showcase
let touchStartX=0;
showcaseFrame.addEventListener("touchstart",e=>{
 if(e.touches&&e.touches.length)touchStartX=e.touches[0].clientX;
},{passive:true});
showcaseFrame.addEventListener("touchend",e=>{
 if(!e.changedTouches||!e.changedTouches.length)return;
 const diff=e.changedTouches[0].clientX-touchStartX;
 if(Math.abs(diff)>45){
  if(diff>0)previousShowcase();
  else nextShowcase();
  if(!manualPause){restartShowcaseTimer();animateShowcaseProgress();}
 }
},{passive:true});
animateShowcaseProgress();


/* === v3 Interactive Features === */
// 1. Hero Interactive Preview Tabs
const heroPreviews={
 studio:{badge:"Portfolio & Web Agency",title:'ABDO WEB<br><span class="gradient">STUDIO.</span>',cards:[{i:"⚡",ar:"سريع",en:"Fast"},{i:"📱",ar:"متجاوب",en:"Responsive"},{i:"🎨",ar:"احترافي",en:"Modern"}]},
 store:{badge:"E-commerce Experience",title:'ABDO<br><span class="gradient">STORE.</span>',cards:[{i:"🛍️",ar:"منتجات",en:"Products"},{i:"🔎",ar:"بحث ذكي",en:"Search"},{i:"🛒",ar:"سلة طلب",en:"Cart"}]},
 food:{badge:"Restaurant & Menu",title:'ABDO<br><span class="gradient">FOOD.</span>',cards:[{i:"🍕",ar:"منيو",en:"Menu"},{i:"⚡",ar:"طلب سريع",en:"Order"},{i:"⭐",ar:"تقييمات",en:"Rated"}]}
};
const heroTabs=[...document.querySelectorAll(".hero-tab")];
const mockBadge=document.getElementById("mockBadge");
const mockTitle=document.getElementById("mockTitle");
const mockMiniCards=document.getElementById("mockMiniCards");
function renderHeroPreview(key){
 const d=heroPreviews[key];
 if(!d||!mockTitle)return;
 mockBadge.textContent=d.badge;
 mockTitle.innerHTML=d.title;
 mockMiniCards.innerHTML=d.cards.map(c=>`<div class="mock-mini-card"><i>${c.i}</i>${c[currentLanguage]}</div>`).join("");
}
heroTabs.forEach(tab=>{
 tab.addEventListener("click",()=>{
  heroTabs.forEach(t=>t.classList.remove("active"));
  tab.classList.add("active");
  renderHeroPreview(tab.dataset.preview);
 });
});

// 2. Live Code Terminal Typing Animation
const terminalBody=document.getElementById("terminalBody");
const terminalReplayBtn=document.getElementById("terminalReplayBtn");
const terminalLines=[
 {html:'<span class="t-cm">// 🚀 Building your next project with ABDO WEB STUDIO</span>'},
 {html:'<span class="t-kw">const</span> project = {'},
 {html:'  studio: <span class="t-str">"ABDO WEB STUDIO"</span>,'},
 {html:'  responsive: <span class="t-kw">true</span>,'},
 {html:'  languages: [<span class="t-str">"AR"</span>, <span class="t-str">"EN"</span>],'},
 {html:'  features: [<span class="t-str">"Fast"</span>, <span class="t-str">"SEO"</span>, <span class="t-str">"WhatsApp Orders"</span>]'},
 {html:'};'},
 {html:''},
 {html:'<span class="t-kw">function</span> <span class="t-fn">launchWebsite</span>(config) {'},
 {html:'  console.<span class="t-fn">log</span>(<span class="t-str">"✓ Deploying "</span> + config.studio + <span class="t-str">"..."</span>);'},
 {html:'  <span class="t-kw">return</span> <span class="t-str">"🎉 Ready for clients!"</span>;'},
 {html:'}'},
 {html:'<span class="t-fn">launchWebsite</span>(project);'}
];
let termTimer=null;
function playTerminal(){
 if(!terminalBody)return;
 clearTimeout(termTimer);
 terminalBody.innerHTML='<span class="t-cursor"></span>';
 let i=0;
 function nextLine(){
  if(i>=terminalLines.length)return;
  const cursor=terminalBody.querySelector(".t-cursor");
  if(cursor)cursor.remove();
  const div=document.createElement("div");
  div.innerHTML=terminalLines[i].html||"&nbsp;";
  terminalBody.appendChild(div);
  const newCursor=document.createElement("span");
  newCursor.className="t-cursor";
  terminalBody.appendChild(newCursor);
  i++;
  termTimer=setTimeout(nextLine,260);
 }
 nextLine();
}
if(terminalReplayBtn)terminalReplayBtn.addEventListener("click",playTerminal);
if(terminalBody && "IntersectionObserver" in window){
 const tObs=new IntersectionObserver(entries=>{
  entries.forEach(e=>{
   if(e.isIntersecting){playTerminal();tObs.unobserve(terminalBody);}
  });
 },{threshold:0.25});
 tObs.observe(terminalBody);
}else{playTerminal();}

// 3. Price Estimator + LocalStorage Auto-Save for Contact Form
const estPriceTextEl=document.getElementById("estPriceText");
const draftNoteEl=document.getElementById("draftNote");
const basePrices={
 "landing":1500,"personal":2500,"custom-website":3000,"business":3500,
 "restaurant":4500,"online-store":6000,"interactive":4500,"ai":7500,"other":3000
};
function updatePriceEstimate(){
 if(!estPriceTextEl)return;
 const typeVal=clientTypeSelect.value;
 if(!typeVal||!basePrices[typeVal]){estPriceTextEl.textContent="—";return;}
 let total=basePrices[typeVal];
 const extraPages=Math.max(0,getSelectedPages().length-3);
 total+=extraPages*350;
 document.querySelectorAll('input[name="addons"]:checked').forEach(a=>{
  total+=parseInt(a.dataset.price||"0",10);
 });
 estPriceTextEl.textContent=currentLanguage==="ar"?`~ ${total.toLocaleString()} ج.م`:`~ ${total.toLocaleString()} EGP`;
}
function saveFormDraft(){
 try{
  const data={
   name:document.getElementById("clientName").value,
   email:document.getElementById("clientEmail").value,
   type:clientTypeSelect.value,
   country:document.getElementById("clientCountry").value,
   msg:document.getElementById("clientMessage").value
  };
  localStorage.setItem("abdo_web_studio_draft",JSON.stringify(data));
  if(draftNoteEl)draftNoteEl.textContent=currentLanguage==="ar"?"تم حفظ مسودتك تلقائياً ✓":"Draft auto-saved ✓";
 }catch{}
}
function loadFormDraft(){
 try{
  const raw=localStorage.getItem("abdo_web_studio_draft");
  if(!raw)return;
  const d=JSON.parse(raw);
  if(d.name)document.getElementById("clientName").value=d.name;
  if(d.email)document.getElementById("clientEmail").value=d.email;
  if(d.type)clientTypeSelect.value=d.type;
  if(d.country)document.getElementById("clientCountry").value=d.country;
  if(d.msg)document.getElementById("clientMessage").value=d.msg;
 }catch{}
}
loadFormDraft();
clientTypeSelect.addEventListener("change",()=>{updatePriceEstimate();saveFormDraft();});
document.querySelectorAll('input[name="pages"],input[name="addons"]').forEach(chk=>{
 chk.addEventListener("change",updatePriceEstimate);
});
["clientName","clientEmail","clientCountry","clientMessage"].forEach(id=>{
 const el=document.getElementById(id);
 if(el)el.addEventListener("input",saveFormDraft);
});
updatePriceEstimate();

// 4. Share Website Button
const shareSiteBtn=document.getElementById("shareSiteBtn");
if(shareSiteBtn){
 shareSiteBtn.addEventListener("click",async()=>{
  const shareUrl="https://20069213.github.io/abdo-web-studio/";
  try{
   if(navigator.share){
    await navigator.share({title:"ABDO WEB STUDIO",url:shareUrl});
   }else{
    await navigator.clipboard.writeText(shareUrl);
    showToast(currentLanguage==="ar"?"تم نسخ رابط الموقع!":"Website link copied!");
   }
  }catch{}
 });
}


/* === v4 Interactive Features === */
// 1. Command Palette (Ctrl+K or /)
const cmdModal=document.getElementById("cmdModal");
const cmdInput=document.getElementById("cmdInput");
const cmdList=document.getElementById("cmdList");
const openCmdBtn=document.getElementById("openCmdBtn");
const cmdCloseBtn=document.getElementById("cmdCloseBtn");
const quickJumpItems=[
 {ar:"الرئيسية",en:"Home",sub:"#home",href:"#home"},
 {ar:"شاشة الكود الحية (الترمنال)",en:"Live Code Terminal",sub:"#live-code",href:"#live-code"},
 {ar:"من أنا",en:"About Me",sub:"#about",href:"#about"},
 {ar:"معرض الأعمال",en:"Portfolio",sub:"#projects",href:"#projects"},
 {ar:"معرض الصور المتحرك",en:"Interactive Showcase",sub:"#showcase",href:"#showcase"},
 {ar:"الخدمات",en:"Services",sub:"#services",href:"#services"},
 {ar:"الباقات والأسعار التقديرية",en:"Packages & Pricing",sub:"#packages",href:"#packages"},
 {ar:"الأسئلة الشائعة",en:"FAQ",sub:"#faq",href:"#faq"},
 {ar:"نموذج طلب مشروع وحاسبة التكلفة",en:"Project Request & Estimator",sub:"#contact",href:"#contact"}
];
let cmdSelectedIdx=0;
function renderCmdList(query=""){
 const q=query.trim().toLowerCase();
 const matches=quickJumpItems.filter(it=>!q||it.ar.toLowerCase().includes(q)||it.en.toLowerCase().includes(q)||it.sub.toLowerCase().includes(q));
 cmdSelectedIdx=0;
 cmdList.innerHTML="";
 if(!matches.length){
  cmdList.innerHTML='<div style="padding:14px;color:#8493a3;font-size:12px;text-align:center">'+(currentLanguage==="ar"?"لا توجد نتائج مطابقة":"No matching items")+'</div>';
  return;
 }
 matches.forEach((it,idx)=>{
  const btn=document.createElement("button");
  btn.type="button";
  btn.className="cmd-item"+(idx===0?" selected":"");
  btn.innerHTML=`<span>${it[currentLanguage]}</span><small>${it.sub}</small>`;
  btn.addEventListener("click",()=>{
   closeCmdModal();
   const target=document.querySelector(it.href);
   if(target)target.scrollIntoView({behavior:"smooth"});
  });
  cmdList.appendChild(btn);
 });
}
function openCmdModal(){
 if(!cmdModal)return;
 cmdModal.classList.add("open");
 cmdInput.value="";
 renderCmdList("");
 setTimeout(()=>cmdInput.focus(),30);
}
function closeCmdModal(){
 if(!cmdModal)return;
 cmdModal.classList.remove("open");
}
if(openCmdBtn)openCmdBtn.addEventListener("click",openCmdModal);
if(cmdCloseBtn)cmdCloseBtn.addEventListener("click",closeCmdModal);
if(cmdModal)cmdModal.addEventListener("click",e=>{if(e.target===cmdModal)closeCmdModal();});
if(cmdInput){
 cmdInput.addEventListener("input",()=>renderCmdList(cmdInput.value));
 cmdInput.addEventListener("keydown",e=>{
  const items=[...cmdList.querySelectorAll(".cmd-item")];
  if(!items.length)return;
  if(e.key==="ArrowDown"){e.preventDefault();cmdSelectedIdx=(cmdSelectedIdx+1)%items.length;items.forEach((el,i)=>el.classList.toggle("selected",i===cmdSelectedIdx));}
  else if(e.key==="ArrowUp"){e.preventDefault();cmdSelectedIdx=(cmdSelectedIdx-1+items.length)%items.length;items.forEach((el,i)=>el.classList.toggle("selected",i===cmdSelectedIdx));}
  else if(e.key==="Enter"){e.preventDefault();items[cmdSelectedIdx]?.click();}
 });
}
document.addEventListener("keydown",e=>{
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"){e.preventDefault();openCmdModal();}
 else if(e.key==="Escape"&&cmdModal?.classList.contains("open"))closeCmdModal();
});

// 2. Project Comparison Logic
const compareChks=[...document.querySelectorAll(".compare-chk")];
const compareBar=document.getElementById("compareBar");
const comparePills=document.getElementById("comparePills");
const openCompareModalBtn=document.getElementById("openCompareModalBtn");
const compareModal=document.getElementById("compareModal");
const compareTableWrap=document.getElementById("compareTableWrap");
const compareClose=document.getElementById("compareClose");
const compareDone=document.getElementById("compareDone");

function getComparedIds(){
 return compareChks.filter(c=>c.checked).map(c=>c.dataset.cmp);
}
function updateCompareBar(){
 const ids=getComparedIds();
 if(!compareBar||!comparePills)return;
 compareBar.classList.toggle("active",ids.length>=2);
 comparePills.innerHTML=ids.map(id=>{
  const p=projectDetails[id];
  const t=p?(typeof p.title==="string"?p.title:p.title[currentLanguage]):id;
  return `<span class="compare-pill">${t}</span>`;
 }).join("");
}
compareChks.forEach(chk=>{
 chk.addEventListener("change",()=>{
  const checked=getComparedIds();
  if(checked.length>3){
   chk.checked=false;
   showToast(currentLanguage==="ar"?"يمكنك مقارنة حتى 3 مشاريع كحد أقصى":"You can compare up to 3 projects max");
   return;
  }
  updateCompareBar();
 });
});
function openCompareModal(){
 const ids=getComparedIds();
 if(ids.length<2||!compareModal||!compareTableWrap)return;
 const rows=[
  {labelAr:"التصنيف",labelEn:"Category",val:id=>projectDetails[id]?.category[currentLanguage]||"—"},
  {labelAr:"التقنيات",labelEn:"Tech Stack",val:id=>(projectDetails[id]?.technologies||[]).join(" • ")},
  {labelAr:"الحالة",labelEn:"Status",val:id=>projectDetails[id]?.status[currentLanguage]||"—"}
 ];
 let htmlTbl='<table class="compare-table"><thead><tr><th>'+(currentLanguage==="ar"?"المعيار":"Criteria")+'</th>';
 ids.forEach(id=>{
  const p=projectDetails[id];
  const t=p?(typeof p.title==="string"?p.title:p.title[currentLanguage]):id;
  htmlTbl+=`<th>${t}</th>`;
 });
 htmlTbl+='</tr></thead><tbody>';
 rows.forEach(r=>{
  htmlTbl+=`<tr><td><strong>${currentLanguage==="ar"?r.labelAr:r.labelEn}</strong></td>`;
  ids.forEach(id=>{htmlTbl+=`<td>${r.val(id)}</td>`;});
  htmlTbl+='</tr>';
 });
 htmlTbl+='</tbody></table>';
 compareTableWrap.innerHTML=htmlTbl;
 compareModal.classList.add("open");
 compareModal.setAttribute("aria-hidden","false");
}
function closeCompareModal(){
 if(!compareModal)return;
 compareModal.classList.remove("open");
 compareModal.setAttribute("aria-hidden","true");
}
if(openCompareModalBtn)openCompareModalBtn.addEventListener("click",openCompareModal);
if(compareClose)compareClose.addEventListener("click",closeCompareModal);
if(compareDone)compareDone.addEventListener("click",closeCompareModal);
if(compareModal)compareModal.addEventListener("click",e=>{if(e.target===compareModal)closeCompareModal();});

// 3. Quick Chat Drawer
const quickChatModal=document.getElementById("quickChatModal");
const openQuickChatBtn=document.getElementById("openQuickChatBtn");
const qcCloseBtn=document.getElementById("qcCloseBtn");
const qcTextarea=document.getElementById("qcTextarea");
const qcSendBtn=document.getElementById("qcSendBtn");
if(openQuickChatBtn&&quickChatModal){
 openQuickChatBtn.addEventListener("click",()=>{
  quickChatModal.classList.toggle("open");
  if(quickChatModal.classList.contains("open")&&qcTextarea)setTimeout(()=>qcTextarea.focus(),40);
 });
}
if(qcCloseBtn&&quickChatModal)qcCloseBtn.addEventListener("click",()=>quickChatModal.classList.remove("open"));
document.querySelectorAll(".qc-preset").forEach(btn=>{
 btn.addEventListener("click",()=>{
  if(qcTextarea)qcTextarea.value=btn.dataset[currentLanguage==="ar"?"qAr":"qEn"]||btn.textContent;
 });
});
if(qcSendBtn&&qcTextarea){
 qcSendBtn.addEventListener("click",()=>{
  const txt=qcTextarea.value.trim()||(currentLanguage==="ar"?"مرحباً ABDO WEB STUDIO، أريد استفساراً سريعاً.":"Hello ABDO WEB STUDIO, I have a quick question.");
  const url=`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(txt)}`;
  window.open(url,"_blank","noopener,noreferrer");
 });
}


/* === v5 World-Class Interactive Engine === */
// 1. Preloader smooth dismiss
const v5Loader=document.getElementById("v5Loader");
if(v5Loader){
 window.addEventListener("load",()=>setTimeout(()=>v5Loader.classList.add("done"),500));
 setTimeout(()=>v5Loader.classList.add("done"),1600);
}

// 2. Dynamic Accent Theme Switcher (persisted in localStorage)
const swatchBtns=[...document.querySelectorAll(".swatch-btn")];
function applyAccent(name){
 if(name==="orange")document.body.removeAttribute("data-accent");
 else document.body.setAttribute("data-accent",name);
 swatchBtns.forEach(b=>b.classList.toggle("active",b.dataset.accent===name));
 try{localStorage.setItem("abdo_accent_theme",name);}catch{}
}
swatchBtns.forEach(btn=>btn.addEventListener("click",()=>{
 applyAccent(btn.dataset.accent);
 showToast(currentLanguage==="ar"?"تم تغيير لون هوية الموقع!":"Accent theme updated!");
}));
try{
 const savedAccent=localStorage.getItem("abdo_accent_theme");
 if(savedAccent)applyAccent(savedAccent);
}catch{}

// 3. Mouse Spotlight Hover Effect on Cards + Subtle 3D Tilt on Hero Visual
document.querySelectorAll(".project,.service,.price-card").forEach(card=>{
 card.addEventListener("mousemove",e=>{
  const r=card.getBoundingClientRect();
  card.style.setProperty("--mx",((e.clientX-r.left)/r.width*100).toFixed(1)+"%");
  card.style.setProperty("--my",((e.clientY-r.top)/r.height*100).toFixed(1)+"%");
 });
});
const heroVisualCard=document.querySelector(".visual-card");
if(heroVisualCard && window.matchMedia("(hover:hover)").matches){
 heroVisualCard.addEventListener("mousemove",e=>{
  const r=heroVisualCard.getBoundingClientRect();
  const x=(e.clientX-r.left)/r.width-0.5;
  const y=(e.clientY-r.top)/r.height-0.5;
  heroVisualCard.style.transform=`perspective(900px) rotateY(${x*10}deg) rotateX(${-y*10}deg) translateY(-4px)`;
 });
 heroVisualCard.addEventListener("mouseleave",()=>{
  heroVisualCard.style.transform="rotate(-3deg)";
 });
}

// 4. Ambient Cursor Glow Follower (Desktop)
const cursorGlow=document.getElementById("cursorGlow");
if(cursorGlow && window.matchMedia("(hover:hover)").matches){
 window.addEventListener("mousemove",e=>{
  cursorGlow.style.opacity="1";
  cursorGlow.style.left=e.clientX+"px";
  cursorGlow.style.top=e.clientY+"px";
 },{passive:true});
}


/* === v6 Next-Level Interactive Engine === */
// 1. Subtle Web Audio API Micro-Sound Effects (no external files needed)
let sfxEnabled=true;
let audioCtx=null;
const sfxBtn=document.getElementById("sfxBtn");
function playSoftTick(freq=520,dur=0.045){
 if(!sfxEnabled)return;
 try{
  if(!audioCtx)audioCtx=new (window.AudioContext||window.webkitAudioContext)();
  const osc=audioCtx.createOscillator();
  const gain=audioCtx.createGain();
  osc.type="sine";
  osc.frequency.setValueAtTime(freq,audioCtx.currentTime);
  gain.gain.setValueAtTime(0.03,audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.0001,audioCtx.currentTime+dur);
  osc.connect(gain);gain.connect(audioCtx.destination);
  osc.start();osc.stop(audioCtx.currentTime+dur);
 }catch{}
}
if(sfxBtn){
 sfxBtn.addEventListener("click",()=>{
  sfxEnabled=!sfxEnabled;
  sfxBtn.textContent=sfxEnabled?"🔊":"🔇";
  sfxBtn.classList.toggle("muted",!sfxEnabled);
  if(sfxEnabled)playSoftTick(660,0.06);
  showToast(sfxEnabled?(currentLanguage==="ar"?"تم تشغيل المؤثرات الصوتية":"Sound FX enabled"):(currentLanguage==="ar"?"تم كتم المؤثرات الصوتية":"Sound FX muted"));
 });
}
document.querySelectorAll("button,a.primary,a.service-cta,.swatch-btn,.hero-tab").forEach(el=>{
 el.addEventListener("click",()=>playSoftTick(560,0.04),{passive:true});
});

// 2. Interactive Particle Constellation Canvas in Hero
const pCanvas=document.getElementById("heroParticles");
if(pCanvas && !window.matchMedia("(prefers-reduced-motion: reduce)").matches){
 const ctx=pCanvas.getContext("2d");
 let w=0,h=0,pts=[],mouse={x:-999,y:-999};
 function resizeP(){
  const hero=document.getElementById("home");
  if(!hero)return;
  w=pCanvas.width=hero.offsetWidth;
  h=pCanvas.height=hero.offsetHeight;
  const count=Math.min(55,Math.floor((w*h)/18000));
  pts=Array.from({length:count},()=>({
   x:Math.random()*w,y:Math.random()*h,
   vx:(Math.random()-0.5)*0.45,vy:(Math.random()-0.5)*0.45,
   r:Math.random()*1.8+1
  }));
 }
 resizeP();
 window.addEventListener("resize",resizeP);
 const heroEl=document.getElementById("home");
 if(heroEl){
  heroEl.addEventListener("mousemove",e=>{
   const r=heroEl.getBoundingClientRect();
   mouse.x=e.clientX-r.left;mouse.y=e.clientY-r.top;
  },{passive:true});
  heroEl.addEventListener("mouseleave",()=>{mouse.x=-999;mouse.y=-999;});
 }
 function drawParticles(){
  ctx.clearRect(0,0,w,h);
  const accent=getComputedStyle(document.body).getPropertyValue("--blue").trim()||"#ff7a1a";
  for(let i=0;i<pts.length;i++){
   const p=pts[i];
   p.x+=p.vx;p.y+=p.vy;
   if(p.x<0||p.x>w)p.vx*=-1;
   if(p.y<0||p.y>h)p.vy*=-1;
   ctx.beginPath();
   ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
   ctx.fillStyle=accent;
   ctx.fill();
   for(let j=i+1;j<pts.length;j++){
    const q=pts[j];
    const d=Math.hypot(p.x-q.x,p.y-q.y);
    if(d<125){
     ctx.beginPath();
     ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);
     ctx.strokeStyle=`rgba(255,160,90,${(1-d/125)*0.22})`;
     ctx.lineWidth=1;
     ctx.stroke();
    }
   }
   const md=Math.hypot(p.x-mouse.x,p.y-mouse.y);
   if(md<140){
    ctx.beginPath();
    ctx.moveTo(p.x,p.y);ctx.lineTo(mouse.x,mouse.y);
    ctx.strokeStyle=`rgba(255,122,26,${(1-md/140)*0.45})`;
    ctx.lineWidth=1.2;
    ctx.stroke();
   }
  }
  requestAnimationFrame(drawParticles);
 }
 drawParticles();
}

// 3. Celebratory Confetti Burst on Form Submit
function launchConfetti(){
 const c=document.getElementById("confettiCanvas");
 if(!c)return;
 const ctx=c.getContext("2d");
 c.width=window.innerWidth;c.height=window.innerHeight;
 const colors=["#ff7a1a","#ffc078","#06b6d4","#8b5cf6","#10b981","#fff"];
 const pieces=Array.from({length:70},()=>({
  x:c.width/2,y:c.height*0.65,
  vx:(Math.random()-0.5)*14,vy:-(Math.random()*12+6),
  size:Math.random()*7+4,color:colors[Math.floor(Math.random()*colors.length)],
  rot:Math.random()*360,life:1
 }));
 function step(){
  ctx.clearRect(0,0,c.width,c.height);
  let alive=false;
  pieces.forEach(p=>{
   p.x+=p.vx;p.y+=p.vy;p.vy+=0.32;p.rot+=6;p.life-=0.015;
   if(p.life>0){
    alive=true;
    ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.rot*Math.PI/180);
    ctx.globalAlpha=p.life;ctx.fillStyle=p.color;
    ctx.fillRect(-p.size/2,-p.size/2,p.size,p.size);
    ctx.restore();
   }
  });
  if(alive)requestAnimationFrame(step);
  else ctx.clearRect(0,0,c.width,c.height);
 }
 step();
}
contactForm.addEventListener("submit",()=>{launchConfetti();playSoftTick(740,0.09);});

// 4. Live Egypt Local Clock in Footer
const liveClockTime=document.getElementById("liveClockTime");
function updateEgyptClock(){
 if(!liveClockTime)return;
 try{
  const now=new Date();
  liveClockTime.textContent=now.toLocaleTimeString("en-GB",{timeZone:"Africa/Cairo",hour12:false});
 }catch{
  liveClockTime.textContent=new Date().toLocaleTimeString("en-GB",{hour12:false});
 }
}
updateEgyptClock();
setInterval(updateEgyptClock,1000);


/* === v7 Pro Studio Craft Engine === */
// 1. Side Section Dots Sync
const secDotBtns=[...document.querySelectorAll(".sec-dot-btn")];
secDotBtns.forEach(btn=>{
 btn.addEventListener("click",()=>{
  const el=document.querySelector(btn.dataset.target);
  if(el)el.scrollIntoView({behavior:"smooth"});
 });
});
if("IntersectionObserver" in window && secDotBtns.length){
 const dotObserver=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
   if(entry.isIntersecting){
    const sel="#"+entry.target.id;
    secDotBtns.forEach(b=>b.classList.toggle("active",b.dataset.target===sel));
   }
  });
 },{rootMargin:"-35% 0px -55% 0px"});
 secDotBtns.forEach(b=>{
  const t=document.querySelector(b.dataset.target);
  if(t)dotObserver.observe(t);
 });
}

// 2. Smart Scope Recommender Chips
const scopeChips=[...document.querySelectorAll(".scope-chip")];
const pricingCards=[...document.querySelectorAll(".price-card")];
scopeChips.forEach(chip=>{
 chip.addEventListener("click",()=>{
  scopeChips.forEach(c=>c.classList.remove("picked"));
  chip.classList.add("picked");
  const goal=chip.dataset.goal;
  pricingCards.forEach((card,idx)=>{
   const match=(goal==="landing"&&idx===0)||(goal==="business"&&idx===1)||(goal==="online-store"&&idx===2);
   card.style.outline=match?"2px solid var(--blue)":"";
   card.style.transform=match?"translateY(-6px)":"";
  });
  if(clientTypeSelect){
   clientTypeSelect.value=goal;
   clientTypeSelect.dispatchEvent(new Event("change",{bubbles:true}));
  }
  updateBriefPreview();
  showToast(currentLanguage==="ar"?"تم تحديد الباقة المناسبة وتحديث النموذج":"Matching package highlighted & form updated");
 });
});

// 3. Live Brief Preview & Clear Draft
const briefPreviewLines=document.getElementById("briefPreviewLines");
const resetDraftBtn=document.getElementById("resetDraftBtn");
function updateBriefPreview(){
 if(!briefPreviewLines)return;
 const n=document.getElementById("clientName")?.value.trim()||"—";
 const t=clientTypeSelect?.selectedOptions[0]?.textContent.trim()||"—";
 const c=document.getElementById("clientCountry")?.value.trim()||"—";
 const p=getSelectedPages();
 const estP=estPriceTextEl?.textContent||"—";
 if(currentLanguage==="ar"){
  briefPreviewLines.innerHTML=`<b>العميل:</b> ${n} | <b>النوع:</b> ${t} | <b>الدولة:</b> ${c}<br><b>الصفحات:</b> ${p.length?p.join("، "):"لم تُحدد"} | <b>التقدير:</b> ${estP}`;
 }else{
  briefPreviewLines.innerHTML=`<b>Client:</b> ${n} | <b>Type:</b> ${t} | <b>Country:</b> ${c}<br><b>Pages:</b> ${p.length?p.join(", "):"None selected"} | <b>Est.:</b> ${estP}`;
 }
}
["clientName","clientEmail","clientCountry","clientMessage"].forEach(id=>{
 document.getElementById(id)?.addEventListener("input",updateBriefPreview);
});
clientTypeSelect?.addEventListener("change",updateBriefPreview);
document.querySelectorAll('input[name="pages"],input[name="addons"]').forEach(el=>el.addEventListener("change",updateBriefPreview));
updateBriefPreview();

if(resetDraftBtn){
 resetDraftBtn.addEventListener("click",()=>{
  try{localStorage.removeItem("abdo_web_studio_draft");}catch{}
  contactForm.reset();
  scopeChips.forEach(c=>c.classList.remove("picked"));
  pricingCards.forEach(card=>{card.style.outline="";card.style.transform="";});
  updateFormEstimate();
  updatePriceEstimate();
  updateBriefPreview();
  if(draftNoteEl)draftNoteEl.textContent="";
  showToast(currentLanguage==="ar"?"تم مسح المسودة":"Draft cleared");
 });
}


/* === v8 Quick Presets & Keyboard Shortcuts Modal === */
const presetConfigs={
 clinic:{type:"business",pages:["الرئيسية","من نحن","الخدمات","تواصل معنا"],msgAr:"موقع تعريفي لعيادة/مركز طبي لعرض الخدمات ومواعيد العمل وسهولة التواصل.",msgEn:"Clinic/medical center website showcasing services, hours and easy contact."},
 cafe:{type:"restaurant",pages:["الرئيسية","المنتجات","معرض الصور","تواصل معنا"],msgAr:"موقع لكافيه أو مطعم لعرض المنيو بالصور والأسعار واستقبال الطلبات.",msgEn:"Cafe/restaurant website featuring menu with photos, prices and orders."},
 clothing:{type:"online-store",pages:["الرئيسية","المنتجات","من نحن","تواصل معنا"],msgAr:"متجر إلكتروني لبراند ملابس لعرض التشكيلات والمقاسات مع سلة طلبات.",msgEn:"Online clothing store showcasing collections, sizes and a shopping cart."},
 portfolio:{type:"personal",pages:["الرئيسية","من نحن","معرض الصور","تواصل معنا"],msgAr:"موقع شخصي لعرض الأعمال والمهارات وربط حسابات التواصل.",msgEn:"Personal portfolio showcasing work, skills and social links."}
};
document.querySelectorAll(".preset-pill").forEach(pill=>{
 pill.addEventListener("click",()=>{
  const cfg=presetConfigs[pill.dataset.preset];
  if(!cfg)return;
  if(clientTypeSelect){
   clientTypeSelect.value=cfg.type;
   clientTypeSelect.dispatchEvent(new Event("change",{bubbles:true}));
  }
  document.querySelectorAll('input[name="pages"]').forEach(chk=>{
   chk.checked=cfg.pages.includes(chk.value);
  });
  const msgEl=document.getElementById("clientMessage");
  if(msgEl)msgEl.value=currentLanguage==="ar"?cfg.msgAr:cfg.msgEn;
  updateFormEstimate();
  updatePriceEstimate();
  updateBriefPreview();
  saveFormDraft();
  showToast(currentLanguage==="ar"?"تم تعبئة النموذج حسب الفكرة المختارة":"Form pre-filled with selected idea");
 });
});

const shortcutsModal=document.getElementById("shortcutsModal");
const shortcutsCloseBtn=document.getElementById("shortcutsCloseBtn");
if(shortcutsCloseBtn&&shortcutsModal){
 shortcutsCloseBtn.addEventListener("click",()=>shortcutsModal.classList.remove("open"));
 shortcutsModal.addEventListener("click",e=>{if(e.target===shortcutsModal)shortcutsModal.classList.remove("open");});
}
document.addEventListener("keydown",e=>{
 const tag=document.activeElement?.tagName;
 if(e.key==="?" && tag!=="INPUT" && tag!=="TEXTAREA" && shortcutsModal){
  e.preventDefault();
  shortcutsModal.classList.toggle("open");
 }else if(e.key==="Escape" && shortcutsModal?.classList.contains("open")){
  shortcutsModal.classList.remove("open");
 }
});


/* === v9 ROI Impact Calculator, Project Favorites & Session Timer === */
const roiSlider=document.getElementById("roiSlider");
const roiVisitorsVal=document.getElementById("roiVisitorsVal");
const roiLeadsOut=document.getElementById("roiLeadsOut");
const roiClarityOut=document.getElementById("roiClarityOut");

function updateRoiCalc(){
 if(!roiSlider)return;
 const v=parseInt(roiSlider.value||"30",10);
 const leads=Math.round(v*30*0.06);
 if(roiVisitorsVal){
  roiVisitorsVal.textContent=currentLanguage==="ar"?`${v} زائر/يوم`:`${v} visits/day`;
 }
 if(roiLeadsOut){
  roiLeadsOut.textContent=currentLanguage==="ar"?`~ ${leads} تواصل/شهر`:`~ ${leads} leads/mo`;
 }
 if(roiClarityOut){
  if(v>=150)roiClarityOut.textContent=currentLanguage==="ar"?"توسّع ونمو سريع 🚀":"High scale growth 🚀";
  else if(v>=60)roiClarityOut.textContent=currentLanguage==="ar"?"حضور قوي ومستقر 🔥":"Strong steady reach 🔥";
  else roiClarityOut.textContent=currentLanguage==="ar"?"بداية واضحة وفعّالة ⚡":"Clear & effective start ⚡";
 }
}
roiSlider?.addEventListener("input",updateRoiCalc);
updateRoiCalc();

// Favorite bookmark buttons on project cards (persisted)
const favBtns=[...document.querySelectorAll(".fav-btn")];
let savedFavs=[];
try{savedFavs=JSON.parse(localStorage.getItem("abdo_fav_projects")||"[]");}catch{}

function syncFavButtons(){
 favBtns.forEach((btn,idx)=>{
  const active=savedFavs.includes(idx);
  btn.classList.toggle("saved",active);
  btn.textContent=active?"♥":"♡";
 });
}
syncFavButtons();

favBtns.forEach((btn,idx)=>{
 btn.addEventListener("click",e=>{
  e.stopPropagation();
  if(savedFavs.includes(idx))savedFavs=savedFavs.filter(x=>x!==idx);
  else savedFavs.push(idx);
  try{localStorage.setItem("abdo_fav_projects",JSON.stringify(savedFavs));}catch{}
  syncFavButtons();
  const isNowSaved=savedFavs.includes(idx);
  showToast(isNowSaved?(currentLanguage==="ar"?"تم حفظ المشروع في المفضلة ♥":"Saved to favorites ♥"):(currentLanguage==="ar"?"تمت الإزالة من المفضلة":"Removed from favorites"));
 });
});

// Live session timer in footer
const sessionTimeVal=document.getElementById("sessionTimeVal");
const sessionStart=Date.now();
setInterval(()=>{
 if(!sessionTimeVal)return;
 const sec=Math.floor((Date.now()-sessionStart)/1000);
 const mm=String(Math.floor(sec/60)).padStart(2,"0");
 const ss=String(sec%60).padStart(2,"0");
 sessionTimeVal.textContent=`${mm}:${ss}`;
},1000);


/* === v10 Focus Mode Toggle, Print Brief & Favorites Filter Sync === */
const focusModeBtn=document.getElementById("focusModeBtn");
if(focusModeBtn){
 try{
  if(localStorage.getItem("abdo_focus_mode")==="1"){
   document.body.classList.add("focus-mode");
   focusModeBtn.classList.add("active");
  }
 }catch{}
 focusModeBtn.addEventListener("click",()=>{
  const on=document.body.classList.toggle("focus-mode");
  focusModeBtn.classList.toggle("active",on);
  try{localStorage.setItem("abdo_focus_mode",on?"1":"0");}catch{}
  showToast(on?(currentLanguage==="ar"?"تم تفعيل وضع التركيز والأداء السريع ⚡":"Focus & fast mode enabled ⚡"):(currentLanguage==="ar"?"تمت إعادة تشغيل المؤثرات البصرية":"Visual effects restored"));
 });
}

const printBriefBtn=document.getElementById("printBriefBtn");
if(printBriefBtn){
 printBriefBtn.addEventListener("click",()=>{
  updateBriefPreview();
  window.print();
 });
}

// Re-filter when a favorite is removed while viewing Favorites tab
favBtns.forEach(btn=>{
 btn.addEventListener("click",()=>{
  if(currentFilter==="favorites")filterProjects();
 });
});


/* === v11 Project Readiness Checklist & Auto-Sync === */
const readinessChks=[...document.querySelectorAll(".readiness-chk")];
const readinessCountEl=document.getElementById("readinessCount");

function syncReadinessToDetails(){
 const checkedItems=readinessChks.filter(c=>c.checked);
 if(readinessCountEl)readinessCountEl.textContent=`${checkedItems.length} / ${readinessChks.length}`;
 const msgEl=document.getElementById("clientMessage");
 if(!msgEl)return;
 const pickedLabels=checkedItems.map(c=>c.dataset[currentLanguage]||c.nextElementSibling?.textContent.trim()).filter(Boolean);
 const prefix=currentLanguage==="ar"?"نقاط جاهزية مختارة: ":"Readiness notes: ";
 const cleanLines=msgEl.value.split("\n").filter(line=>!line.startsWith("نقاط جاهزية مختارة:")&&!line.startsWith("Readiness notes:"));
 if(pickedLabels.length){
  cleanLines.push(prefix+pickedLabels.join("، "));
 }
 msgEl.value=cleanLines.join("\n").trim();
 saveFormDraft();
 updateBriefPreview();
}

readinessChks.forEach(chk=>{
 chk.addEventListener("change",syncReadinessToDetails);
});


/* === v12 Cost Breakdown Tags & Keyboard 'h' Help Shortcut === */
const costBreakdownBar=document.getElementById("costBreakdownBar");
function updateCostBreakdown(){
 if(!costBreakdownBar)return;
 const typeVal=clientTypeSelect.value;
 if(!typeVal||!basePrices[typeVal]){
  costBreakdownBar.classList.remove("has-items");
  costBreakdownBar.innerHTML="";
  return;
 }
 const tags=[];
 const baseP=basePrices[typeVal];
 tags.push(`<span class="cb-tag">${currentLanguage==="ar"?"الأساس":"Base"}: <b>${baseP.toLocaleString()}</b></span>`);
 const extraPages=Math.max(0,getSelectedPages().length-3);
 if(extraPages>0){
  tags.push(`<span class="cb-tag">${currentLanguage==="ar"?"صفحات إضافية":"Extra pages"} (${extraPages}): <b>+${(extraPages*350).toLocaleString()}</b></span>`);
 }
 document.querySelectorAll('input[name="addons"]:checked').forEach(a=>{
  const lbl=a.nextElementSibling?.textContent.trim()||a.value;
  tags.push(`<span class="cb-tag"><b>${lbl}</b></span>`);
 });
 const doneChk=readinessChks.filter(c=>c.checked).length;
 if(doneChk>0){
  tags.push(`<span class="cb-tag">${currentLanguage==="ar"?"جاهزية":"Readiness"}: <b>${doneChk}/${readinessChks.length}</b></span>`);
 }
 costBreakdownBar.innerHTML=tags.join("");
 costBreakdownBar.classList.toggle("has-items",tags.length>0);
}

clientTypeSelect?.addEventListener("change",updateCostBreakdown);
document.querySelectorAll('input[name="pages"],input[name="addons"],.readiness-chk').forEach(el=>{
 el.addEventListener("change",updateCostBreakdown);
});
updateCostBreakdown();

document.addEventListener("keydown",e=>{
 const tag=document.activeElement?.tagName;
 if(e.key.toLowerCase()==="h" && !e.ctrlKey && !e.metaKey && !e.altKey && tag!=="INPUT" && tag!=="TEXTAREA" && shortcutsModal){
  e.preventDefault();
  shortcutsModal.classList.toggle("open");
 }
});


/* === v13 Filter Counters & Live WhatsApp Summary Link === */
function updateFilterCounts(){
 const cards=[...document.querySelectorAll(".project")];
 document.querySelectorAll(".filter").forEach(btn=>{
  const f=btn.dataset.filter;
  let n=0;
  if(f==="all")n=cards.length;
  else if(f==="favorites")n=Array.isArray(savedFavs)?savedFavs.length:0;
  else n=cards.filter(c=>c.dataset.category===f).length;
  let badge=btn.querySelector(".filter-count");
  if(!badge){
   badge=document.createElement("span");
   badge.className="filter-count";
   btn.appendChild(badge);
  }
  badge.textContent=String(n);
 });
}
updateFilterCounts();
favBtns.forEach(btn=>btn.addEventListener("click",updateFilterCounts));

const waDirectLink=document.getElementById("waDirectLink");
function syncDirectWaUrl(){
 if(!waDirectLink)return;
 const msg=buildProjectRequestMessage();
 waDirectLink.href=`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
}
["clientName","clientEmail","clientCountry","clientMessage"].forEach(id=>{
 document.getElementById(id)?.addEventListener("input",syncDirectWaUrl);
});
clientTypeSelect?.addEventListener("change",syncDirectWaUrl);
document.querySelectorAll('input[name="pages"],input[name="addons"],.readiness-chk').forEach(el=>{
 el.addEventListener("change",syncDirectWaUrl);
});
syncDirectWaUrl();


/* === v14 Download Brief (.txt) & Quick Project Link Copy === */
const dlBriefBtn=document.getElementById("dlBriefBtn");
if(dlBriefBtn){
 dlBriefBtn.addEventListener("click",()=>{
  const content=buildProjectRequestMessage();
  const blob=new Blob([content],{type:"text/plain;charset=utf-8"});
  const url=URL.createObjectURL(blob);
  const a=document.createElement("a");
  a.href=url;
  a.download="abdo-web-studio-brief.txt";
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
  showToast(currentLanguage==="ar"?"تم تحميل ملف الملخص TXT":"Brief TXT downloaded");
 });
}

document.querySelectorAll(".project-info").forEach(info=>{
 const catSpan=info.querySelector(".project-category");
 const linkEl=info.querySelector(".project-actions a[href]");
 if(!catSpan||!linkEl)return;
 const row=document.createElement("div");
 row.className="project-meta-row";
 catSpan.parentNode.insertBefore(row,catSpan);
 row.appendChild(catSpan);
 const shareBtn=document.createElement("button");
 shareBtn.type="button";
 shareBtn.className="copy-card-link";
 shareBtn.textContent="🔗 نسخ الرابط";
 shareBtn.addEventListener("click",async(e)=>{
  e.stopPropagation();
  const rawHref=linkEl.getAttribute("href")||"";
  const fullUrl=rawHref.startsWith("http")?rawHref:new URL(rawHref,"https://20069213.github.io/abdo-web-studio/").href;
  try{
   await navigator.clipboard.writeText(fullUrl);
   showToast(currentLanguage==="ar"?"تم نسخ رابط المشروع":"Project link copied");
  }catch{
   showToast(fullUrl);
  }
 });
 row.appendChild(shareBtn);
});

/* تشغيل اللغة العربية عند فتح الموقع */
setLanguage("ar");

/* === v15 Quick Scope Wizard & Package Comparison === */
const wizardConfigs={
 starter:{type:"landing",pages:["الرئيسية","تواصل معنا"],msgAr:"محتاج صفحة هبوط سريعة وواضحة لعرض الخدمة وربط زر التواصل.",msgEn:"Need a fast, clear landing page to present the service and contact CTA."},
 growth:{type:"business",pages:["الرئيسية","من نحن","الخدمات","تواصل معنا"],msgAr:"محتاج موقع تعريفي للشركة أو النشاط يعرض الخدمات ويوضح الثقة للعملاء.",msgEn:"Need a business website presenting services clearly and building client trust."},
 commerce:{type:"online-store",pages:["الرئيسية","المنتجات","معرض الصور","تواصل معنا"],msgAr:"محتاج عرض منتجات أو منيو بتصنيفات واضحة وبحث وسلة طلبات سهلة.",msgEn:"Need a product/menu catalog with clear categories, search and an easy order cart."}
};
const wizBtns=[...document.querySelectorAll(".wizard-step-btn")];
wizBtns.forEach(btn=>{
 btn.addEventListener("click",()=>{
  const cfg=wizardConfigs[btn.dataset.wiz];
  if(!cfg)return;
  wizBtns.forEach(b=>b.classList.remove("active"));
  btn.classList.add("active");
  if(clientTypeSelect){
   clientTypeSelect.value=cfg.type;
   clientTypeSelect.dispatchEvent(new Event("change",{bubbles:true}));
  }
  document.querySelectorAll('input[name="pages"]').forEach(chk=>{
   chk.checked=cfg.pages.includes(chk.value);
  });
  const msgEl=document.getElementById("clientMessage");
  if(msgEl)msgEl.value=currentLanguage==="ar"?cfg.msgAr:cfg.msgEn;
  updateFormEstimate();
  updatePriceEstimate();
  updateCostBreakdown();
  updateBriefPreview();
  saveFormDraft();
  syncDirectWaUrl();
  showToast(currentLanguage==="ar"?"تم ضبط النطاق المقترح في النموذج":"Recommended scope applied to form");
 });
});

/* === v16 Currency Switcher & Readiness Reset === */
let currentCurrency="EGP";
const currRates={
 EGP:{rate:1,arLabel:"ج.م (مبدئي)",enLabel:"EGP (est.)",sym:"ج.م"},
 SAR:{rate:0.075,arLabel:"ر.س (تقديري)",enLabel:"SAR (est.)",sym:"ر.س"},
 USD:{rate:0.02,arLabel:"$ (تقديري)",enLabel:"USD (est.)",sym:"$"}
};
const pkgBaseEgp=[1500,3500,6000];
const currBtns=[...document.querySelectorAll(".curr-btn")];

function applyCurrencyDisplay(){
 const cfg=currRates[currentCurrency]||currRates.EGP;
 document.querySelectorAll(".price-card").forEach((card,idx)=>{
  const valEl=card.querySelector(".price-val");
  if(!valEl)return;
  const rawNum=Math.round((pkgBaseEgp[idx]||1500)*cfg.rate);
  const suffix=currentLanguage==="ar"?cfg.arLabel:cfg.enLabel;
  valEl.innerHTML=`${rawNum.toLocaleString()} <small>${suffix}</small>`;
 });
 if(estPriceTextEl){
  const typeVal=clientTypeSelect.value;
  if(typeVal&&basePrices[typeVal]){
   let totalEgp=basePrices[typeVal];
   const extraPages=Math.max(0,getSelectedPages().length-3);
   totalEgp+=extraPages*350;
   document.querySelectorAll('input[name="addons"]:checked').forEach(a=>{
    totalEgp+=parseInt(a.dataset.price||"0",10);
   });
   const conv=Math.round(totalEgp*cfg.rate);
   estPriceTextEl.textContent=`~ ${conv.toLocaleString()} ${cfg.sym}`;
  }
 }
 updateBriefPreview();
}

currBtns.forEach(btn=>{
 btn.addEventListener("click",()=>{
  currentCurrency=btn.dataset.curr||"EGP";
  currBtns.forEach(b=>b.classList.toggle("active",b===btn));
  applyCurrencyDisplay();
  showToast(currentLanguage==="ar"?`تم تحويل العرض التقديري إلى ${currentCurrency}`:`Display switched to ${currentCurrency}`);
 });
});

const origUpdatePriceEstimate=updatePriceEstimate;
updatePriceEstimate=function(){
 origUpdatePriceEstimate();
 applyCurrencyDisplay();
};

const clearReadinessBtn=document.getElementById("clearReadinessBtn");
if(clearReadinessBtn){
 clearReadinessBtn.addEventListener("click",()=>{
  readinessChks.forEach(c=>{c.checked=false;});
  syncReadinessToDetails();
  updateCostBreakdown();
  showToast(currentLanguage==="ar"?"تم إلغاء تحديد نقاط الجاهزية":"Readiness checks cleared");
 });
}

/* === v17 Delivery Speed & Brief Completeness === */
let deliverySpeed="standard";
let speedMult=1;
let speedDaysDelta=0;
const speedBtns=[...document.querySelectorAll(".speed-btn")];
const completenessPctEl=document.getElementById("completenessPct");
const completenessFillEl=document.getElementById("completenessFill");

speedBtns.forEach(btn=>{
 btn.addEventListener("click",()=>{
  deliverySpeed=btn.dataset.speed||"standard";
  speedMult=parseFloat(btn.dataset.mult||"1");
  speedDaysDelta=parseInt(btn.dataset.daysDelta||"0",10);
  speedBtns.forEach(b=>b.classList.toggle("active",b===btn));
  if(estTimelineTextEl){
   const pagesCount=getSelectedPages().length;
   const baseDays=parseInt(clientTypeSelect.selectedOptions[0]?.dataset.days||"0",10);
   if(baseDays){
    const total=Math.max(2,baseDays+Math.max(0,pagesCount-2)+speedDaysDelta);
    estTimelineTextEl.textContent=currentLanguage==="ar"
     ?`حوالي ${total} - ${total+2} أيام عمل (${deliverySpeed==="express"?"مستعجل":"قياسي"})`
     :`Approx. ${total} - ${total+2} days (${deliverySpeed})`;
   }
  }
  applyCurrencyDisplay();
  showToast(currentLanguage==="ar"?`تم ضبط سرعة التنفيذ: ${btn.textContent.trim()}`:`Delivery speed: ${btn.textContent.trim()}`);
 });
});

const origApplyCurr=applyCurrencyDisplay;
applyCurrencyDisplay=function(){
 origApplyCurr();
 if(estPriceTextEl&&clientTypeSelect.value&&basePrices[clientTypeSelect.value]){
  const cfg=currRates[currentCurrency]||currRates.EGP;
  let totalEgp=basePrices[clientTypeSelect.value];
  const extraPages=Math.max(0,getSelectedPages().length-3);
  totalEgp+=extraPages*350;
  document.querySelectorAll('input[name="addons"]:checked').forEach(a=>{
   totalEgp+=parseInt(a.dataset.price||"0",10);
  });
  const scaled=Math.round(totalEgp*speedMult*cfg.rate);
  estPriceTextEl.textContent=`~ ${scaled.toLocaleString()} ${cfg.sym}`;
 }
};

function updateCompleteness(){
 if(!completenessPctEl||!completenessFillEl)return;
 let score=0;
 if(document.getElementById("clientName")?.value.trim())score+=25;
 if(document.getElementById("clientEmail")?.value.trim())score+=25;
 if(clientTypeSelect?.value)score+=25;
 if(document.getElementById("clientCountry")?.value.trim())score+=15;
 if(getSelectedPages().length>0)score+=10;
 completenessPctEl.textContent=`${score}%`;
 completenessFillEl.style.width=`${score}%`;
}
["clientName","clientEmail","clientCountry","clientMessage"].forEach(id=>{
 document.getElementById(id)?.addEventListener("input",updateCompleteness);
});
clientTypeSelect?.addEventListener("change",updateCompleteness);
document.querySelectorAll('input[name="pages"]').forEach(chk=>chk.addEventListener("change",updateCompleteness));
updateCompleteness();
