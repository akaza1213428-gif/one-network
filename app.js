const translations={
en:{projects:"Projects",about:"About",whoami:"WHOAMI",eyebrow:"AN INDEPENDENT DIGITAL NETWORK",subtitle:"One network. Many ideas. Infinite possibilities.",discover:"DISCOVER OUR PROJECTS",collection:"THE COLLECTION",projectsTitle:"Our Projects",firstProject:"FIRST PROJECT",unknownDesc:"The Human Archive — a space for stories and the things left unsaid.",newsProject:"NEWS PLATFORM",nowDesc:"A modern newsroom bringing the latest stories into focus.",visit:"VISIT PROJECT ↗",comingTitle:"More projects are coming.",comingDesc:"New ideas. New experiences. One network.",soon:"COMING SOON",aboutLabel:"WHY ONE?",aboutTitle:"Different visions.<br>One destination.",aboutText:"ONE NETWORK brings independent digital projects together under one identity, while every project keeps its own character and purpose.",footer:"BUILT TO CONNECT IDEAS."},
ar:{projects:"المشاريع",about:"عن الشبكة",whoami:"من نحن",eyebrow:"شبكة رقمية مستقلة",subtitle:"شبكة واحدة. أفكار كثيرة. إمكانيات بلا حدود.",discover:"اكتشف مشاريعنا",collection:"المجموعة",projectsTitle:"مشاريعنا",firstProject:"المشروع الأول",unknownDesc:"الأرشيف الإنساني — مساحة للقصص والأشياء التي لم تُقَل.",newsProject:"منصة أخبار",nowDesc:"غرفة أخبار عصرية تضع أحدث الأحداث في الصورة.",visit:"زيارة المشروع ↗",comingTitle:"المزيد من المشاريع قريبًا.",comingDesc:"أفكار جديدة. تجارب جديدة. شبكة واحدة.",soon:"قريبًا",aboutLabel:"لماذا ONE؟",aboutTitle:"رؤى مختلفة.<br>وجهة واحدة.",aboutText:"تجمع ONE NETWORK المشاريع الرقمية المستقلة تحت هوية واحدة، مع احتفاظ كل مشروع بطابعه وهدفه الخاص.",footer:"صُنعت لربط الأفكار."},
ru:{projects:"Проекты",about:"О сети",whoami:"КТО МЫ",eyebrow:"НЕЗАВИСИМАЯ ЦИФРОВАЯ СЕТЬ",subtitle:"Одна сеть. Много идей. Безграничные возможности.",discover:"ОТКРЫТЬ НАШИ ПРОЕКТЫ",collection:"КОЛЛЕКЦИЯ",projectsTitle:"Наши проекты",firstProject:"ПЕРВЫЙ ПРОЕКТ",unknownDesc:"Человеческий архив — пространство для историй и невысказанного.",newsProject:"НОВОСТНАЯ ПЛАТФОРМА",nowDesc:"Современная редакция с главными новостями.",visit:"ОТКРЫТЬ ПРОЕКТ ↗",comingTitle:"Скоро появятся новые проекты.",comingDesc:"Новые идеи. Новый опыт. Одна сеть.",soon:"СКОРО",aboutLabel:"ПОЧЕМУ ONE?",aboutTitle:"Разные взгляды.<br>Одна цель.",aboutText:"ONE NETWORK объединяет независимые цифровые проекты под одним именем, сохраняя индивидуальность и назначение каждого проекта.",footer:"СОЗДАНА, ЧТОБЫ ОБЪЕДИНЯТЬ ИДЕИ."}
};
const selector=document.getElementById("language");
function setLanguage(lang){
 const t=translations[lang]||translations.en;
 document.documentElement.lang=lang;
 document.documentElement.dir=lang==="ar"?"rtl":"ltr";
 document.querySelectorAll("[data-i]").forEach(el=>{const key=el.dataset.i;if(t[key])el.innerHTML=t[key]});
 selector.value=lang;
}
selector.addEventListener("change",e=>setLanguage(e.target.value));
setLanguage("en");
