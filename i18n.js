
/* ===== اسمع قرآن + بودكاست مشهورين ===== */
(function(){
  const KEY='eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InV6enhnb3Rmdm5od2x0ZGd1dHpyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTg0Nzg5NzYsImV4cCI6MjExNDA1NDk3Nn0.mqWkENc1GV1xVq7MjBrH_yhQ-lUkL4U1JlKsRP0VfLo';
  const FN='https://uzzxgotfvnhwltdgutzr.supabase.co/functions/v1/podcast';
  const SURAHS=["الفاتحة", "البقرة", "آل عمران", "النساء", "المائدة", "الأنعام", "الأعراف", "الأنفال", "التوبة", "يونس", "هود", "يوسف", "الرعد", "إبراهيم", "الحجر", "النحل", "الإسراء", "الكهف", "مريم", "طه", "الأنبياء", "الحج", "المؤمنون", "النور", "الفرقان", "الشعراء", "النمل", "القصص", "العنكبوت", "الروم", "لقمان", "السجدة", "الأحزاب", "سبأ", "فاطر", "يس", "الصافات", "ص", "الزمر", "غافر", "فصلت", "الشورى", "الزخرف", "الدّخان", "الجاثية", "الأحقاف", "محمد", "الفتح", "الحجرات", "ق", "الذاريات", "الطور", "النجم", "القمر", "الرحمن", "الواقعة", "الحديد", "المجادلة", "الحشر", "الممتحنة", "الصف", "الجمعة", "المنافقون", "التغابن", "الطلاق", "التحريم", "الملك", "القلم", "الحاقة", "المعارج", "نوح", "الجن", "المزمل", "المدثر", "القيامة", "الإنسان", "المرسلات", "النبأ", "النازعات", "عبس", "التكوير", "الإنفطار", "المطففين", "الإنشقاق", "البروج", "الطارق", "الأعلى", "الغاشية", "الفجر", "البلد", "الشمس", "الليل", "الضحى", "الشرح", "التين", "العلق", "القدر", "البينة", "الزلزلة", "العاديات", "القارعة", "التكاثر", "العصر", "الهمزة", "الفيل", "قريش", "الماعون", "الكوثر", "الكافرون", "النصر", "المسد", "الإخلاص", "الفلق", "الناس"];
  const RECITERS=[{"n": "مشاري العفاسي", "s": "https://cdn.mp3quran.net/audio/mishary-alafasy/r1/"}, {"n": "ماهر المعيقلي", "s": "https://cdn.mp3quran.net/audio/maher-muaiqly/r3/"}, {"n": "عبدالرحمن السديس", "s": "https://cdn.mp3quran.net/audio/abdulrahman-sudais/r1/"}, {"n": "سعد الغامدي", "s": "https://cdn.mp3quran.net/audio/saad-ghamdi/r1/"}, {"n": "ياسر الدوسري", "s": "https://cdn.mp3quran.net/audio/yasser-dosari/r1/"}, {"n": "أحمد بن علي العجمي", "s": "https://cdn.mp3quran.net/audio/ahmad-ajmi/r1/"}, {"n": "سعود الشريم", "s": "https://cdn.mp3quran.net/audio/saud-shuraim/r1/"}, {"n": "محمد صديق المنشاوي", "s": "https://cdn.mp3quran.net/audio/muhammad-minshawi/r4/"}, {"n": "محمود خليل الحصري", "s": "https://cdn.mp3quran.net/audio/mahmoud-husary/r6/"}, {"n": "إبراهيم الدوسري", "s": "https://cdn.mp3quran.net/audio/ibrahim-dosari/r2/"}];
  const LS_REC='elaf_q_rec', LS_LAST='elaf_q_last';
  let rec=null, idx=0, audio=null, repeatOne=false, qtab='surah', mode='quran';
  let podShows=null, podShow=null, podEps=[], podIdx=0, podLoading=false;
  const TAW=[
    {id:'ibtihalet-tessgilette-zemene', k:'طه الفشني', n:'الشيخ طه الفشني', sub:'ابتهالات · CC0'},
    {id:'MedElFeyoumi-tessgilette-zemene', k:'محمد الفيومي', n:'الشيخ محمد الفيومي', sub:'ابتهالات وتسابيح · CC0'},
    {id:'20240220_20240220_0219', k:'تواشيح وابتهالات', n:'تواشيح وابتهالات مختارة', sub:'النقشبندي وطوبار وغيرهم · ملكية عامة'}
  ];
  let tawCol=null, tawItems=[], tawIdx=0, tawLoading=false;
  const TAW_TRACKS=[{"c": "طه الفشني", "n": "ابتهالات طه فشني 1", "u": "https://archive.org/download/ibtihalet-tessgilette-zemene/%D8%A7%D8%A8%D8%AA%D9%87%D8%A7%D9%84%D8%A7%D8%AA%20%D8%B7%D9%87%20%D9%81%D8%B4%D9%86%D9%8A%201.mp3", "d": 4075}, {"c": "محمد الفيومي", "n": "أمدح المكمل.بدون موسيقى", "u": "https://archive.org/download/MedElFeyoumi-tessgilette-zemene/%D8%A3%D9%85%D8%AF%D8%AD%20%D8%A7%D9%84%D9%85%D9%83%D9%85%D9%84.%D8%A8%D8%AF%D9%88%D9%86%20%D9%85%D9%88%D8%B3%D9%8A%D9%82%D9%89.mp3", "d": 304}, {"c": "محمد الفيومي", "n": "امدح المكمل  15", "u": "https://archive.org/download/MedElFeyoumi-tessgilette-zemene/%D8%A7%D9%85%D8%AF%D8%AD%20%D8%A7%D9%84%D9%85%D9%83%D9%85%D9%84%20%2015.mp3", "d": 306}, {"c": "محمد الفيومي", "n": "امدح المكمل أحمد الرسول س", "u": "https://archive.org/download/MedElFeyoumi-tessgilette-zemene/%D8%A7%D9%85%D8%AF%D8%AD%20%D8%A7%D9%84%D9%85%D9%83%D9%85%D9%84%20%D8%A3%D8%AD%D9%85%D8%AF%20%D8%A7%D9%84%D8%B1%D8%B3%D9%88%D9%84%20%D8%B3.mp3", "d": 451}, {"c": "محمد الفيومي", "n": "امدح نبينا  --  عباس البليدى", "u": "https://archive.org/download/MedElFeyoumi-tessgilette-zemene/%D8%A7%D9%85%D8%AF%D8%AD%20%D9%86%D8%A8%D9%8A%D9%86%D8%A7%20%20--%20%20%D8%B9%D8%A8%D8%A7%D8%B3%20%D8%A7%D9%84%D8%A8%D9%84%D9%8A%D8%AF%D9%89.mp3", "d": 138}, {"c": "محمد الفيومي", "n": "بمولد الهادى وطاب القرار س", "u": "https://archive.org/download/MedElFeyoumi-tessgilette-zemene/%D8%A8%D9%85%D9%88%D9%84%D8%AF%20%D8%A7%D9%84%D9%87%D8%A7%D8%AF%D9%89%20%D9%88%D8%B7%D8%A7%D8%A8%20%D8%A7%D9%84%D9%82%D8%B1%D8%A7%D8%B1%20%D8%B3.mp3", "d": 178}, {"c": "محمد الفيومي", "n": "تجلى مولد الهادي", "u": "https://archive.org/download/MedElFeyoumi-tessgilette-zemene/%D8%AA%D8%AC%D9%84%D9%89%20%D9%85%D9%88%D9%84%D8%AF%20%D8%A7%D9%84%D9%87%D8%A7%D8%AF%D9%8A.mp3", "d": 425}, {"c": "محمد الفيومي", "n": "قصة المولد", "u": "https://archive.org/download/MedElFeyoumi-tessgilette-zemene/%D9%82%D8%B5%D8%A9%20%D8%A7%D9%84%D9%85%D9%88%D9%84%D8%AF.mp3", "d": 1392}, {"c": "محمد الفيومي", "n": "مدح الرسول", "u": "https://archive.org/download/MedElFeyoumi-tessgilette-zemene/%D9%85%D8%AF%D8%AD%20%D8%A7%D9%84%D8%B1%D8%B3%D9%88%D9%84.mp3", "d": 173}, {"c": "محمد الفيومي", "n": "سهرة خاصة جزء 1", "u": "https://archive.org/download/MedElFeyoumi-tessgilette-zemene/windows-1256%27%27%D8%B3%D9%87%D8%B1%D8%A9%20%D8%AE%D8%A7%D8%B5%D8%A9%20%D8%AC%D8%B2%D8%A1%201.mp3", "d": 1469}, {"c": "محمد الفيومي", "n": "أثرت المعنى", "u": "https://archive.org/download/MedElFeyoumi-tessgilette-zemene/%D8%A3%D8%AB%D8%B1%D8%AA%20%D8%A7%D9%84%D9%85%D8%B9%D9%86%D9%89.mp3", "d": 327}, {"c": "محمد الفيومي", "n": "أذان وتسابيح الفجر", "u": "https://archive.org/download/MedElFeyoumi-tessgilette-zemene/%D8%A3%D8%B0%D8%A7%D9%86%20%D9%88%D8%AA%D8%B3%D8%A7%D8%A8%D9%8A%D8%AD%20%D8%A7%D9%84%D9%81%D8%AC%D8%B1.mp3", "d": 1420}, {"c": "محمد الفيومي", "n": "أضاء لنا بالكتاب المبين", "u": "https://archive.org/download/MedElFeyoumi-tessgilette-zemene/%D8%A3%D8%B6%D8%A7%D8%A1%20%D9%84%D9%86%D8%A7%20%D8%A8%D8%A7%D9%84%D9%83%D8%AA%D8%A7%D8%A8%20%D8%A7%D9%84%D9%85%D8%A8%D9%8A%D9%86.mp3", "d": 148}, {"c": "محمد الفيومي", "n": "أنا من تسمع عنه", "u": "https://archive.org/download/MedElFeyoumi-tessgilette-zemene/%D8%A3%D9%86%D8%A7%20%D9%85%D9%86%20%D8%AA%D8%B3%D9%85%D8%B9%20%D8%B9%D9%86%D9%87.mp3", "d": 421}, {"c": "محمد الفيومي", "n": "إلهي بنور لاح", "u": "https://archive.org/download/MedElFeyoumi-tessgilette-zemene/%D8%A5%D9%84%D9%87%D9%8A%20%D8%A8%D9%86%D9%88%D8%B1%20%D9%84%D8%A7%D8%AD.mp3", "d": 398}, {"c": "محمد الفيومي", "n": "إلهي ياسميع ويابصير", "u": "https://archive.org/download/MedElFeyoumi-tessgilette-zemene/%D8%A5%D9%84%D9%87%D9%8A%20%D9%8A%D8%A7%D8%B3%D9%85%D9%8A%D8%B9%20%D9%88%D9%8A%D8%A7%D8%A8%D8%B5%D9%8A%D8%B1.mp3", "d": 341}, {"c": "تواشيح وابتهالات", "n": "ابتهالات فجر 3", "u": "https://archive.org/download/20240220_20240220_0219/002%20%202%20%D8%A7%D8%A8%D8%AA%D9%87%D8%A7%D9%84%D8%A7%D8%AA%20%D9%81%D8%AC%D8%B1%203.mp3", "d": 634}, {"c": "تواشيح وابتهالات", "n": "إبتهال و آذا", "u": "https://archive.org/download/20240220_20240220_0219/004%20%204%20-%20%D8%A5%D8%A8%D8%AA%D9%87%D8%A7%D9%84%20%D9%88%20%D8%A2%D8%B0%D8%A7.mp3", "d": 846}, {"c": "تواشيح وابتهالات", "n": "ابتهال نادر - في ب", "u": "https://archive.org/download/20240220_20240220_0219/007%20%202%20%D8%A7%D8%A8%D8%AA%D9%87%D8%A7%D9%84%20%D9%86%D8%A7%D8%AF%D8%B1%20-%20%D9%81%D9%8A%20%D8%A8.mp3", "d": 281}, {"c": "تواشيح وابتهالات", "n": "الابتهال النادر - خير البريه", "u": "https://archive.org/download/20240220_20240220_0219/008%20%203%20%D8%A7%D9%84%D8%A7%D8%A8%D8%AA%D9%87%D8%A7%D9%84%20%D8%A7%D9%84%D9%86%D8%A7%D8%AF%D8%B1%20-%20%D8%AE%D9%8A%D8%B1%20%D8%A7%D9%84%D8%A8%D8%B1%D9%8A%D9%87.mp3", "d": 756}, {"c": "تواشيح وابتهالات", "n": "إبتهال فجر ليلة 27 رمضان", "u": "https://archive.org/download/20240220_20240220_0219/013%20%204%20%D8%A5%D8%A8%D8%AA%D9%87%D8%A7%D9%84%20%D9%81%D8%AC%D8%B1%20%D9%84%D9%8A%D9%84%D8%A9%2027%20%D8%B1%D9%85%D8%B6%D8%A7%D9%86.mp3", "d": 986}, {"c": "تواشيح وابتهالات", "n": "ابتهال نادر", "u": "https://archive.org/download/20240220_20240220_0219/014%20%205%20%D8%A7%D8%A8%D8%AA%D9%87%D8%A7%D9%84%20%D9%86%D8%A7%D8%AF%D8%B1.mp3", "d": 297}, {"c": "تواشيح وابتهالات", "n": "ابتهالات رائعة لاتتكرر", "u": "https://archive.org/download/20240220_20240220_0219/015%20%206%20%D8%A7%D8%A8%D8%AA%D9%87%D8%A7%D9%84%D8%A7%D8%AA%20%D8%B1%D8%A7%D8%A6%D8%B9%D8%A9%20%D9%84%D8%A7%D8%AA%D8%AA%D9%83%D8%B1%D8%B1.mp3", "d": 940}, {"c": "تواشيح وابتهالات", "n": "ابتهال نادر وقديم", "u": "https://archive.org/download/20240220_20240220_0219/019%20%2010%20%D8%A7%D8%A8%D8%AA%D9%87%D8%A7%D9%84%20%D9%86%D8%A7%D8%AF%D8%B1%20%D9%88%D9%82%D8%AF%D9%8A%D9%85.mp3", "d": 591}, {"c": "تواشيح وابتهالات", "n": "إبتهال نادر", "u": "https://archive.org/download/20240220_20240220_0219/020%20%201%20%D8%A5%D8%A8%D8%AA%D9%87%D8%A7%D9%84%20%D9%86%D8%A7%D8%AF%D8%B1.mp3", "d": 1105}, {"c": "تواشيح وابتهالات", "n": "ابتهال مولاي خير خلق الله  ا", "u": "https://archive.org/download/20240220_20240220_0219/028%20%201%20%D8%A7%D8%A8%D8%AA%D9%87%D8%A7%D9%84%20%D9%85%D9%88%D9%84%D8%A7%D9%8A%20%D8%AE%D9%8A%D8%B1%20%D8%AE%D9%84%D9%82%20%D8%A7%D9%84%D9%84%D9%87%20%20%D8%A7.mp3", "d": 521}, {"c": "تواشيح وابتهالات", "n": "ابتهال نادر", "u": "https://archive.org/download/20240220_20240220_0219/029%20%202%20%D8%A7%D8%A8%D8%AA%D9%87%D8%A7%D9%84%20%D9%86%D8%A7%D8%AF%D8%B1.mp3", "d": 1422}, {"c": "تواشيح وابتهالات", "n": "ابتهال يارسول الله انت الحبيب", "u": "https://archive.org/download/20240220_20240220_0219/032%20%205%20%D8%A7%D8%A8%D8%AA%D9%87%D8%A7%D9%84%20%D9%8A%D8%A7%D8%B1%D8%B3%D9%88%D9%84%20%D8%A7%D9%84%D9%84%D9%87%20%D8%A7%D9%86%D8%AA%20%D8%A7%D9%84%D8%AD%D8%A8%D9%8A%D8%A8.mp3", "d": 572}, {"c": "تواشيح وابتهالات", "n": "إبتهالات وأذان فجر يوم _", "u": "https://archive.org/download/20240220_20240220_0219/033%20%206%20_%20%D8%A5%D8%A8%D8%AA%D9%87%D8%A7%D9%84%D8%A7%D8%AA%20%D9%88%D8%A3%D8%B0%D8%A7%D9%86%20%D9%81%D8%AC%D8%B1%20%D9%8A%D9%88%D9%85%20_.mp3", "d": 913}, {"c": "تواشيح وابتهالات", "n": "ابتهال فجر 5 رمضان", "u": "https://archive.org/download/20240220_20240220_0219/034%20%207%20%D8%A7%D8%A8%D8%AA%D9%87%D8%A7%D9%84%20%D9%81%D8%AC%D8%B1%205%20%D8%B1%D9%85%D8%B6%D8%A7%D9%86.mp3", "d": 705}, {"c": "تواشيح وابتهالات", "n": "إبتهال أبشرى أمة النبى بخير", "u": "https://archive.org/download/20240220_20240220_0219/036%20%202%20%D8%A5%D8%A8%D8%AA%D9%87%D8%A7%D9%84%20%D8%A3%D8%A8%D8%B4%D8%B1%D9%89%20%D8%A3%D9%85%D8%A9%20%D8%A7%D9%84%D9%86%D8%A8%D9%89%20%D8%A8%D8%AE%D9%8A%D8%B1.mp3", "d": 1260}, {"c": "تواشيح وابتهالات", "n": "ابتهالات ماسبيرو ׀ مولاي عفوا إن أسأت", "u": "https://archive.org/download/20240220_20240220_0219/037%20%203%20%D8%A7%D8%A8%D8%AA%D9%87%D8%A7%D9%84%D8%A7%D8%AA%20%D9%85%D8%A7%D8%B3%D8%A8%D9%8A%D8%B1%D9%88%20%D7%80%20%D9%85%D9%88%D9%84%D8%A7%D9%8A%20%D8%B9%D9%81%D9%88%D8%A7%20%D8%A5%D9%86%20%D8%A3%D8%B3%D8%A3%D8%AA.mp3", "d": 377}, {"c": "تواشيح وابتهالات", "n": "إبتهال الحب فى الله نورُ يشرح الصدر", "u": "https://archive.org/download/20240220_20240220_0219/039%20%205%20%D8%A5%D8%A8%D8%AA%D9%87%D8%A7%D9%84%20%D8%A7%D9%84%D8%AD%D8%A8%20%D9%81%D9%89%20%D8%A7%D9%84%D9%84%D9%87%20%D9%86%D9%88%D8%B1%D9%8F%20%D9%8A%D8%B4%D8%B1%D8%AD%20%D8%A7%D9%84%D8%B5%D8%AF%D8%B1.mp3", "d": 766}, {"c": "تواشيح وابتهالات", "n": "إبتهال تباركت ربنا سبحانك", "u": "https://archive.org/download/20240220_20240220_0219/040%20%206%20%D8%A5%D8%A8%D8%AA%D9%87%D8%A7%D9%84%20%D8%AA%D8%A8%D8%A7%D8%B1%D9%83%D8%AA%20%D8%B1%D8%A8%D9%86%D8%A7%20%D8%B3%D8%A8%D8%AD%D8%A7%D9%86%D9%83.mp3", "d": 756}];
  try{ rec=JSON.parse(localStorage.getItem(LS_REC)||'null'); }catch(e){}
  if(!rec||!rec.s) rec=RECITERS[0];
  try{ const l=parseInt(localStorage.getItem(LS_LAST)||'0',10); if(l>=0&&l<114) idx=l; }catch(e){}
  const $=(id)=>document.getElementById(id);
  const fmt=(s)=>{ if(!isFinite(s)||s<0) return '0:00'; s=Math.floor(s); const m=Math.floor(s/60), x=s%60; return m+':'+(x<10?'0':'')+x; };
  const esc=(t)=>String(t||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  const url=(i)=> rec.s + String(i+1).padStart(3,'0') + '.mp3';
  function ensureAudio(){
    if(audio) return audio;
    audio=new Audio(); audio.preload='metadata'; audio.setAttribute('playsinline',''); audio.style.display='none'; try{document.body.appendChild(audio);}catch(e){}
    audio.addEventListener('timeupdate',()=>{ const f=$('qFill'),c=$('qCur'); if(audio.duration){ if(f)f.style.width=(audio.currentTime/audio.duration*100)+'%'; if(c)c.textContent=fmt(audio.currentTime);} });
    audio.addEventListener('loadedmetadata',()=>{ const d=$('qDur'); if(d)d.textContent=fmt(audio.duration); });
    audio.addEventListener('play',()=>{ const b=$('qToggle'); if(b)b.textContent='⏸'; });
    audio.addEventListener('pause',()=>{ const b=$('qToggle'); if(b)b.textContent='▶'; });
    audio.addEventListener('ended',()=>{
      if(repeatOne){ audio.currentTime=0; audio.play(); return; }
      if(mode==='pod'){ if(podIdx<podEps.length-1) playEp(podIdx+1); else { const b=$('qToggle'); if(b)b.textContent='▶'; } return; }
      if(mode==='taw'){ if(tawIdx<tawItems.length-1) playTaw(tawIdx+1); else { const b=$('qToggle'); if(b)b.textContent='▶'; } return; }
      if(idx<113) play(idx+1); else { const b=$('qToggle'); if(b)b.textContent='▶'; }
    });
    audio.addEventListener('error',()=>{ if(window.toast) toast(tr('مش قادر أشغّل الحلقة دي، جرّب تاني.'),3000); });
    return audio;
  }
  function meta(title,sub){
    try{ if('mediaSession' in navigator){
      navigator.mediaSession.metadata=new MediaMetadata({title:title,artist:sub,album:'إيلاف شات'});
      navigator.mediaSession.setActionHandler('play',()=>audio&&audio.play());
      navigator.mediaSession.setActionHandler('pause',()=>audio&&audio.pause());
      navigator.mediaSession.setActionHandler('nexttrack',()=>nextTrack());
      navigator.mediaSession.setActionHandler('previoustrack',()=>prevTrack());
    } }catch(e){}
  }
  function paintPlayer(title,sub){
    const p=$('qPlayer'); if(p)p.classList.remove('hidden');
    if($('qTitle'))$('qTitle').textContent=title;
    if($('qRecName'))$('qRecName').textContent=sub;
    if($('qDur'))$('qDur').textContent='0:00';
    if($('qFill'))$('qFill').style.width='0%';
    if($('qCur'))$('qCur').textContent='0:00';
  }
  function playUrl(u,title,sub){ const a=ensureAudio(); a.src=u; a.play().catch(()=>{}); paintPlayer(title,sub); meta(title,sub); }
  function play(i){ mode='quran'; idx=Math.max(0,Math.min(113,i)); try{ localStorage.setItem(LS_LAST,String(idx)); }catch(e){} playUrl(url(idx),SURAHS[idx],rec.n); render(); }
  function playEp(i){ if(!podEps.length)return; mode='pod'; podIdx=Math.max(0,Math.min(podEps.length-1,i)); const e=podEps[podIdx]; playUrl(e.url,e.title,(podShow&&podShow.name)||'بودكاست'); render(); }
  function nextTrack(){ if(mode==='pod') playEp(podIdx+1); else if(mode==='taw') playTaw(tawIdx+1); else play(idx+1); }
  function prevTrack(){ if(mode==='pod') playEp(podIdx-1); else if(mode==='taw') playTaw(tawIdx-1); else play(idx-1); }
  function tawTitle(n){ return String(n||'').replace(/\.(mp3|ogg|m4a)$/i,'').replace(/^[0-9\s_.-]+/,'').replace(/windows-1256''/,'').trim()||'توشيح'; }
  function openTawCol(c){
    tawCol=c; tawLoading=false;
    tawItems=TAW_TRACKS.filter(function(t){ return t.c===(c.k||c.n); }).map(function(t){ return {name:t.n,url:t.u,dur:t.d}; });
    render();
  }
  function playTaw(i){
    if(!tawItems.length)return;
    mode='taw'; tawIdx=Math.max(0,Math.min(tawItems.length-1,i));
    const it=tawItems[tawIdx]; playUrl(it.url,it.name,(tawCol&&tawCol.n)||'تواشيح'); render();
  }
  async function loadShows(){
    if(podShows) return podShows;
    const r=await fetch(FN+'?t='+Date.now(),{cache:'no-store',headers:{apikey:KEY,Authorization:'Bearer '+KEY}});
    const j=await r.json(); podShows=(j&&j.shows)||[]; return podShows;
  }
  async function openShow(sh){
    podShow=sh; podLoading=true; podEps=[]; render();
    try{ const r=await fetch(FN+'?id='+encodeURIComponent(sh.id)+'&t='+Date.now(),{cache:'no-store',headers:{apikey:KEY,Authorization:'Bearer '+KEY}}); const j=await r.json(); podEps=(j&&j.episodes)||[]; }
    catch(e){ podEps=[]; }
    podLoading=false; render();
  }
  function openYT(vid,title){
    try{ if(audio) audio.pause(); }catch(e){}
    let o=document.getElementById('ytOverlay');
    if(!o){
      o=document.createElement('div');
      o.id='ytOverlay';
      o.style.cssText='position:fixed;inset:0;z-index:9998;background:#0b0b12;display:flex;flex-direction:column';
      o.innerHTML='<div style="display:flex;align-items:center;gap:10px;padding:calc(env(safe-area-inset-top,0px) + 12px) 14px 10px;background:#14141c;color:#fff"><button id="ytClose" style="width:38px;height:38px;border-radius:50%;border:0;background:#26263a;color:#fff;font-size:17px">X</button><div id="ytTitle" style="flex:1;font-size:14px;font-weight:800;line-height:1.4;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;direction:rtl"></div></div><div style="flex:1;background:#000;position:relative"><iframe id="ytFrame" style="position:absolute;inset:0;width:100%;height:100%;border:0" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div>';
      document.body.appendChild(o);
      o.querySelector('#ytClose').onclick=()=>{ const f=o.querySelector('#ytFrame'); f.src='about:blank'; o.style.display='none'; };
    }
    o.style.display='flex';
    o.querySelector('#ytTitle').textContent=title||'فيديو';
    o.querySelector('#ytFrame').src='https://www.youtube-nocookie.com/embed/'+vid+'?autoplay=1&playsinline=1&rel=0';
  }
  function render(){
    const list=$('qList'); if(!list) return;
    if(qtab==='song'){ renderSongs(list); return; }
    if(qtab==='rec'){
      list.innerHTML=RECITERS.map((r,i)=>'<div class="q-item'+(r.s===rec.s?' on':'')+'" data-rec="'+i+'"><div class="q-num">'+(i+1)+'</div><div class="q-name">'+esc(r.n)+'<div class="q-sub">القرآن الكريم كامل</div></div><button class="q-play">'+(r.s===rec.s?'✓':'▶')+'</button></div>').join('');
      list.querySelectorAll('[data-rec]').forEach(el=>el.onclick=()=>{ rec=RECITERS[+el.dataset.rec]; try{ localStorage.setItem(LS_REC,JSON.stringify(rec)); }catch(e){} qtab='surah'; document.querySelectorAll('[data-qtab]').forEach(b=>b.classList.toggle('on',b.dataset.qtab==='surah')); render(); });
      return;
    }
    if(qtab==='taw'){
      if(tawCol){
        const head='<div class="q-item" data-backtaw><div class="q-num">‹</div><div class="q-name">'+esc(tawCol.n)+'<div class="q-sub">'+(tawLoading?'بيحمّل...':(tawItems.length+' توشيح'))+'</div></div></div>';
        const rows=tawItems.map((e,i)=>'<div class="q-item'+(mode==='taw'&&i===tawIdx?' on':'')+'" data-taw="'+i+'"><div class="q-num">'+(i+1)+'</div><div class="q-name" style="font-size:14.5px;line-height:1.5">'+esc(e.name)+'<div class="q-sub">'+(e.dur?Math.round(e.dur/60)+' د':'')+'</div></div><button class="q-play">'+(mode==='taw'&&i===tawIdx&&audio&&!audio.paused?'⏸':'▶')+'</button></div>').join('');
        list.innerHTML=head+(tawItems.length?rows:'<div style="padding:30px 16px;text-align:center;color:#8A8A99">'+(tawLoading?'لحظة...':'مش قادر أحمّل التواشيح دلوقتي، جرّب تاني')+'</div>');
        const bk=list.querySelector('[data-backtaw]'); if(bk)bk.onclick=()=>{ tawCol=null; tawItems=[]; render(); };
        list.querySelectorAll('[data-taw]').forEach(el=>el.onclick=()=>{ const i=+el.dataset.taw; if(mode==='taw'&&i===tawIdx&&audio&&!audio.paused){ audio.pause(); render(); return; } playTaw(i); });
        return;
      }
      list.innerHTML=TAW.map((c,i)=>'<div class="q-item" data-tcol="'+i+'"><div class="q-num">🎵</div><div class="q-name">'+esc(c.n)+'<div class="q-sub">'+esc(c.sub)+'</div></div><button class="q-play">▶</button></div>').join('');
      list.querySelectorAll('[data-tcol]').forEach(el=>el.onclick=()=>openTawCol(TAW[+el.dataset.tcol]));
      return;
    }
    if(qtab==='pod'){
      if(podShow){
        const head='<div class="q-item" data-backpod><div class="q-num">‹</div><div class="q-name">'+esc(podShow.emoji+' '+podShow.name)+'<div class="q-sub">'+(podLoading?'بيحمّل الحلقات...':(podEps.length+' حلقة'))+'</div></div></div>';
        const rows=podEps.map((e,i)=>'<div class="q-item'+(mode==='pod'&&i===podIdx?' on':'')+'" data-ep="'+i+'"><div class="q-num">'+(i+1)+'</div><div class="q-name" style="font-size:14.5px;line-height:1.5">'+esc(e.title)+'<div class="q-sub">'+(e.date||'')+(e.dur?' · '+Math.round(e.dur/60)+' د':'')+'</div></div><button class="q-play">'+(mode==='pod'&&i===podIdx&&audio&&!audio.paused?'⏸':'▶')+'</button></div>').join('');
        list.innerHTML=head+(podEps.length?rows:'<div style="padding:30px 16px;text-align:center;color:#8A8A99">'+(podLoading?'لحظة...':'مفيش حلقات ظاهرة دلوقتي')+'</div>');
        const bk=list.querySelector('[data-backpod]'); if(bk)bk.onclick=()=>{ podShow=null; podEps=[]; render(); };
        list.querySelectorAll('[data-ep]').forEach(el=>el.onclick=()=>{ const i=+el.dataset.ep; const e=podEps[i]||{}; if(e.yt){ openYT(e.url,e.title); return; } if(mode==='pod'&&i===podIdx&&audio&&!audio.paused){ audio.pause(); render(); return; } playEp(i); });
        return;
      }
      if(!podShows){
        list.innerHTML='<div style="padding:30px 16px;text-align:center;color:#8A8A99">بيحمّل البودكاستات...</div>';
        loadShows().then(render).catch(()=>{ list.innerHTML='<div style="padding:30px 16px;text-align:center;color:#8A8A99">مش قادر أحمّل البودكاستات، جرّب تاني.</div>'; });
        return;
      }
      list.innerHTML=podShows.map((sh,i)=>'<div class="q-item" data-show="'+i+'"><div class="q-num">'+esc(sh.emoji)+'</div><div class="q-name">'+esc(sh.name)+'<div class="q-sub">بودكاست</div></div><button class="q-play">▶</button></div>').join('');
      list.querySelectorAll('[data-show]').forEach(el=>el.onclick=()=>openShow(podShows[+el.dataset.show]));
      return;
    }
    list.innerHTML=SURAHS.map((n,i)=>'<div class="q-item'+(mode==='quran'&&i===idx?' on':'')+'" data-s="'+i+'"><div class="q-num">'+(i+1)+'</div><div class="q-name">'+esc(n)+'<div class="q-sub">'+esc(rec.n)+'</div></div><button class="q-play">'+(mode==='quran'&&i===idx&&audio&&!audio.paused?'⏸':'▶')+'</button></div>').join('');
    list.querySelectorAll('[data-s]').forEach(el=>el.onclick=()=>{ const i=+el.dataset.s; if(mode==='quran'&&i===idx&&audio&&!audio.paused){ audio.pause(); render(); return; } play(i); });
  }

  /* ===== أغاني: بحث بالمطرب + تشغيل صوت من يوتيوب (الفيديو مخفي) ===== */
  var tr2=function(x){try{return (typeof tr==='function')?tr(x):((window.elafT)?window.elafT(x):x);}catch(e){return x;}};
  var YT_API_KEY='AIzaSyC2kx8lKQu-aI5yYMjCoypVMrrVF0_6uyo';
  var SONG_ARTISTS=['عمرو دياب','محمد منير','تامر حسني','شيرين عبد الوهاب','أنغام','محمد حماقي','رامي صبري','هاني شاكر','بهاء سلطان','أصالة','نانسي عجرم','وائل كفوري','راغب علامة','ماجدة الرومي','فيروز','كاظم الساهر','محمد عبده','راشد الماجد','طلال مداح','عبد الحليم حافظ','أم كلثوم','فايزة أحمد','محمد فوزي','صباح'];
  var songState={q:'',items:[],idx:-1,playing:false,loading:false,err:''};
  function songFrame(){
    var f=document.getElementById('songFrame');
    if(!f){
      f=document.createElement('iframe');
      f.id='songFrame'; f.setAttribute('allow','autoplay; encrypted-media');
      f.style.cssText='position:fixed;width:1px;height:1px;left:-20px;bottom:-20px;border:0;opacity:0;pointer-events:none';
      document.body.appendChild(f);
    }
    return f;
  }
  function songCmd(fn){
    var f=document.getElementById('songFrame'); if(!f||!f.contentWindow)return;
    try{ f.contentWindow.postMessage(JSON.stringify({event:'command',func:fn,args:[]}),'*'); }catch(e){}
  }
  async function ytSongSearch(q){
    var u='https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&videoCategoryId=10&maxResults=20&q='+encodeURIComponent(q)+'&key='+YT_API_KEY;
    var r=await fetch(u); var j=await r.json();
    if(j.error) throw new Error(j.error.message||'search failed');
    return (j.items||[]).filter(function(x){return x.id&&x.id.videoId;}).map(function(x){
      var t=x.snippet.title.replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&amp;/g,'&');
      return {id:x.id.videoId,title:t,ch:x.snippet.channelTitle};
    });
  }
  function songPlay(i){
    var it=songState.items[i]; if(!it)return;
    songState.idx=i; songState.playing=true;
    var f=songFrame();
    f.src='https://www.youtube-nocookie.com/embed/'+it.id+'?autoplay=1&playsinline=1&rel=0&enablejsapi=1&origin='+encodeURIComponent(location.origin);
    songRenderBar();
  }
  function songToggle(){
    if(songState.idx<0){ if(songState.items.length)songPlay(0); return; }
    songState.playing=!songState.playing;
    songCmd(songState.playing?'playVideo':'pauseVideo');
    songRenderBar();
  }
  function songNext(){ if(!songState.items.length)return; songPlay((songState.idx+1)%songState.items.length); }
  function songPrev(){ if(!songState.items.length)return; songPlay((songState.idx-1+songState.items.length)%songState.items.length); }
  function songRenderBar(){
    var bar=document.getElementById('songPlayer'); if(!bar)return;
    var it=songState.items[songState.idx];
    if(!it){ bar.classList.add('hidden'); return; }
    bar.classList.remove('hidden');
    var t=document.getElementById('songTitle'); if(t)t.textContent=it.title;
    var a=document.getElementById('songArtist'); if(a)a.textContent=it.ch||'';
    var b=document.getElementById('songToggle'); if(b)b.textContent=songState.playing?'⏸':'▶';
    var list=document.getElementById('qList');
    if(list)list.querySelectorAll('[data-song]').forEach(function(el){el.classList.toggle('on',+el.dataset.song===songState.idx);});
  }
  async function songDoSearch(q){
    q=(q||'').trim(); if(!q)return;
    songState.q=q; songState.loading=true; songState.err=''; songState.items=[]; songState.idx=-1; songState.playing=false;
    render();
    try{ songState.items=await ytSongSearch(q); }catch(e){ songState.err=(e&&e.message)||'err'; }
    songState.loading=false;
    if(songState.items.length){ songState.idx=-1; }
    render();
  }
  function renderSongs(list){
    var chips=SONG_ARTISTS.map(function(n){return '<button class="songChip" data-artist="'+esc(n)+'">'+esc(n)+'</button>';}).join('');
    var rows='';
    if(songState.loading) rows='<div style="padding:26px 16px;text-align:center;color:#8A8A99">'+esc(tr2('بيدوّر...'))+'</div>';
    else if(songState.items.length) rows=songState.items.map(function(it,i){
      return '<div class="q-item'+(i===songState.idx?' on':'')+'" data-song="'+i+'"><div class="q-num">'+(i+1)+'</div><div class="q-name">'+esc(it.title)+'<div class="q-sub">'+esc(it.ch||'')+'</div></div><button class="q-play">'+(i===songState.idx&&songState.playing?'⏸':'▶')+'</button></div>';
    }).join('');
    else if(songState.q) rows='<div style="padding:26px 16px;text-align:center;color:#8A8A99">'+esc(songState.err?tr2('مش قادر أجيب الأغاني دلوقتي، جرّب تاني'):tr2('مفيش نتايج، جرّب اسم تاني'))+'</div>';
    list.innerHTML='<div class="songSearch"><input id="songQ" placeholder="'+esc(tr2('اكتب اسم المطرب أو الأغنية'))+'" value="'+esc(songState.q)+'"><button id="songGo">'+esc(tr2('بحث'))+'</button></div>'
      +'<div class="songChipsH">'+esc(tr2('أشهر المطربين'))+'</div><div class="songChips">'+chips+'</div>'
      +'<div class="songPlayerWrap'+(songState.idx<0?' hidden':'')+'" id="songPlayer"><div class="spTop"><div class="spT"><b id="songTitle">—</b><span id="songArtist">—</span></div><div class="spCtl"><button id="songPrev">⏮</button><button id="songToggle">▶</button><button id="songNext">⏭</button></div></div><div class="spHint">'+esc(tr2('صوت فقط — الفيديو مخفي'))+'</div></div>'
      +rows;
    var inp=list.querySelector('#songQ');
    if(inp){ inp.onkeydown=function(e){ if(e.key==='Enter'){ songDoSearch(inp.value); } }; }
    var go=list.querySelector('#songGo'); if(go)go.onclick=function(){ songDoSearch(inp?inp.value:''); };
    list.querySelectorAll('[data-artist]').forEach(function(b){ b.onclick=function(){ songDoSearch(b.dataset.artist); }; });
    list.querySelectorAll('[data-song]').forEach(function(el){ el.onclick=function(){
      var i=+el.dataset.song;
      if(i===songState.idx&&songState.playing){ songToggle(); return; }
      songPlay(i);
    }; });
    var pv=list.querySelector('#songPrev'); if(pv)pv.onclick=songPrev;
    var nx=list.querySelector('#songNext'); if(nx)nx.onclick=songNext;
    var tg=list.querySelector('#songToggle'); if(tg)tg.onclick=songToggle;
    songRenderBar();
  }
  function openSongs(){ qtab='song'; const s=$('quranScreen'); if(s){ setListenMode('song'); s.classList.remove('hidden'); } document.querySelectorAll('[data-qtab]').forEach(b=>b.classList.toggle('on',b.dataset.qtab==='song')); render(); setListenMode('song'); }

  function setListenMode(mode){
    try{
      var m=mode||'quran';
      var titles={quran:'القرآن الكريم',taw:'التواشيح والابتهالات',pod:'البودكاست',song:'أغاني'};
      var head=document.getElementById('qHead');
      if(head) head.textContent=(typeof tr==='function')?tr(titles[m]||titles.quran):(titles[m]||titles.quran);
      var scr=document.getElementById('quranScreen');
      if(scr){ scr.classList.remove('m-quran'); scr.classList.remove('m-taw'); scr.classList.remove('m-pod'); scr.classList.add('m-'+m); }
      var bar=document.querySelector('.q-tabs');
      if(bar){ bar.style.display=(m==='quran')?'':'none'; }
      document.querySelectorAll('[data-qtab]').forEach(function(b){
        var on=(m==='quran')?(b.dataset.qtab==='surah'||b.dataset.qtab==='rec'):(b.dataset.qtab===m);
        b.style.display=on?'':'none';
      });
    }catch(e){}
  }
  function openQuran(){ qtab='surah'; const s=$('quranScreen'); if(!s)return; s.classList.remove('hidden'); document.querySelectorAll('[data-qtab]').forEach(b=>b.classList.toggle('on',b.dataset.qtab==='surah')); render(); setListenMode('quran'); }
  function closeQuran(){ const s=$('quranScreen'); if(s)s.classList.add('hidden'); }
  function openTaw(){ qtab='taw'; tawCol=null; const s=$('quranScreen'); if(s){ setListenMode('taw'); s.classList.remove('hidden'); } document.querySelectorAll('[data-qtab]').forEach(b=>b.classList.toggle('on',b.dataset.qtab==='taw')); render(); setListenMode('taw'); }
  function openPodcasts(){ qtab='pod'; podShow=null; const s=$('quranScreen'); if(s){ setListenMode('pod'); s.classList.remove('hidden'); } document.querySelectorAll('[data-qtab]').forEach(b=>b.classList.toggle('on',b.dataset.qtab==='pod')); render(); setListenMode('pod'); }
  document.addEventListener('DOMContentLoaded',function(){
    const back=$('qBack'); if(back) back.onclick=closeQuran;
    const rep=$('qRepeat'); if(rep) rep.onclick=()=>{ repeatOne=!repeatOne; rep.style.background=repeatOne?'var(--pink)':'#F2F2F7'; rep.style.color=repeatOne?'#fff':''; if(window.toast) toast(repeatOne?'التكرار شغال':'التكرار اتقفل',2000); };
    const t=$('qToggle'); if(t) t.onclick=()=>{ const a=ensureAudio(); if(!a.src){ play(idx); return; } if(a.paused)a.play().catch(()=>{}); else a.pause(); };
    const n=$('qNext'); if(n) n.onclick=nextTrack;
    const p=$('qPrev'); if(p) p.onclick=prevTrack;
    const bar=$('qBar'); if(bar) bar.onclick=(e)=>{ const a=ensureAudio(); if(!a.duration)return; const r=bar.getBoundingClientRect(); const x=1-((e.clientX-r.left)/r.width); a.currentTime=Math.max(0,Math.min(a.duration,x*a.duration)); };
    document.querySelectorAll('[data-qtab]').forEach(b=>b.onclick=()=>{ qtab=b.dataset.qtab; if(qtab!=='pod')podShow=null; if(qtab!=='taw'){ tawCol=null; } document.querySelectorAll('[data-qtab]').forEach(x=>x.classList.toggle('on',x===b)); render(); });
    const btn=$('quranBtn'); if(btn) btn.onclick=openQuran;
    const top=$('quranTopBtn'); if(top) top.onclick=openQuran;
    const pb=$('podBtn'); if(pb) pb.onclick=openPodcasts;
    const tw=$('tawBtn'); if(tw) tw.onclick=openTaw;
    const sg=$('songBtn'); if(sg) sg.onclick=openSongs;
    const pt=$('podTopBtn'); if(pt) pt.onclick=openPodcasts;
  });
  window.openQuran=openQuran; window.closeQuran=closeQuran; window.openPodcasts=openPodcasts; window.openTaw=openTaw; window.openSongs=openSongs; window.setListenMode=setListenMode;
})();
/* ===== اللغة: مصري / خليجي / English ===== */
(function(){
  var L = {
    'نزّل تطبيق الأندرويد': {g:'نزّل تطبيق الأندرويد', e:'Download the Android app'},
    'الأجهزة المتصلة': {g:'الأجهزة المتصلة', e:'Connected devices'},
    'رابط الاجتماع': {g:'رابط الاجتماع', e:'Meeting link'},
    'ابعت الرابط ده لأي حد عشان ينضم.': {g:'ابعت الرابط ده لأي حد عشان ينضم.', e:'Send this link to anyone to join.'},
    'مشاركة': {g:'مشاركة', e:'Share'},
    'نسخ الرابط': {g:'نسخ الرابط', e:'Copy link'},
    'انسخ الرابط من فوق': {g:'انسخ الرابط من فوق', e:'Copy the link above'},
    'اللاسلكي': {g:'اللاسلكي', e:'Walkie talkie'},
    'اضغط واتكلم': {g:'اضغط واتكلم', e:'Hold to talk'},
    'بيتكلم': {g:'بيتكلم', e:'Talking'},
    'قفلت اللاسلكي': {g:'قفلت اللاسلكي', e:'Walkie mode off'},
    'اللاسلكي شغال': {g:'اللاسلكي شغال', e:'Walkie mode on'},
    'دوس عشان تسمع': {g:'دوس عشان تسمع', e:'Tap to listen'},
    'غرفة اجتماع': {g:'غرفة اجتماع', e:'Meeting room'},
    'غرفة الاجتماعات': {g:'غرفة الاجتماعات', e:'Meeting Rooms'},
    'أو اعمل غرفة الاجتماعات من فوق': {g:'أو اعمل غرفة الاجتماعات من فوق', e:'Or start a meeting room above'},
    'اعمل غرفة وابعت الرابط لأي حد ينضم.': {g:'اعمل غرفة وابعت الرابط لأي حد ينضم.', e:'Create a room and send the link to anyone to join.'},
    'اسم الاجتماع': {g:'اسم الاجتماع', e:'Meeting name'},
    'صوت': {g:'صوت', e:'Audio'},
    'فيديو': {g:'فيديو', e:'Video'},
    'ابدأ الاجتماع': {g:'ابدأ الاجتماع', e:'Start meeting'},
    'اجتماع': {g:'اجتماع', e:'Meeting'},
    'المايك مش متاح — دخلت من غير صوت': {g:'المايك مش متاح — دخلت من غير صوت', e:'Microphone unavailable - joined without audio'},
    'أنت': {g:'أنت', e:'You'},
    'مفيش حد تاني لسه — ابعت الرابط': {g:'مفيش حد تاني لسه — ابعت الرابط', e:'Nobody else yet - send the link'},
    'الغرفة دي صوتية': {g:'الغرفة دي صوتية', e:'This room is audio only'},
    'المايك مش متاح': {g:'المايك مش متاح', e:'Microphone unavailable'},
    'الكاميرا مش متاحة': {g:'الكاميرا مش متاحة', e:'Camera unavailable'},
    'اتنسخ رابط الاجتماع': {g:'اتنسخ رابط الاجتماع', e:'Meeting link copied'},
    'خرجت من الاجتماع': {g:'خرجت من الاجتماع', e:'You left the meeting'},
    'انضم للاجتماع؟': {g:'انضم للاجتماع؟', e:'Join the meeting?'},
    'دخول الغرفة': {g:'دخول الغرفة', e:'Enter room'},
    'لوحة الإدارة': {g:'لوحة الإدارة', e:'Admin panel'},
    'المستخدمين': {g:'المستخدمين', e:'Users'},
    'المحادثات': {g:'المحادثات', e:'Chats'},
    'الرسائل': {g:'الرسائل', e:'Messages'},
    'رسائل ٢٤ ساعة': {g:'رسائل ٢٤ ساعة', e:'Messages 24h'},
    'حالات شغالة': {g:'حالات شغالة', e:'Live statuses'},
    'بلاغات': {g:'بلاغات', e:'Reports'},
    'أجهزة آخر ٧ أيام': {g:'أجهزة آخر ٧ أيام', e:'Devices 7d'},
    'البلاغات': {g:'البلاغات', e:'Reports'},
    'تم': {g:'تم', e:'Done'},
    'راجعها': {g:'راجعها', e:'Reviewed by'},
    'اتسجلت المراجعة': {g:'اتسجلت المراجعة', e:'Review saved'},
    'بلاغات المستخدمين عن حسابات تانية.': {g:'بلاغات المستخدمين عن حسابات تانية.', e:'Reports users filed against other accounts.'},
    'مفيش بلاغات': {g:'مفيش بلاغات', e:'No reports'},
    'حذف': {g:'حذف', e:'Delete'},
    'اتحذف': {g:'اتحذف', e:'Deleted'},
    'دي الأجهزة اللي فاتحة حسابك. تقدر تخرج من كل الأجهزة التانية بضغطة.': {g:'هذي الأجهزة اللي فاتحة حسابك. تقدر تطلع من كل الأجهزة الثانية بضغطة.', e:'These are the devices signed in to your account. You can sign out of all the others in one tap.'},
    'الجهاز ده':       {g:'الجهاز هذا', e:'this device'},
    'آخر ظهور':        {g:'آخر ظهور', e:'Last seen'},
    'شيله':            {g:'شله', e:'Remove'},
    'مفيش أجهزة مسجلة': {g:'ما فيه أجهزة مسجلة', e:'No registered devices'},
    'اخرج من كل الأجهزة التانية': {g:'اطلع من كل الأجهزة الثانية', e:'Sign out of all other devices'},
    'ده الجهاز اللي إنت عليه — استخدم «خروج» لو عايز تطلع منه': {g:'هذا الجهاز اللي إنت عليه — استخدم «خروج» لو تبي تطلع منه', e:'This is the device you are on - use Sign out if you want to leave it'},
    'الجهاز اتشال من القايمة': {g:'الجهاز انشال من القائمة', e:'Device removed from the list'},
    'خروج من كل الأجهزة التانية ✅': {g:'طلعت من كل الأجهزة الثانية ✅', e:'Signed out of all other devices ✅'},
    'مش قادر أخرج: ':  {g:'ما أقدر أطلع: ', e:'I cannot sign out: '},
    'تأثير الرسالة':   {g:'تأثير الرسالة', e:'Message effect'},
    'قلوب':            {g:'قلوب', e:'Hearts'},
    'احتفال':          {g:'احتفال', e:'Celebration'},
    'عيد ميلاد':       {g:'عيد ميلاد', e:'Birthday'},
    'نجوم':            {g:'نجوم', e:'Stars'},
    'نار':             {g:'نار', e:'Fire'},
    'بدون':            {g:'بدون', e:'None'},
    'التأثير اتحط — هيشتغل مع الرسالة الجاية': {g:'التأثير انحط — بيشتغل مع الرسالة الجاية', e:'Effect set - it will play with your next message'},
    'حجم الخط':        {g:'حجم الخط', e:'Text size'},
    'صورة الحالة':     {g:'صورة الحالة', e:'Status photo'},
    'صوّر':            {g:'صوّر', e:'Capture'},
    'الكاميرا مش متاحة — اختار صورة من معرضك': {g:'الكاميرا مو متاحة — اختر صورة من معرضك', e:'Camera is not available - pick a photo from your gallery'},
    'الكاميرا التانية مش متاحة': {g:'الكاميرا الثانية مو متاحة', e:'The other camera is not available'},
    'مش عرفنا ناخد الصورة، جرّب تاني': {g:'ما عرفنا ناخذ الصورة، جرب مرة ثانية', e:'We could not take the photo - try again'},
    'مش قادر أنشر: ': {g:'ما أقدر أنشر: ', e:'I cannot publish: '},
    'مفيش كاميرا في المكالمة دي.': {g:'ما فيه كاميرا في المكالمة هذي.', e:'No camera in this call.'},
    'مفيش مخرج صوت تاني متاح على الجهاز ده.': {g:'ما فيه مخرج صوت ثاني متاح على الجهاز هذا.', e:'No other audio output is available on this device.'},
    'اتبعت الرد ✅': {g:'اتبعت الرد ✅', e:'Reply sent ✅'},
    'اتبعت موقعك 📍': {g:'اتبعت موقعك 📍', e:'Location sent 📍'},
    'اتحذفت': {g:'انحذفت', e:'Deleted'},
    'اتشالت من عندك': {g:'انشالت من عندك', e:'Removed for you'},
    'اتعدّلت ✅': {g:'اتعدّلت ✅', e:'Edited ✅'},
    'اتنسخ ✅': {g:'انتسخ ✅', e:'Copied ✅'},
    'اكتب حاجة أو اختار صورة أو فيديو': {g:'اكتب شي أو اختر صورة أو فيديو', e:'Type something or pick a photo or video'},
    'الإشعارات مرفوضة من إعدادات المتصفح. افتح إعدادات الموقع واسمح بالإشعارات.': {g:'الإشعارات مرفوضة من إعدادات المتصفح. افتح إعدادات الموقع واسمح بالإشعارات.', e:'Notifications are blocked in the browser settings. Open the site settings and allow notifications.'},
    'البصمة اتقفلت.': {g:'البصمة انقفلت.', e:'Fingerprint lock is off.'},
    'البصمة مامشيتش. جرب تاني أو استخدم كلمة السر.': {g:'البصمة ما مشت. جرب مرة ثانية أو استخدم كلمة السر.', e:'Fingerprint didn\'t work. Try again or use your password.'},
    'الجهاز ده مش بيدعم تحديد الموقع': {g:'الجهاز هذا ما يدعم تحديد الموقع', e:'This device doesn\'t support location'},
    'الجهاز ده مفيهوش بصمة أو وش متاح للمتصفح.': {g:'الجهاز هذا ما فيه بصمة أو وجه متاح للمتصفح.', e:'This device has no fingerprint or face available to the browser.'},
    'الحالة أقصى ١٤٠ حرف': {g:'الحالة أقصى ١٤٠ حرف', e:'A status is 140 characters max'},
    'الحالة اتمسحت': {g:'الحالة انمسحت', e:'Status deleted'},
    'الرسالة اتحوّلت ✅': {g:'الرسالة انحوّلت ✅', e:'Message forwarded ✅'},
    'الصورة كبيرة. أقصى حجم ٥٠ ميجا.': {g:'الصورة كبيرة. أقصى حجم ٥٠ ميجا.', e:'The photo is too big. 50 MB max.'},
    'الصورة مش اترفعت: ': {g:'الصورة ما انرفعت: ', e:'The photo didn\'t upload: '},
    'الفيديو كبير. أقصى حجم ٢٤ ميجا.': {g:'الفيديو كبير. أقصى حجم ٢٤ ميجا.', e:'The video is too big. 24 MB max.'},
    'الفيديو مش اترفع: ': {g:'الفيديو ما انرفع: ', e:'The video didn\'t upload: '},
    'الكاميرا مش متاحة، هترد صوت بس.': {g:'الكاميرا مو متاحة، بترد صوت بس.', e:'Camera isn\'t available - voice only.'},
    'الكاميرا مش متاحة، هنكلم صوت بس.': {g:'الكاميرا مو متاحة، بنكلم صوت بس.', e:'Camera isn\'t available - calling voice only.'},
    'المتصفح ده مش بيدعم البصمة.': {g:'المتصفح هذا ما يدعم البصمة.', e:'This browser doesn\'t support fingerprint.'},
    'المكالمات في المحادثات الفردية بس': {g:'المكالمات في المحادثات الفردية بس', e:'Calls are only in one-to-one chats'},
    'المكالمة مش متاحة دلوقتي': {g:'المكالمة مو متاحة الحين', e:'Calling isn\'t available right now'},
    'الملف كبير. أقصى حجم ٥٠ ميجا.': {g:'الملف كبير. أقصى حجم ٥٠ ميجا.', e:'The file is too big. 50 MB max.'},
    'الملف مش اترفع: ': {g:'الملف ما انرفع: ', e:'The file didn\'t upload: '},
    'بنجيب موقعك...': {g:'بنجيب موقعك...', e:'Getting your location...'},
    'بنرفع الصورة...': {g:'بنرفع الصورة...', e:'Uploading the photo...'},
    'بنرفع الفيديو... ممكن ياخد شوية': {g:'بنرفع الفيديو... ممكن ياخذ شوي', e:'Uploading the video... this may take a moment'},
    'بنرفع الملف...': {g:'بنرفع الملف...', e:'Uploading the file...'},
    'بنرفع صورتك...': {g:'بنرفع صورتك...', e:'Uploading your photo...'},
    'تمام، البصمة اتفعّلت 🔐': {g:'تمام، البصمة انفعلت 🔐', e:'Done - fingerprint lock is on 🔐'},
    'حالتك اتنشرت ✅ هتختفي بعد ٢٤ ساعة': {g:'حالتك اننشرت ✅ بتختفي بعد ٢٤ ساعة', e:'Your status is live ✅ it disappears after 24 hours'},
    'سرعة التشغيل ': {g:'سرعة التشغيل ', e:'Playback speed '},
    'صورتك اتغيرت ✅': {g:'صورتك اتغيرت ✅', e:'Your photo changed ✅'},
    'ظبطنا اسم المستخدم: ': {g:'ظبطنا اسم المستخدم: ', e:'We fixed the username: '},
    'فيه مكالمة شغالة دلوقتي': {g:'فيه مكالمة شغالة الحين', e:'A call is already running'},
    'لازم تسمح بالإشعارات من إعدادات المتصفح.': {g:'لازم تسمح بالإشعارات من إعدادات المتصفح.', e:'You need to allow notifications in the browser settings.'},
    'لحظة...': {g:'لحظة...', e:'One moment...'},
    'ماحصلش تأكيد، جرب تاني.': {g:'ما صار تأكيد، جرب مرة ثانية.', e:'No confirmation - try again.'},
    'محتاج إذن المايك عشان تعمل مكالمة.': {g:'تحتاج إذن المايك عشان تسوي مكالمة.', e:'You need mic permission to make a call.'},
    'محتاج إذن المايك عشان تعمل مكالمة. اسمح للموقع بالمايك وجرب تاني.': {g:'تحتاج إذن المايك عشان تسوي مكالمة. اسمح للموقع بالمايك وجرب مرة ثانية.', e:'You need mic permission to make a call. Allow the site the mic and try again.'},
    'مش اتبعت: ': {g:'ما انبعت: ', e:'Not sent: '},
    'مش اتبعتت: ': {g:'ما انبعتت: ', e:'Not sent: '},
    'مش اترفع: ': {g:'ما انرفع: ', e:'Didn\'t upload: '},
    'مش عرفنا نقص الفيديو، جرّب تاني': {g:'ما عرفنا نقص الفيديو، جرب مرة ثانية', e:'We couldn\'t trim the video - try again'},
    'مش قادر أبدل مخرج الصوت على المتصفح ده.': {g:'ما أقدر أبدل مخرج الصوت على المتصفح هذا.', e:'I can\'t switch the audio output in this browser.'},
    'مش قادر أبعت الموقع': {g:'ما أقدر أرسل الموقع', e:'I can\'t send the location'},
    'مش قادر أجيب موقعك. اسمح بالموقع وجرب تاني.': {g:'ما أقدر أجيب موقعك. اسمح بالموقع وجرب مرة ثانية.', e:'I can\'t get your location. Allow location and try again.'},
    'مش قادر أحذف: ': {g:'ما أقدر أحذف: ', e:'I can\'t delete: '},
    'مش قادر أحوّل الرسالة: ': {g:'ما أقدر أحوّل الرسالة: ', e:'I can\'t forward the message: '},
    'مش قادر أرفع الصورة: ': {g:'ما أقدر أرفع الصورة: ', e:'I can\'t upload the photo: '},
    'مش قادر أشغل الرسالة': {g:'ما أقدر أشغل الرسالة', e:'I can\'t play the message'},
    'مش قادر أشغّل الحلقة دي، جرّب تاني.': {g:'ما أقدر أشغل الحلقة هذي، جرب مرة ثانية.', e:'I can\'t play this episode - try again.'},
    'مش قادر أعدّل: ': {g:'ما أقدر أعدّل: ', e:'I can\'t edit: '},
    'مش قادر أفتح المحادثة: ': {g:'ما أقدر أفتح المحادثة: ', e:'I can\'t open the chat: '},
    'مش قادر أفعّل الإشعارات: ': {g:'ما أقدر أفعّل الإشعارات: ', e:'I can\'t turn on notifications: '},
    'مش قادر أفعّل البصمة هنا (': {g:'ما أقدر أفعّل البصمة هنا (', e:'I can\'t turn on fingerprint here ('},
    'مش قادر أمسح: ': {g:'ما أقدر أمسح: ', e:'I can\'t delete: '},
    'مش قادر أنسخ': {g:'ما أقدر أنسخ', e:'I can\'t copy'},
    'إنت':            {g:'إنت', e:'You'},
    'اتأرشفت — هتلاقيها في الأرشيف': {g:'انأرشفت — بتلقاها في الأرشيف', e:'Archived - you will find it in Archive'},
    'اتشال':          {g:'انشال', e:'Removed'},
    'اتكتمت، مش هتوصلك إشعارات منها': {g:'انكتمت، ما بتوصلك إشعارات منها', e:'Muted - no notifications from it'},
    'احظر المُبلَّغ عنه': {g:'احظر المُبلَّغ عنه', e:'Block the reported user'},
    'اكتب اسم القناة': {g:'اكتب اسم القناة', e:'Enter the channel name'},
    'اكتب كلمة من حرفين على الأقل': {g:'اكتب كلمة من حرفين على الأقل', e:'Type at least two letters'},
    'الرسالة فيها كلام ممنوع، عدّلها قبل الإرسال': {g:'الرسالة فيها كلام ممنوع، عدّلها قبل الإرسال', e:'The message has blocked words - edit it before sending'},
    'المكالمة مش متاحة دلوقتي': {g:'المكالمة مو متاحة الحين', e:'Calling is not available right now'},
    'امسح الرسالة':   {g:'امسح الرسالة', e:'Delete message'},
    'بلاغات المستخدمين': {g:'بلاغات المستخدمين', e:'User reports'},
    'بنشيل ملفاتك...': {g:'بنشيل ملفاتك...', e:'Deleting your files...'},
    'بننفذ...':       {g:'بننفذ...', e:'Working on it...'},
    'تجاهل':          {g:'تجاهل', e:'Dismiss'},
    'تم ✅':          {g:'تم ✅', e:'Done ✅'},
    'رسالة':          {g:'رسالة', e:'Message'},
    'صورة':           {g:'صورة', e:'Photo'},
    'فويس':           {g:'فويس', e:'Voice'},
    'في ملفات مش اتمسحت، بنكمل حذف الحساب': {g:'فيه ملفات ما انمسحت، بنكمل حذف الحساب', e:'Some files are still there - finishing account deletion'},
    'كلمات ممنوعة':   {g:'كلمات ممنوعة', e:'Blocked words'},
    'كلمة أو عبارة':  {g:'كلمة أو عبارة', e:'Word or phrase'},
    'مجموعة':         {g:'مجموعة', e:'Group'},
    'مفيش بلاغات مفتوحة': {g:'ما فيه بلاغات مفتوحة', e:'No open reports'},
    'مفيش رسالة مرفقة': {g:'ما فيه رسالة مرفقة', e:'No attached message'},
    'مفيش كلمات ممنوعة': {g:'ما فيه كلمات ممنوعة', e:'No blocked words'},
    '🔇 كتم الإشعارات': {g:'🔇 كتم الإشعارات', e:'🔇 Mute notifications'},
    '🔔 إلغاء الكتم':  {g:'🔔 إلغاء الكتم', e:'🔔 Unmute'},
    'عدّل رسالتك':     {g:'عدّل رسالتك', e:'Edit your message'},
    'حفظ':             {g:'حفظ', e:'Save'},
    'إلغاء':           {g:'إلغاء', e:'Cancel'},
    'الرسالة فاضية':   {g:'الرسالة فاضية', e:'The message is empty'},
    'تحذف الرسالة للطرفين؟': {g:'تحذف الرسالة للطرفين؟', e:'Delete for everyone?'},
    'هتتشال عندك وعند الطرف التاني.': {g:'بتنشال عندك وعند الطرف الثاني.', e:'It will be removed for you and for the other person.'},
    'حذف':             {g:'حذف', e:'Delete'},
    'مكالمة ملغية':    {g:'مكالمة ملغية', e:'Cancelled call'},
    'مكالمة مرفوضة':   {g:'مكالمة مرفوضة', e:'Declined call'},
    'إعلان مثبت':        {g:'إعلان مثبّت', e:'Pinned announcement'},
    'مشرف':              {g:'مشرف', e:'Admin'},
    'المنشئ':            {g:'المنشئ', e:'Creator'},
    'مكتوم':             {g:'مكتوم', e:'Muted'},
    'خليه مشرف':         {g:'خله مشرف', e:'Make admin'},
    'شيله من الإشراف':   {g:'شله من الإشراف', e:'Remove admin'},
    'بقى مشرف':          {g:'صار مشرف', e:'Now an admin'},
    'اتشال من الإشراف':  {g:'انشال من الإشراف', e:'No longer admin'},
    'اكتم العضو':        {g:'اكتم العضو', e:'Mute member'},
    'شيل الكتم':         {g:'شل الكتم', e:'Unmute'},
    'العضو اتكتم':       {g:'العضو انكتم', e:'Member muted'},
    'الكتم اتشال':       {g:'الكتم انشال', e:'Unmuted'},
    'شيله من المجموعة':  {g:'شله من المجموعة', e:'Remove from group'},
    'تشيله من المجموعة؟': {g:'تشيله من المجموعة؟', e:'Remove from group?'},
    'هيخرج ومش هيتشال كلامه.': {g:'بيطلع ومش بينشال كلامه.', e:'They leave and their messages stay.'},
    'شيله':              {g:'شله', e:'Remove'},
    'اتشال من المجموعة': {g:'انشال من المجموعة', e:'Removed from the group'},
    'إدارة الأعضاء للمشرفين بس.': {g:'إدارة الأعضاء للمشرفين بس.', e:'Only admins can manage members.'},
    'ده حسابك أو حساب المنشئ — مفيش إجراءات هنا.': {g:'هذا حسابك أو حساب المنشئ — ما فيه إجراءات.', e:'This is your account or the creator\u2019s - no actions here.'},
    'إنت مكتوم في المجموعة — المشرف وقفك عن الكتابة': {g:'إنت مكتوم في المجموعة — المشرف وقفك عن الكتابة', e:'You are muted in this group - an admin stopped you from posting'},
    'المشرفين بس اللي يثبتوا الرسائل': {g:'المشرفين بس اللي يثبتون الرسائل', e:'Only admins can pin messages'},
    'المشرفين بس اللي يشيلوا التثبيت': {g:'المشرفين بس اللي يشيلون التثبيت', e:'Only admins can unpin'},
    'المحادثات':      {g:'المحادثات', e:'Chats'},
    'الأشخاص':        {g:'الأشخاص', e:'People'},
    'حسابي':          {g:'حسابي', e:'Account'},
    'دخول':           {g:'دخول', e:'Sign in'},
    'حساب جديد':      {g:'حساب جديد', e:'Sign up'},
    'اسم المستخدم (بالإنجليزي)': {g:'اسم المستخدم (بالإنجليزي)', e:'Username (English)'},
    'كلمة السر':      {g:'كلمة السر', e:'Password'},
    'الاسم اللي هيظهر للناس': {g:'الاسم اللي يظهر للناس', e:'Your display name'},
    'شات فوري.. رسايل وصور وفويس نوت': {g:'شات فوري.. رسايل وصور وفويس نوت', e:'Instant chat. Messages, photos and voice notes'},
    'نسخة تجريبية مفتوحة للناس كلها': {g:'نسخة تجريبية مفتوحة للكل', e:'Open beta for everyone'},
    'أول مرة؟ اضغط «حساب جديد» واعمل حسابك في ثانية.': {g:'أول مرة؟ اضغط «حساب جديد» وسوّ حسابك في ثانية.', e:'First time? Tap "Sign up" and you are in, in seconds.'},
    'اختار شكل حسابك': {g:'اختر شكل حسابك', e:'Pick your avatar'},
    'إيلاف':          {g:'إيلاف', e:'Elaf'},
    'إيلاف شات':      {g:'إيلاف شات', e:'Elaf Chat'},
    'الناس على إيلاف': {g:'الناس على إيلاف', e:'People on Elaf'},
    'اكتب اسم مستخدم وابدأ كلام': {g:'اكتب اسم مستخدم وابدأ كلام', e:'Search a username to start'},
    'مفيش حد بالاسم ده.': {g:'ما فيه أحد بهالاسم.', e:'No one with that username.'},
    'مفيش محادثات لسه.': {g:'ما فيه محادثات للحين.', e:'No chats yet.'},
    'قول لصاحبك يعمل حساب على إيلاف.': {g:'قول لصاحبك يسوي حساب على إيلاف.', e:'Tell a friend to join Elaf.'},
    'مفيش رسايل لسه.. ابدأ إنت': {g:'ما فيه رسايل للحين.. ابدأ إنت', e:'No messages yet. Say hi.'},
    'اكتب رسالة...':  {g:'اكتب رسالة...', e:'Type a message...'},
    'يكتب...':        {g:'يكتب...', e:'typing...'},
    'تم الإرسال ✓':   {g:'تم الإرسال ✓', e:'Sent ✓'},
    'تم القراءة ✓✓':  {g:'تم القراءة ✓✓', e:'Read ✓✓'},
    'اتسلمت ✓✓':      {g:'اتسلمت ✓✓', e:'Delivered ✓✓'},
    'تشخيص الإشعارات': {g:'تشخيص الإشعارات', e:'Notification diagnostics'},
    'ألبوم الصور': {g:'ألبوم الصور', e:'Photo album'},
    'الإشارة للجميع للمشرفين بس': {g:'الإشارة للجميع للمشرفين بس', e:'Mentioning everyone is for admins only'},
    'رسالة الترحيب': {g:'رسالة الترحيب', e:'Welcome message'},
    'أو دخول بكود على الإيميل': {g:'أو دخول بكود على الإيميل', e:'Or sign in with an email code'},
    'دخول بكود على الإيميل': {g:'دخول بكود على الإيميل', e:'Sign in with an email code'},
    'هنبعت كود من ٦ أرقام على بريدك، تكتبه وتدخل من غير كلمة سر': {g:'هنبعت كود من ٦ أرقام على بريدك، تكتبه وتدخل من غير كلمة سر', e:'We send a 6 digit code to your email'},
    'ابعت الكود': {g:'ابعت الكود', e:'Send the code'},
    'بنبعت الكود...': {g:'بنبعت الكود...', e:'Sending the code...'},
    'اكتب إيميل صح': {g:'اكتب إيميل صح', e:'Enter a valid email'},
    'اكتب الكود اللي وصلك': {g:'اكتب الكود اللي وصلك', e:'Enter the code you received'},
    'بعتنالك كود على ': {g:'بعتنالك كود على ', e:'We sent a code to '},
    'بنتأكد...': {g:'بنتأكد...', e:'Verifying...'},
    'رسالة الترحيب اتحفظت': {g:'رسالة الترحيب اتحفظت', e:'Welcome message saved'},
    'رسالة الترحيب اتشالت': {g:'رسالة الترحيب اتشالت', e:'Welcome message removed'},
    'المشرفين فقط': {g:'المشرفين فقط', e:'Admins only'},
    'الكتابة للمشرفين بس': {g:'الكتابة للمشرفين بس', e:'Only admins can post now'},
    'الكل يقدر يكتب': {g:'الكل يقدر يكتب', e:'Everyone can post again'},
    'بنحمّل...': {g:'بنحمّل...', e:'Loading...'},
    'مفيش صور في المحادثة دي لسه': {g:'مفيش صور في المحادثة دي لسه', e:'No photos in this chat yet'},
    'صوّر الشاشة دي وابعتها لو الإشعارات مش واصلة': {g:'صوّر الشاشة دي وابعتها لو الإشعارات مش واصلة', e:'Screenshot this and send it if notifications do not arrive'},
    'جرّب رنة على الجهاز': {g:'جرّب رنة على الجهاز', e:'Test ring on this device'},
    'ده مش التطبيق': {g:'ده مش التطبيق', e:'This is not the app'},
    'دور في محادثاتك': {g:'دوّر في محادثاتك', e:'Search your chats'},
    'محادثة جديدة':   {g:'محادثة جديدة', e:'New chat'},
    'ملصق':           {g:'ملصق', e:'Sticker'},
    'الملصقات':       {g:'الملصقات', e:'Stickers'},
    'تثبيت المحادثة': {g:'تثبيت المحادثة', e:'Pin chat'},
    'إلغاء التثبيت':  {g:'إلغاء التثبيت', e:'Unpin chat'},
    'واتساب':         {g:'واتساب', e:'WhatsApp'},
    'اكتب الرسالة':   {g:'اكتب الرسالة', e:'Write the message'},
    'رقم واتساب (اختياري)': {g:'رقم واتساب (اختياري)', e:'WhatsApp number (optional)'},
    'افتح واتساب':    {g:'افتح واتساب', e:'Open WhatsApp'},
    'اكتب الرسالة وهتفتح في واتساب، إنت اللي بتدوس إرسال': {g:'اكتب الرسالة وتفتح في واتساب، إنت اللي تدوس إرسال', e:'Type it here, it opens in WhatsApp and you press send'},
    'استيكراتي':      {g:'استيكراتي', e:'My stickers'},
    'ضيف استيكر':     {g:'ضيف استيكر', e:'Add sticker'},
    'الصورة كبيرة':   {g:'الصورة كبيرة', e:'Image too large'},
    'الفيديو كبير':   {g:'الفيديو كبير', e:'Video too large'},
    'لسه مفيش استيكرات من عندك': {g:'ما فيه استيكرات من عندك', e:'No stickers of your own yet'},
    'قص': {g:'قص', e:'Trim'},
    'من ١ لـ ٥ ثواني': {g:'من ١ لـ ٥ ثواني', e:'1 to 5 seconds'},
    'التالي': {g:'التالي', e:'Next'},
    'حفظ': {g:'حفظ', e:'Save'},
    'بنجهز...': {g:'بنجهز...', e:'Preparing...'},
    'بنحفظ الاستيكر...': {g:'بنحفظ الاستيكر...', e:'Saving sticker...'},
    'الخصوصية': {g:'الخصوصية', e:'Privacy'},
    'مين يقدر يشوف حالاتي؟': {g:'منو يقدر يشوف حالاتي؟', e:'Who can see my status?'},
    'كل الناس': {g:'كل الناس', e:'Everyone'},
    'الكل ما عدا...': {g:'الكل ما عدا...', e:'Everyone except...'},
    'الكل ما عدا': {g:'الكل ما عدا', e:'Everyone except'},
    'مختارين بس': {g:'ناس مختارين بس', e:'Only selected people'},
    'بنحفظ...': {g:'نحفظ...', e:'Saving...'},
    'تم حفظ الخصوصية ✅': {g:'انحفظت الخصوصية ✅', e:'Privacy saved'},
    'بنحمّل...': {g:'نحمّل...', e:'Loading...'},
    'لسه مفيش مستخدمين تانيين': {g:'ما فيه مستخدمين غيرك', e:'No other users yet'},
    'مكالمة جديدة': {g:'مكالمة جديدة', e:'New call'},
    'فايتة': {g:'فايتة', e:'Missed'},
    'القرآن الكريم': {g:'القرآن الكريم', e:'The Quran'},
    'التواشيح والابتهالات': {g:'التواشيح والابتهالات', e:'Chants and supplications'},
    'البودكاست': {g:'البودكاست', e:'Podcasts'},
    'إغلاق': {g:'إغلاق', e:'Close'},
    'قناة جديدة': {g:'قناة يديدة', e:'New channel'},
    'اسم القناة': {g:'اسم القناة', e:'Channel name'},
    'قناة عامة': {g:'قناة عامة', e:'Public channel'},
    'أي حد يقدر ينضم ويقرأ، والأدمن بس بينشر': {g:'أي أحد يقدر ينضم ويقرأ، والأدمن بس ينشر', e:'Anyone can join and read; only admins post'},
    'إنشاء القناة': {g:'إنشاء القناة', e:'Create channel'},
    'القناة اتعملت ✓': {g:'القناة انعملت ✓', e:'Channel created ✓'},
    'مش قادر أنشئ القناة': {g:'ما قدرت أنشئ القناة', e:'Could not create the channel'},
    'بتقرأ بس — الأدمن هو اللي بينشر في القناة': {g:'تقرأ بس — الأدمن هو اللي ينشر في القناة', e:'Read only — only admins post in this channel'},
    'انضم للقناة عشان تتابع المنشورات': {g:'انضم للقناة عشان تتابع المنشورات', e:'Join the channel to follow its posts'},
    'انضم': {g:'انضم', e:'Join'},
    'انضميت للقناة ✓': {g:'انضميت للقناة ✓', e:'Joined the channel ✓'},
    'مش قادر أنضم': {g:'ما قدرت أنضم', e:'Could not join'},
    'رسائل جديدة': {g:'رسايل جديدة', e:'New messages'},
    'كتمت حالة ': {g:'كتمت حالة ', e:'Status muted for '},
    'الكتم اتلغى': {g:'الكتم اتلغى', e:'Unmuted'},
    'دور في المحادثة': {g:'دوّر في المحادثة', e:'Search this chat'},
    'السابق': {g:'السابق', e:'Previous'},
    'التالي': {g:'التالي', e:'Next'},
    'الصوت في الأذن على الآيفون': {g:'الصوت في الأذن على الآيفون', e:'Earpiece audio on iPhone'},
    'الآيفون مش بيسمح للتطبيق يغيّر مسار الصوت لوحده في المكالمة. عشان تسمع في الأذن: افتح مركز التحكم (اسحب من أعلى يمين الشاشة) واختار مسار الصوت، أو وصّل سماعة سلك أو بلوتوث.': {g:'الآيفون ما يسمح للتطبيق يغيّر مسار الصوت بروحه في المكالمة. عشان تسمع في الأذن: افتح مركز التحكم (اسحب من أعلى يمين الشاشة) واختار مسار الصوت، أو وصّل سماعة سلك أو بلوتوث.', e:'iPhone does not let the app choose the audio route during a call. To hear through the earpiece: open Control Center (swipe down from the top-right) and pick the audio route, or connect a wired or Bluetooth headset.'},
    'الصوت على السماعة': {g:'الصوت على السماعة', e:'Audio on speaker'},
    'الصوت على الأذن': {g:'الصوت على الأذن', e:'Audio on earpiece'},
    'تمام': {g:'تمام', e:'Got it'},
    'عدّل اسمك': {g:'عدّل اسمك', e:'Edit your name'},
    'الاسم قصير': {g:'الاسم قصير', e:'That name is too short'},
    'الاسم طويل': {g:'الاسم طويل', e:'That name is too long'},
    'الاسم اتغير ✓': {g:'الاسم اتغير ✓', e:'Name updated ✓'},
    'مش قدرنا نحفظ، جرب تاني': {g:'ما قدرنا نحفظ، جرب مرة ثانية', e:'Could not save, try again'},
    'حفظ': {g:'حفظ', e:'Save'},
    '⚙️ إعدادات الإشعارات': {g:'⚙️ إعدادات الإشعارات', e:'⚙️ Notification settings'},
    'إعدادات الإشعارات': {g:'إعدادات الإشعارات', e:'Notification settings'},
    'إشعارات الرسايل': {g:'إشعارات الرسايل', e:'Message notifications'},
    'استلم إشعار لما تيجي رسالة': {g:'استلم إشعار لما تيجي رسالة', e:'Get notified when a message arrives'},
    'نغمة الإشعار': {g:'نغمة الإشعار', e:'Notification sound'},
    'صوت لما تيجي رسالة': {g:'صوت لما تيجي رسالة', e:'Play a sound for new messages'},
    'اهتزاز': {g:'اهتزاز', e:'Vibration'},
    'التليفون يهتز مع الإشعار': {g:'التليفون يهتز مع الإشعار', e:'Vibrate with the notification'},
    'معاينة نص الرسالة': {g:'معاينة نص الرسالة', e:'Message preview'},
    'ورّي نص الرسالة في الإشعار': {g:'ورّي نص الرسالة في الإشعار', e:'Show the message text in the notification'},
    'شغال': {g:'شغال', e:'On'},
    'مقفول': {g:'مقفول', e:'Off'},
    'رسالة جديدة': {g:'رسالة جديدة', e:'New message'},
    'مفيش نت — الرسالة هتتبعت لوحدها أول ما يرجع': {g:'ما فيه نت — الرسالة بتنبعث لحالها أول ما يرجع', e:'No connection — the message will send itself when you are back online'},
    'مفيش نت — هنبعت أول ما يرجع': {g:'ما فيه نت — بنبعث أول ما يرجع', e:'No connection — sending as soon as it is back'},
    'كل الرسايل المعلقة اتبعتت ✓': {g:'كل الرسايل المعلقة انبعثت ✓', e:'All queued messages sent ✓'},
    'مفيش مكالمات فايتة.': {g:'ما فيه مكالمات فايتة.', e:'No missed calls.'},
    'الشاشة': {g:'الشاشة', e:'Screen'},
    'إيقاف المشاركة': {g:'إيقاف المشاركة', e:'Stop sharing'},
    'بتشارك شاشتك دلوقتي': {g:'تشارك شاشتك الحين', e:'You are sharing your screen'},
    'المشاركة اتلغت أو مش مسموحة على الجهاز ده.': {g:'المشاركة اتلغت أو مو مسموحة على هالجهاز.', e:'Sharing was cancelled or is not allowed on this device.'},
    'مفيش مكالمة شغالة.': {g:'ما فيه مكالمة شغالة.', e:'No call in progress.'},
    'تصغير': {g:'تصغير', e:'Minimize'},
    'رجوع': {g:'رجوع', e:'Back'},
    'كتم إشعارات المحادثة': {g:'كتم إشعارات المحادثة', e:'Mute notifications'},
    'مكتوم': {g:'مكتوم', e:'Muted'},
    'شغال': {g:'شغال', e:'On'},
    'الإشعارات رجعت': {g:'الإشعارات رجعت', e:'Notifications back on'},
    'تم كتم المحادثة': {g:'انكتمت المحادثة', e:'Chat muted'},
    'بحث في المحادثة': {g:'بحث في المحادثة', e:'Search in chat'},
    'اكتب كلمة': {g:'اكتب كلمة', e:'Type a word'},
    'مفيش نتايج': {g:'ما فيه نتايج', e:'No results'},
    'الوسائط والملفات': {g:'الوسائط والملفات', e:'Media and files'},
    'لسه مفيش وسائط': {g:'ما فيه وسائط بعد', e:'No media yet'},
    'ملف': {g:'ملف', e:'File'},
    'الاستيكر مش راضي يفتح': {g:'الاستيكر ما ينفتح', e:'This sticker did not load'},
    'لسه مفيش مكالمات.': {g:'ما فيه مكالمات', e:'No calls yet.'},
    'افتح أي محادثة واضغط 📞 أو 📹': {g:'افتح محادثة واضغط 📞 أو 📹', e:'Open a chat and tap 📞 or 📹'},
    '— ويتشال بعد ٢٤ ساعة': {g:'— وينشال بعد ٢٤ ساعة', e:'— disappears after 24 hours'},
    '🔒 الخصوصية': {g:'🔒 الخصوصية', e:'🔒 Privacy'},
    'اختار محادثة عشان تبدأ': {g:'اختار محادثة عشان تبدي', e:'Pick a chat to start'},
    'رسايلك وصورك وفويس نوت في مكان واحد': {g:'رسايلك وصورك وفويس نوت في مكان واحد', e:'Your messages, photos and voice notes in one place'},
    '🌙 الوضع الليلي: شغال': {g:'🌙 الوضع الليلي: شغال', e:'🌙 Dark mode: on'},
    '🌙 الوضع الليلي: مقفول (دوس للتفعيل)': {g:'🌙 الوضع الليلي: مقفول', e:'🌙 Dark mode: off (tap to enable)'},
    '🔐 قفل بالبصمة: مقفول (دوس للتفعيل)': {g:'🔐 قفل بالبصمة: مقفول', e:'🔐 Fingerprint lock: off (tap to enable)'},
    '🔐 قفل بالبصمة: شغال': {g:'🔐 قفل بالبصمة: شغال', e:'🔐 Fingerprint lock: on'},
    '👑 المشرف — المسجلين': {g:'👑 المشرف — المسجلين', e:'👑 Admin — users'},
    'دوس تحميل عشان تشوف المسجلين': {g:'دوس تحميل عشان تشوف المسجلين', e:'Tap load to see the users'},
    'تحميل قائمة المسجلين': {g:'تحميل قائمة المسجلين', e:'Load user list'},
    'تم الإرسال ✓': {g:'تم الإرسال ✓', e:'Sent ✓'},
    'تم القراءة ✓✓': {g:'تم القراءة ✓✓', e:'Read ✓✓'},
    'اتسلمت ✓✓':     {g:'اتسلمت ✓✓', e:'Delivered ✓✓'},
    'تم التعديل': {g:'تم التعديل', e:'edited'},
    'النهاردة': {g:'اليوم', e:'Today'},
    'حظر الشخص ده': {g:'حظر الشخص', e:'Block this person'},
    'إلغاء الحظر': {g:'إلغاء الحظر', e:'Unblock'},
    'محظور': {g:'محظور', e:'Blocked'},
    'مسموح': {g:'مسموح', e:'Allowed'},
    'تم الحظر': {g:'انحظر', e:'Blocked'},
    'تم إلغاء الحظر': {g:'انلغى الحظر', e:'Unblocked'},
    'إنت حاظر الشخص ده، مش هتقدر تتبادلوا رسايل': {g:'إنت حاظر الشخص، ما تقدرون تتبادلون رسايل', e:'You blocked this person. You cannot message each other.'},
    'إبلاغ عن الشخص ده': {g:'إبلاغ عن الشخص', e:'Report this person'},
    'محتوى غير مناسب': {g:'محتوى غير مناسب', e:'Inappropriate content'},
    'إزعاج أو تحرش': {g:'إزعاج أو تحرش', e:'Harassment'},
    'سبام': {g:'سبام', e:'Spam'},
    'حساب مزيف': {g:'حساب مزيف', e:'Fake account'},
    'تفاصيل إضافية (اختياري)': {g:'تفاصيل إضافية (اختياري)', e:'More details (optional)'},
    'إرسال الإبلاغ': {g:'أرسل الإبلاغ', e:'Send report'},
    'بنرسل...': {g:'نرسل...', e:'Sending...'},
    'تم الإبلاغ، شكراً. هنراجع البلاغ': {g:'تم الإبلاغ، شكراً. بنراجع البلاغ', e:'Reported. Thank you, we will review it.'},
    'حصلت مشكلة': {g:'صارت مشكلة', e:'Something went wrong'},
    'سياسة الخصوصية': {g:'سياسة الخصوصية', e:'Privacy policy'},
    'تواصل معنا': {g:'تواصل معنا', e:'Contact us'},
    'حذف حسابي': {g:'احذف حسابي', e:'Delete my account'},
    'حذف حسابي نهائيًا': {g:'حذف الحساب نهائيًا', e:'Delete my account permanently'},
    'هيتشال حسابك ورسايلك وحالاتك واستيكراتك واشتراك الإشعارات. الخطوة دي مفيش رجوع فيها.': {g:'بينشال حسابك ورسايلك وحالاتك واستيكراتك واشتراك الإشعارات. الخطوة ما فيها رجوع.', e:'Your account, messages, statuses, stickers and push subscription are removed. This cannot be undone.'},
    'اكتب كلمة حذف للتأكيد': {g:'اكتب كلمة حذف للتأكيد', e:'Type "delete" to confirm'},
    'احذف حسابي': {g:'احذف حسابي', e:'Delete my account'},
    'بنحذف...': {g:'نحذف...', e:'Deleting...'},
    'اتحذف حسابك. شكراً إنك كنت معانا.': {g:'انحذف حسابك. شكراً إنك كنت معانا.', e:'Your account is deleted. Thanks for being with us.'},
    'حذف': {g:'حذف', e:'delete'},
    'ملصقاتنا':       {g:'ملصقاتنا', e:'Stickers'},
    'دور على GIF':    {g:'دوّر على GIF', e:'Search GIFs'},
    'مفيش نتايج':     {g:'ما فيه نتايج', e:'No results'},
    'المرفقات':       {g:'المرفقات', e:'Attachments'},
    'استطلاع':        {g:'استطلاع', e:'Poll'},
    'سؤال الاستطلاع': {g:'سؤال الاستطلاع', e:'Poll question'},
    'خيار':           {g:'خيار', e:'Option'},
    'اختيار متعدد':   {g:'اختيار متعدد', e:'Multiple choice'},
    'إنشاء الاستطلاع':{g:'إنشاء الاستطلاع', e:'Create poll'},
    'اكتب السؤال':    {g:'اكتب السؤال', e:'Write the question'},
    'اكتب خيارين على الأقل': {g:'اكتب خيارين على الأقل', e:'Write at least two options'},
    'بنحمّل الاستطلاع…': {g:'بنحمّل الاستطلاع…', e:'Loading poll...'},
    'صوت':            {g:'صوت', e:'votes'},
    'الاستطلاع اتعمل ✅': {g:'الاستطلاع اتعمل ✅', e:'Poll created'},
    'صور':            {g:'صور', e:'Photos'},
    'كاميرا':         {g:'كاميرا', e:'Camera'},
    'الموقع':         {g:'الموقع', e:'Location'},
    'جهة اتصال':      {g:'جهة اتصال', e:'Contact'},
    'مستند':          {g:'مستند', e:'Document'},
    'مجموعة جديدة':   {g:'مجموعة جديدة', e:'New group'},
    'اسم المجموعة':   {g:'اسم المجموعة', e:'Group name'},
    'اختار الأعضاء':  {g:'اختر الأعضاء', e:'Pick members'},
    'إنشاء':          {g:'إنشاء', e:'Create'},
    'أعضاء':          {g:'أعضاء', e:'members'},
    'مشرف':           {g:'مشرف', e:'admin'},
    'إضافة أعضاء':    {g:'إضافة أعضاء', e:'Add members'},
    'خروج من المجموعة': {g:'خروج من المجموعة', e:'Leave group'},
    'إزالة':          {g:'إزالة', e:'Remove'},
    'ابحث بالاسم أو @المستخدم': {g:'ابحث بالاسم أو @المستخدم', e:'Search by name or @username'},
    'مفيش حد بالاسم ده': {g:'ما فيه أحد بهالاسم', e:'No one found'}, 
    '✏️':             {g:'✏️', e:'✏️'},
    '🔔 تشغيل الإشعارات': {g:'🔔 تشغيل الإشعارات', e:'🔔 Enable notifications'},
    '🔔 الإشعارات شغالة على الجهاز ده': {g:'🔔 الإشعارات شغالة على هالجهاز', e:'🔔 Notifications on for this device'},
    '📲 ثبّت إيلاف شات على الشاشة الرئيسية': {g:'📲 ثبّت إيلاف شات على الشاشة الرئيسية', e:'📲 Add Elaf Chat to your home screen'},
    '🌙 الوضع الليلي': {g:'🌙 الوضع الليلي', e:'🌙 Dark mode'},
    '☀️ الوضع النهاري': {g:'☀️ الوضع النهاري', e:'☀️ Light mode'},
    '🔐 قفل بالبصمة: مقفول': {g:'🔐 قفل بالبصمة: مقفول', e:'🔐 Fingerprint lock: off'},
    '🔐 قفل بالبصمة: شغال': {g:'🔐 قفل بالبصمة: شغال', e:'🔐 Fingerprint lock: on'},
    '🎧 اسمع قرآن':   {g:'🎧 اسمع قرآن', e:'🎧 Listen to Quran'},
    '🎙 بودكاست مشهورين': {g:'🎙 بودكاست مشهورين', e:'🎙 Popular podcasts'},
    'قناة':            {g:'قناة', e:'Channel'},
    'عامة':            {g:'عامة', e:'Public'},
    'خاصة':            {g:'خاصة', e:'Private'},
    'إنت المشرف':      {g:'إنت المشرف', e:'You are admin'},
    'مغادرة القناة':   {g:'مغادرة القناة', e:'Leave channel'},
    'خرجت من القناة':  {g:'خرجت من القناة', e:'You left the channel'},
    'حذف القناة':      {g:'حذف القناة', e:'Delete channel'},
    'رابط دعوة':      {g:'رابط دعوة', e:'Invite link'},
    'رابط مكالمة':    {g:'رابط مكالمة', e:'Call link'},
    'رسالة مش اتبعتت': {g:'رسالة مش اتبعتت', e:'A message was not sent'},
    'لسه ما اتبعتتش':  {g:'لسه ما اتبعتتش', e:'Not sent yet'},
    'ابعت الرابط ده لأي حد عنده شات معاك، أول ما يفتحه يقدر يكلمك على طول.': {g:'ابعت الرابط ده لأي حد عنده شات معاك، أول ما يفتحه يقدر يكلمك على طول.', e:'Send this link to anyone you already have a chat with - they open it and can call you right away.'},
    'بيدعوك لمكالمة': {g:'بيدعوك لمكالمة', e:'is inviting you to a call'},
    'مكالمة صوت':     {g:'مكالمة صوت', e:'Voice call'},
    'مكالمة فيديو':   {g:'مكالمة فيديو', e:'Video call'},
    'الرابط ده مش لحسابك': {g:'الرابط ده مش لحسابك', e:'This call link is not for your account'},
    'أي حد يفتح الرابط ده يقدر ينضم. الرابط شغال 7 أيام.': {g:'أي حد يفتح الرابط ده يقدر ينضم. الرابط شغال 7 أيام.', e:'Anyone with this link can join. It works for 7 days.'},
    'انسخ الرابط':    {g:'انسخ الرابط', e:'Copy link'},
    'اتنسخ الرابط ✓': {g:'اتنسخ الرابط ✓', e:'Link copied ✓'},
    'انضم':           {g:'انضم', e:'Join'},
    'عضو':            {g:'عضو', e:'member'},
    'الرابط مش صحيح': {g:'الرابط مش صحيح', e:'That link is not valid'},
    'الرابط انتهى':   {g:'الرابط انتهى', e:'The link has expired'},
    'الرابط وصل لحد الاستخدامات': {g:'الرابط وصل لحد الاستخدامات', e:'The link has reached its use limit'},
    'انت مش عضو هنا': {g:'انت مش عضو هنا', e:'You are not a member here'},
    'انت مش مسموح تعمل رابط هنا': {g:'انت مش مسموح تعمل رابط هنا', e:'You are not allowed to create a link here'},
    'لازم تسجل دخول': {g:'لازم تسجل دخول', e:'Please sign in first'},
    'انضميت ✓':       {g:'انضميت ✓', e:'Joined ✓'},
    'حذف القناة نهائيًا؟': {g:'تحذف القناة نهائيًا؟', e:'Delete this channel permanently?'},
    'هيتحذف كل الكلام اللي فيها ومحدش هيعرف يرجعها.': {g:'هينحذف كل الكلام اللي فيها ومحدش هيعرف يرجعها.', e:'Everything in it gets deleted and cannot be recovered.'},
    'حذف نهائي':      {g:'احذف نهائي', e:'Delete permanently'},
    'إلغاء':          {g:'إلغاء', e:'Cancel'},
    'اتحذفت القناة':  {g:'انحذفت القناة', e:'Channel deleted'},
    '🎵 تواشيح وابتهالات': {g:'🎵 تواشيح وابتهالات', e:'🎵 Tawasheeh & chants'},
    '🎤 أغاني': {g:'🎤 أغاني', e:'🎤 Songs'},
    'أغاني': {g:'أغاني', e:'Songs'},
    'اكتب اسم المطرب أو الأغنية': {g:'اكتب اسم المطرب أو الأغنية', e:'Type an artist or song name'},
    'بحث': {g:'بحث', e:'Search'},
    'أشهر المطربين': {g:'أشهر المطربين', e:'Top artists'},
    'بيدوّر...': {g:'يدوّر...', e:'Searching...'},
    'مفيش نتايج، جرّب اسم تاني': {g:'ما فيه نتايج، جرّب اسم ثاني', e:'No results, try another name'},
    'مش قادر أجيب الأغاني دلوقتي، جرّب تاني': {g:'ما أقدر أجيب الأغاني الحين، جرّب مرة ثانية', e:'Could not load songs, try again'},
    'صوت فقط — الفيديو مخفي': {g:'صوت بس — الفيديو مخفي', e:'Audio only - video hidden'},
    'تواشيح':          {g:'تواشيح', e:'Tawasheeh'},
    '📷 غيّر صورتك':  {g:'📷 غيّر صورتك', e:'📷 Change your photo'},
    'خروج':           {g:'خروج', e:'Sign out'},
    'إيلاف نسخة تجريبية مجانية.': {g:'إيلاف نسخة تجريبية مجانية.', e:'Elaf is a free beta.'},
    'محادثاتك خاصة بينك وبين اللي بتكلمه.': {g:'محادثاتك خاصة بينك وبين اللي تكلّمه.', e:'Your chats stay between you and them.'},
    'اسمع قرآن':      {g:'اسمع قرآن', e:'Quran'},
    'السور':          {g:'السور', e:'Surahs'},
    'القرّاء':        {g:'القرّاء', e:'Reciters'},
    'بودكاست':        {g:'بودكاست', e:'Podcasts'},
    'القرآن الكريم كامل': {g:'القرآن الكريم كامل', e:'Full Quran'},
    'بيحمّل البودكاستات...': {g:'يتحمّل البودكاستات...', e:'Loading podcasts...'},
    'مش قادر أحمّل البودكاستات، جرّب تاني.': {g:'ما قدرت أحمّل البودكاستات، جرّب مرة ثانية.', e:'Could not load podcasts, try again.'},
    'بيحمّل الحلقات...': {g:'يتحمّل الحلقات...', e:'Loading episodes...'},
    'مفيش حلقات ظاهرة دلوقتي': {g:'ما فيه حلقات ظاهرة الحين', e:'No episodes right now'},
    'حلقة':           {g:'حلقة', e:'episodes'},
    'رد فعل':         {g:'رد فعل', e:'React'},
    'إقفال':          {g:'إقفال', e:'Hang up'},
    'الكاميرا':       {g:'الكاميرا', e:'Camera'},
    'سماعة':          {g:'سماعة', e:'Speaker'},
    'كتم الصوت':      {g:'كتم الصوت', e:'Mute'},
    'الصوت مقفول':    {g:'الصوت مقفول', e:'Muted'},
    'إلغاء':          {g:'إلغاء', e:'Cancel'},
    'بيتصل...':       {g:'يتصل...', e:'Calling...'},
    'مقفول — افتح بالبصمة': {g:'مقفول — افتح بالبصمة', e:'Locked. Open with fingerprint'},
    'استخدم كلمة السر': {g:'استخدم كلمة السر', e:'Use password'},
    'دوس في أي مكان عشان تقفل': {g:'دوس في أي مكان عشان تقفل', e:'Tap anywhere to close'},
    'تمام، فهمت':     {g:'تمام، فهمت', e:'Got it'},
    'عشان الإشعارات تشتغل على الآيفون 📲': {g:'عشان الإشعارات تشتغل على الآيفون 📲', e:'To get notifications on iPhone 📲'},
    '«إضافة إلى الشاشة الرئيسية»': {g:'«إضافة إلى الشاشة الرئيسية»', e:'"Add to Home Screen"'},
    'النهاردة': {g:'اليوم', e:'Today'},
    'امبارح': {g:'أمس', e:'Yesterday'},
    'تعذر تحميل مكتبة الشات. اتأكد من النت وجرب تاني.': {g:'تعذّر تحميل مكتبة الشات. تأكد من النت وجرّب مرة ثانية.', e:'Could not load the chat library. Check your connection and try again.'},
    'اعمل حسابي': {g:'سوّ حسابي', e:'Create my account'},
    'اسم المستخدم هو اللي الناس هتلاقيك بيه.': {g:'اسم المستخدم هو اللي الناس بتلقاك فيه.', e:'Your username is how people find you.'},
    'أول مرة؟ اضغط «حساب جديد».': {g:'أول مرة؟ اضغط «حساب جديد».', e:'First time? Tap "Sign up".'},
    'كلمة السر 3 حروف على الأقل، حروف وأرقام عادي.': {g:'كلمة السر ٣ حروف على الأقل، حروف وأرقام عادي.', e:'Password must be at least 3 characters.'},
    'الاسم ده متاخد، جرّب اسم تاني.': {g:'هذا الاسم مأخوذ، جرّب اسم ثاني.', e:'That username is taken, try another.'},
    'الحساب اتعمل. جرّب تدخل.': {g:'الحساب انسوى. جرّب تدخل.', e:'Account created. Try signing in.'},
    'حصلت مشكلة': {g:'صارت مشكلة', e:'Something went wrong'},
    'الاسم أو كلمة السر غلط.': {g:'الاسم أو كلمة السر غلط.', e:'Wrong username or password.'},
    'ابدأ الكلام': {g:'ابدأ الكلام', e:'Say hi'},
    '📷 صورة': {g:'📷 صورة', e:'📷 Photo'},
    '🎤 رسالة صوتية': {g:'🎤 رسالة صوتية', e:'🎤 Voice message'},
    '🎥 فيديو': {g:'🎥 فيديو', e:'🎥 Video'},
    'محادثة جماعية': {g:'محادثة جماعية', e:'Group chat'},
    'مش قادر أشغل الرسالة': {g:'ما أقدر أشغّل الرسالة', e:'Cannot play this message'},
    'مش اتبعتت:': {g:'ما انبعتت:', e:'Not sent:'},
    'الفيديو كبير. أقصى حجم ٢٤ ميجا.': {g:'الفيديو كبير. أقصى حجم ٢٤ ميجا.', e:'Video too large. Max 24 MB.'},
    'بنرفع الفيديو... ممكن ياخد شوية': {g:'نرفع الفيديو... ممكن ياخذ شوي', e:'Uploading video...'},
    'الفيديو مش اترفع:': {g:'الفيديو ما انرفع:', e:'Video upload failed:'},
    'بنرفع الصورة...': {g:'نرفع الصورة...', e:'Uploading photo...'},
    'الصورة مش اترفعت:': {g:'الصورة ما انرفعت:', e:'Photo upload failed:'},
    'التسجيل قصير جدًا': {g:'التسجيل قصير جدًا', e:'Recording too short'},
    'الفويس مش اترفع:': {g:'الفويس ما انرفع:', e:'Voice upload failed:'},
    'بنسجل... دوس تاني عشان تبعت': {g:'نسجّل... دوس مرة ثانية عشان ترسل', e:'Recording... tap again to send'},
    'محتاج إذن المايك': {g:'نحتاج إذن المايك', e:'Microphone permission needed'},
    'رسالة جديدة': {g:'رسالة جديدة', e:'New message'},
    '🎤 فويس': {g:'🎤 فويس', e:'🎤 Voice'},
    'فيه مكالمة شغالة دلوقتي': {g:'فيه مكالمة شغالة الحين', e:'A call is already running'},
    'المكالمات في المحادثات الفردية بس': {g:'المكالمات في المحادثات الفردية بس', e:'Calls work in one-to-one chats only'},
    'الكاميرا مش متاحة، هنكلم صوت بس.': {g:'الكاميرا ما هي متاحة، بنكلّم صوت بس.', e:'Camera unavailable, continuing with voice.'},
    'محتاج إذن المايك عشان تعمل مكالمة.': {g:'نحتاج إذن المايك عشان تسوي مكالمة.', e:'Microphone permission is needed to call.'},
    'الكاميرا مش متاحة، هترد صوت بس.': {g:'الكاميرا ما هي متاحة، بترد صوت بس.', e:'Camera unavailable, answering with voice.'},
    'مفيش كاميرا في المكالمة دي.': {g:'ما فيه كاميرا في هالمكالمة.', e:'No camera in this call.'},
    'الكاميرا مقفولة': {g:'الكاميرا مقفولة', e:'Camera off'},
    'جهازك مش بيسمح بالتبديل من المتصفح. استخدم زرار الصوت في التليفون.': {g:'جهازك ما يسمح بالتبديل من المتصفح. استخدم زر الصوت في الجوال.', e:'This device cannot switch from the browser. Use the phone volume button.'},
    'مفيش مخرج صوت تاني متاح على الجهاز ده.': {g:'ما فيه مخرج صوت ثاني على هالجهاز.', e:'No other audio output on this device.'},
    'أذن': {g:'أذن', e:'Ear'},
    'مش قادر أبدل مخرج الصوت على المتصفح ده.': {g:'ما أقدر أبدّل مخرج الصوت على هالمتصفح.', e:'Cannot switch audio output in this browser.'},
    'متصل مباشر': {g:'متصل مباشر', e:'Direct connection'},
    'الشبكة مش بتوصل مباشر — بنحدّث كل ١٠ ثواني': {g:'الشبكة ما توصل مباشر — نحدّث كل ١٠ ثواني', e:'Network cannot connect directly. Refreshing every 10s'},
    'لازم تسمح بالإشعارات من إعدادات المتصفح.': {g:'لازم تسمح بالإشعارات من إعدادات المتصفح.', e:'Allow notifications from your browser settings.'},
    'المتصفح ده مش بيدعم البصمة.': {g:'هالمتصفح ما يدعم البصمة.', e:'This browser does not support fingerprint.'},
    'الجهاز ده مفيهوش بصمة أو وش متاح للمتصفح.': {g:'هالجهاز ما فيه بصمة أو وجه متاح للمتصفح.', e:'No fingerprint or face available for the browser here.'},
    'تمام، البصمة اتفعّلت 🔐': {g:'تمام، البصمة اشتغلت 🔐', e:'Fingerprint lock is on 🔐'},
    'البصمة اتقفلت.': {g:'البصمة اتقفلت.', e:'Fingerprint lock is off.'},
    'ماحصلش تأكيد، جرب تاني.': {g:'ما صار تأكيد، جرّب مرة ثانية.', e:'No confirmation, try again.'},
    'البصمة مامشيتش. جرب تاني أو استخدم كلمة السر.': {g:'البصمة ما مشيت. جرّب مرة ثانية أو استخدم كلمة السر.', e:'Fingerprint failed. Try again or use your password.'},
    'بنرفع صورتك...': {g:'نرفع صورتك...', e:'Uploading your photo...'},
    'صورتك اتغيرت ✅': {g:'صورتك تغيّرت ✅', e:'Photo updated ✅'},
    'مش قادر أرفع الصورة:': {g:'ما أقدر أرفع الصورة:', e:'Could not upload the photo:'},
    'مكالمة فيديو داخلة...': {g:'مكالمة فيديو واردة...', e:'Incoming video call...'},
    'مكالمة صوتية داخلة...': {g:'مكالمة صوتية واردة...', e:'Incoming voice call...'},
    'بيتصل...': {g:'يتصل...', e:'Calling...'},
    'بيوصل...': {g:'يوصل...', e:'Connecting...'},
    'المكالمة شغالة': {g:'المكالمة شغالة', e:'Call in progress'},
    'مكالمة فيديو شغالة': {g:'مكالمة فيديو شغالة', e:'Video call in progress'},
    'رد فعل': {g:'رد فعل', e:'React'},
    'المكالمات': {g:'المكالمات', e:'Calls'},
    'الحالات': {g:'الحالات', e:'Status'},
    'انشر حالتك': {g:'انشر حالتك', e:'Post status'},
    'اكتب حالتك...': {g:'اكتب حالتك...', e:'Write a status...'},
    'حالتي': {g:'حالتي', e:'My status'},
    'شوهد بواسطة': {g:'شافوها', e:'Viewed by'},
    'رد': {g:'رد', e:'Reply'},
    'حذف المحادثة': {g:'حذف المحادثة', e:'Delete chat'},
    'حذف المحادثة؟': {g:'حذف المحادثة؟', e:'Delete chat?'},
    'اتشالت من عندك': {g:'انشالت من عندك', e:'Deleted from your side'},
    'مفيش مشاهدات لسه': {g:'ما فيه مشاهدات', e:'No views yet'},
    'اضغط عشان تنشر حالة': {g:'اضغط عشان تنشر حالة', e:'Tap to add a status'},
    'عرض المزيد': {g:'عرض المزيد', e:'View more'},
    'عرض أقل': {g:'عرض أقل', e:'Show less'},
    'الحالة اتمسحت': {g:'الحالة انمسحت', e:'Status deleted'},
    'اللغة':          {g:'اللغة', e:'Language'},
    'المؤرشفة': {g:'المؤرشفة', e:'Archived'},
    'الكل': {g:'الكل', e:'All'},
    'تحديد': {g:'تحديد', e:'Select'},
    'خلفية المحادثة': {g:'خلفية المحادثة', e:'Chat wallpaper'},
    'ثيم المحادثة': {g:'ثيم المحادثة', e:'Chat theme'},
    'رسالة مثبتة': {g:'رسالة مثبتة', e:'Pinned message'},
    'الرسائل المميزة': {g:'الرسائل المميزة', e:'Starred messages'},
    'تحديد رسائل': {g:'تحديد رسائل', e:'Select messages'},
    'توجيه': {g:'توجيه', e:'Forward'},
    'رجوع': {g:'رجوع', e:'Back'},
    'مرة واحدة': {g:'مرة واحدة', e:'View once'},
    'صورة تشوفها مرة واحدة': {g:'صورة تشوفها مرة واحدة', e:'Photo - view once'},
    'افتح الصورة مرة واحدة': {g:'افتح الصورة مرة واحدة', e:'Open photo (once)'},
    'الصورة اتفتحت واختفت': {g:'الصورة اتفتحت واختفت', e:'Photo opened and gone'},
    'الرسائل المؤقتة': {g:'الرسائل المؤقتة', e:'Disappearing messages'},
    'مقفلة': {g:'مقفلة', e:'Off'},
    '24 ساعة': {g:'24 ساعة', e:'24 hours'},
    '7 أيام': {g:'7 أيام', e:'7 days'},
    '90 يوم': {g:'90 يوم', e:'90 days'},
    'الرسائل المؤقتة اتفعّلت': {g:'الرسائل المؤقتة اتفعّلت', e:'Disappearing messages on'},
    'الرسائل المؤقتة اتقفلت': {g:'الرسائل المؤقتة اتقفلت', e:'Disappearing messages off'},
    'الرسائل الجديدة في المحادثة دي هتتشال بعد المدة اللي تختارها.': {g:'الرسائل الجديدة في المحادثة دي هتتشال بعد المدة اللي تختارها.', e:'New messages in this chat will be removed after the time you pick.'},
    'توجيه لـ': {g:'توجيه لـ', e:'Forward to'},
    'اتوجهت ✅': {g:'اتوجهت ✅', e:'Forwarded ✅'},
    'تم التوجيه': {g:'تم التوجيه', e:'Forwarded'},
    'حظر': {g:'حظر', e:'Block'},
    'إبلاغ': {g:'إبلاغ', e:'Report'},
    'حذف الطلب': {g:'حذف الطلب', e:'Delete request'},
    'خيارات الطلب': {g:'خيارات الطلب', e:'Request options'},
    'مرفق': {g:'مرفق', e:'Attachment'},
    'مفيش نتايج': {g:'مفيش نتايج', e:'No results'},
    'إعادة توجيه': {g:'إعادة توجيه', e:'Forward'},
    'إعادة توجيه إلى': {g:'إعادة توجيه إلى', e:'Forward to'},
    'ابدأ الكلام': {g:'ابدأ الكلام', e:'Start the chat'},
    'ملصق': {g:'ملصق', e:'Sticker'},
    'جهة اتصال': {g:'جهة اتصال', e:'Contact'},
    'رسالة صوتية': {g:'رسالة صوتية', e:'Voice message'},
    'مفيش نتايج': {g:'مفيش نتايج', e:'No results'},
    'مش قادر أوجّه': {g:'مش قادر أوجّه', e:'Could not forward'},
    'اكتب اسم': {g:'اكتب اسم', e:'Type a name'},
    'محدد': {g:'محدد', e:'selected'},
    'نسخ': {g:'نسخ', e:'Copy'},
    'نجمة': {g:'نجمة', e:'Star'},
    'اتنسخوا ✅': {g:'اتنسخوا ✅', e:'Copied ✅'},
    'اتميزوا بنجمة ⭐': {g:'اتميزوا بنجمة ⭐', e:'Starred ⭐'},
    'اتشالوا من عندك': {g:'اتشالوا من عندك', e:'Deleted for you'},
    'مش قادر أنسخ': {g:'مش قادر أنسخ', e:'Could not copy'},
    'مفيش رسائل مميزة لسه': {g:'مفيش رسائل مميزة لسه', e:'No starred messages yet'},
    'حذف من عندي': {g:'حذف من عندي', e:'Delete for me'},
    'اتشالت من عندك': {g:'اتشالت من عندك', e:'Deleted for you'},
    'بحمّل...': {g:'بحمّل...', e:'Loading...'},
    'تمييز بنجمة': {g:'تمييز بنجمة', e:'Star message'},
    'شيل النجمة': {g:'شيل النجمة', e:'Remove star'},
    'تثبيت في المحادثة': {g:'تثبيت في المحادثة', e:'Pin in chat'},
    'إلغاء التثبيت': {g:'إلغاء التثبيت', e:'Unpin'},
    'اتميزت بنجمة ⭐': {g:'اتميزت بنجمة ⭐', e:'Starred ⭐'},
    'النجمة اتشالت': {g:'النجمة اتشالت', e:'Star removed'},
    'اتثبتت في المحادثة 📌': {g:'اتثبتت في المحادثة 📌', e:'Pinned 📌'},
    'التثبيت اتشال': {g:'التثبيت اتشال', e:'Unpinned'},
    'الافتراضي': {g:'الافتراضي', e:'Default'},
    'أزرق': {g:'أزرق', e:'Blue'},
    'أخضر': {g:'أخضر', e:'Green'},
    'بنفسجي': {g:'بنفسجي', e:'Purple'},
    'برتقالي': {g:'برتقالي', e:'Orange'},
    'تركواز': {g:'تركواز', e:'Teal'},
    'اسم مخصص': {g:'اسم مخصص', e:'Custom name'},
    'بدون': {g:'بدون', e:'None'},
    'الاسم ده يظهر لك انت بس': {g:'الاسم ده يظهر لك انت بس', e:'This name is only visible to you'},
    'اكتب الاسم': {g:'اكتب الاسم', e:'Type the name'},
    'رجّع الشكل الافتراضي': {g:'رجّع الشكل الافتراضي', e:'Reset this chat look'},
    'الثيم اتغير': {g:'الثيم اتغير', e:'Theme updated'},
    'الشكل رجع زي الأول': {g:'الشكل رجع زي الأول', e:'Look reset'},
    'الاسم اتحفظ ✅': {g:'الاسم اتحفظ ✅', e:'Name saved ✅'},
    'الاسم اتشال': {g:'الاسم اتشال', e:'Name removed'},
    'تغيير صورة المجموعة': {g:'تغيير صورة المجموعة', e:'Change group photo'},
    'تغيير اسم المجموعة': {g:'تغيير اسم المجموعة', e:'Change group name'},
    'اسم المجموعة': {g:'اسم المجموعة', e:'Group name'},
    'حفظ': {g:'حفظ', e:'Save'},
    'الاسم فاضي': {g:'الاسم فاضي', e:'Name is empty'},
    'الاسم اتغير': {g:'الاسم اتغير', e:'Name updated'},
    'صورة المجموعة اتغيرت': {g:'صورة المجموعة اتغيرت', e:'Group photo updated'},
    'مش قادر أرفع الصورة': {g:'مش قادر أرفع الصورة', e:'Could not upload the photo'},
    'بنرفع الصورة...': {g:'بنرفع الصورة...', e:'Uploading the photo...'},
    'بنرفع الفيديو...': {g:'بنرفع الفيديو...', e:'Uploading the video...'},
    'اسحب عشان تلغي': {g:'اسحب عشان تلغي', e:'Slide to cancel'},
    'سيب عشان تلغي': {g:'سيب عشان تلغي', e:'Release to cancel'},
    'اتلغى التسجيل': {g:'اتلغى التسجيل', e:'Recording cancelled'},
    'طلبات الصداقة': {g:'طلبات الصداقة', e:'Friend requests'},
    'صديق': {g:'صديق', e:'Friend'},
    'مطلوب': {g:'مطلوب', e:'Requested'},
    'قبول': {g:'قبول', e:'Accept'},
    'رفض': {g:'رفض', e:'Decline'},
    'أذونات الشاشة الكاملة': {g:'أذونات الشاشة الكاملة', e:'Full-screen permissions'},
    'أذونات الرنين والشاشة الكاملة': {g:'أذونات الرنين والشاشة الكاملة', e:'Ring and full-screen permissions'},
    'إشعارات التطبيق': {g:'إشعارات التطبيق', e:'App notifications'},
    'فعّل الإشعارات عشان المكالمات ترن على الجهاز': {g:'فعّل الإشعارات عشان المكالمات ترن على الجهاز', e:'Turn on notifications so calls ring on this device'},
    'صوت جرس المنبه': {g:'صوت جرس المنبه', e:'Alarm volume'},
    'عشان المكالمة ترن وتفتح شاشة كاملة': {g:'عشان المكالمة ترن وتفتح شاشة كاملة', e:'So calls ring and open full screen'},
    'محتاجين إذن مرة واحدة بس من إعدادات الجهاز': {g:'محتاجين إذن مرة واحدة بس من إعدادات الجهاز', e:'One permission from the device settings, once'},
    'بعدين': {g:'بعدين', e:'Later'},
    'بيوصل... لحظة': {g:'بيوصل... لحظة', e:'Connecting, one moment'},
    'الطرف التاني رد صوت بس': {g:'الطرف التاني رد صوت بس', e:'The other side answered with voice only'},
    'المايك والكاميرا': {g:'المايك والكاميرا', e:'Microphone and camera'},
    'الشغل في الخلفية': {g:'الشغل في الخلفية', e:'Background operation'},
    'المايك مرفوض': {g:'المايك مرفوض', e:'Microphone is blocked'},
    'الوسائط للمشرفين بس': {g:'الوسائط للمشرفين بس', e:'Media: admins only'},
    'إيلاف كلاود': {g:'إيلاف كلاود', e:'Elaf Cloud'},
    'ارفع ملف': {g:'ارفع ملف', e:'Upload a file'},
    'مفيش ملفات لسه. ارفع أول ملف.': {g:'مفيش ملفات لسه. ارفع أول ملف.', e:'No files yet. Upload your first one.'},
    'أقصى حجم للملف ٢٥ ميجا': {g:'أقصى حجم للملف ٢٥ ميجا', e:'Maximum file size is 25 MB'},
    'مساحة إيلاف كلاود اتملت': {g:'مساحة إيلاف كلاود اتملت', e:'Elaf Cloud is full'},
    'اتحفظ في إيلاف كلاود': {g:'اتحفظ في إيلاف كلاود', e:'Saved to Elaf Cloud'},
    'مجلد جديد': {g:'مجلد جديد', e:'New folder'},
    'إنشاء': {g:'إنشاء', e:'Create'},
    'الكل': {g:'الكل', e:'All'},
    'نقل إلى': {g:'نقل إلى', e:'Move to'},
    'بدون مجلد': {g:'بدون مجلد', e:'No folder'},
    'اتنقل': {g:'اتنقل', e:'Moved'},
    'اتعمل المجلد': {g:'اتعمل المجلد', e:'Folder created'},
    'اتحذف المجلد': {g:'اتحذف المجلد', e:'Folder deleted'},
    'مفيش ملفات في المجلد ده': {g:'مفيش ملفات في المجلد ده', e:'No files in this folder'},
    'مش قادر أنقل الملف': {g:'مش قادر أنقل الملف', e:'Could not move the file'},
    'مش قادر أعمل المجلد: ': {g:'مش قادر أعمل المجلد: ', e:'Could not create the folder: '},
    'رابط مشاركة': {g:'رابط مشاركة', e:'Share link'},
    'الرابط بيقف لوحده بعد المدة اللي تختارها': {g:'الرابط بيقف لوحده بعد المدة اللي تختارها', e:'The link expires on its own after the period you choose'},
    'ساعة': {g:'ساعة', e:'1 hour'},
    '٢٤ ساعة': {g:'٢٤ ساعة', e:'24 hours'},
    '٧ أيام': {g:'٧ أيام', e:'7 days'},
    'انسخ الرابط': {g:'انسخ الرابط', e:'Copy link'},
    'اتنسخ ✅': {g:'اتنسخ ✅', e:'Copied'},
    'مش قادر أعمل الرابط': {g:'مش قادر أعمل الرابط', e:'Could not create the link'},
    'بنجهّز الرابط...': {g:'بنجهّز الرابط...', e:'Preparing the link...'},
    'إغلاق': {g:'إغلاق', e:'Close'},
    'مش قادر أفتح الملف': {g:'مش قادر أفتح الملف', e:'Cannot open the file'},
    '📷 صورة': {g:'📷 صورة', e:'📷 Photo'},
    '🎬 فيديو': {g:'🎬 فيديو', e:'🎬 Video'},
    'سجّل': {g:'سجّل', e:'Record'},
    'إيقاف': {g:'إيقاف', e:'Stop'},
    'التسجيل مش متاح على الجهاز ده': {g:'التسجيل مش متاح على الجهاز ده', e:'Recording is not available on this device'},
    'التسجيل فاضي، جرّب تاني': {g:'التسجيل فاضي، جرّب تاني', e:'The recording came out empty, try again'},
    'الوسائط بقت للمشرفين بس': {g:'الوسائط بقت للمشرفين بس', e:'Media is now admins only'},
    'الكل يقدر يبعت وسائط': {g:'الكل يقدر يبعت وسائط', e:'Everyone can send media again'},
    'على راحتك شوية — بعت رسايل كتير في وقت قصير': {g:'على راحتك شوية — بعت رسايل كتير في وقت قصير', e:'Slow down a little, you sent a lot of messages quickly'},
    'المشرف قافل الوسائط في المجموعة دي': {g:'المشرف قافل الوسائط في المجموعة دي', e:'The admin turned media off in this group'},
    'عشان ترد على المكالمة، اسمح للميكروفون من إعدادات التطبيق وبعدين ارجع ودوس رد.': {g:'عشان ترد على المكالمة، اسمح للميكروفون من إعدادات التطبيق وبعدين ارجع ودوس رد.', e:'To answer, allow the microphone in the app settings, then come back and tap answer.'},
    'افتح إعدادات التطبيق': {g:'افتح إعدادات التطبيق', e:'Open app settings'},
    'محتاج إذن المايك عشان ترد. اسمح للمايك من إعدادات التطبيق وبعدين دوس رد.': {g:'محتاج إذن المايك عشان ترد. اسمح للمايك من إعدادات التطبيق وبعدين دوس رد.', e:'Microphone permission is needed to answer. Allow it in the app settings, then tap answer again.'},
    'الظهور فوق التطبيقات': {g:'الظهور فوق التطبيقات', e:'Display over other apps'},
    'إشعارات ملء الشاشة': {g:'إشعارات ملء الشاشة', e:'Full-screen notifications'},
    'فتح الإعدادات': {g:'فتح الإعدادات', e:'Open settings'},
    'رد صوت بس': {g:'رد صوت بس', e:'Answer voice only'},
    'سجل المكالمات': {g:'سجل المكالمات', e:'Call log'},
    'أرشفة': {g:'أرشفة', e:'Archive'},
    'كتم': {g:'كتم', e:'Mute'},
    'سجل الأخطاء': {g:'سجل الأخطاء', e:'Error log'},
    'الرسايل المثبتة': {g:'الرسايل المثبتة', e:'Pinned messages'},
    'عضو خرج أو اتشال': {g:'عضو خرج أو انشال', e:'A member left or was removed'},
    'قفّل المشرفين فقط': {g:'قفّل المشرفين فقط', e:'Turned off admins-only'},
    'فعّل المشرفين فقط': {g:'فعّل المشرفين فقط', e:'Turned on admins-only'},
    'غيّر رسالة الترحيب': {g:'غيّر رسالة الترحيب', e:'Changed the welcome message'},
    'مفيش إجراءات لسه': {g:'ما فيه إجراءات لسه', e:'No actions yet'},
    'سجل الإجراءات': {g:'سجل الإجراءات', e:'Admin log'},
    'مناسبات المجموعة': {g:'مناسبات المجموعة', e:'Group events'},
    'مناسبة جديدة': {g:'مناسبة جديدة', e:'New event'},
    'اسم المناسبة': {g:'اسم المناسبة', e:'Event name'},
    'تفاصيل (اختياري)': {g:'تفاصيل (اختياري)', e:'Details (optional)'},
    'حفظ المناسبة': {g:'احفظ المناسبة', e:'Save event'},
    'مفيش مناسبات لسه': {g:'ما فيه مناسبات لسه', e:'No events yet'},
    'مناسبة جديدة: {text}': {g:'مناسبة جديدة: {text}', e:'New event: {text}'},
    'المناسبة اتضافت': {g:'المناسبة اتضافت', e:'Event added'},
    'المناسبة اتمسحت': {g:'المناسبة اتمسحت', e:'Event deleted'},
    'حذف المناسبة': {g:'حذف المناسبة', e:'Delete event'},
    'تحب تمسح المناسبة دي؟': {g:'تحب تمسح المناسبة دي؟', e:'Delete this event?'},
    'مش مسموح تحذف المناسبة دي': {g:'مش مسموح تحذف المناسبة دي', e:'You cannot delete this event'},
    'اكتب اسم المناسبة': {g:'اكتب اسم المناسبة', e:'Enter the event name'},
    'اختار التاريخ والوقت': {g:'اختار التاريخ والوقت', e:'Pick a date and time'},
    'مفيش رسايل مثبتة': {g:'ما فيه رسايل مثبتة', e:'No pinned messages'},
    'أضف': {g:'أضف', e:'Add'},
    'مفيش طلبات': {g:'مفيش طلبات', e:'No requests'},
    'إغلاق': {g:'إغلاق', e:'Close'},
    'بقيتوا أصدقاء': {g:'بقيتوا أصدقاء', e:'You are friends now'},
    'اتبعت طلب صداقة': {g:'اتبعت طلب صداقة', e:'Friend request sent'},
    'اترفض الطلب': {g:'اترفض الطلب', e:'Request declined'},
    'طلبات المراسلة': {g:'طلبات المراسلة', e:'Message requests'},
    'حذف': {g:'حذف', e:'Delete'},
    'اتقبلت المحادثة': {g:'اتقبلت المحادثة', e:'Request accepted'},
    'اتشالت': {g:'اتشالت', e:'Removed'},
    'الناس اللي مش أصدقاء بيوصلوا هنا الأول. لما تقبل، المحادثة تروح للقائمة.': {g:'الناس اللي مش أصدقاء بيوصلوا هنا الأول. لما تقبل، المحادثة تروح للقائمة.', e:'Messages from people who are not your friends arrive here first. Accept to move the chat to your list.'},
    'استمع': {g:'استمع', e:'Listen'},
    'المزيد': {g:'المزيد', e:'More'},
    'تحديد محادثات': {g:'تحديد محادثات', e:'Select chats'},
    'اسمع قرآن': {g:'اسمع قرآن', e:'Quran'},
    'بودكاست': {g:'بودكاست', e:'Podcasts'},
    'مسودة': {g:'مسودة', e:'Draft'},
    'الأمان والحساب': {g:'الأمان والحساب', e:'Security & account'},
    '🔐 الأمان والحساب': {g:'🔐 الأمان والحساب', e:'🔐 Security & account'},
    'نسيت كلمة السر؟': {g:'نسيت كلمة السر؟', e:'Forgot password?'},
    'تغيير كلمة المرور': {g:'تغيير كلمة المرور', e:'Change password'},
    'كلمة المرور الجديدة': {g:'كلمة المرور الجديدة', e:'New password'},
    'تأكيد كلمة المرور': {g:'تأكيد كلمة المرور', e:'Confirm password'},
    'حفظ كلمة المرور': {g:'حفظ كلمة المرور', e:'Save password'},
    '٦ حروف أو أكتر أحسن': {g:'٦ حروف أو أكتر أحسن', e:'6 characters or more is better'},
    'ضعيفة': {g:'ضعيفة', e:'Weak'},
    'متوسطة': {g:'متوسطة', e:'Fair'},
    'كويسة': {g:'كويسة', e:'Good'},
    'قوية': {g:'قوية', e:'Strong'},
    'كلمة المرور قصيرة': {g:'كلمة المرور قصيرة', e:'Password is too short'},
    'كلمتين المرور مش زي بعض': {g:'كلمتين المرور مش زي بعض', e:'Passwords do not match'},
    'كلمة المرور اتغيرت': {g:'كلمة المرور اتغيرت', e:'Password changed'},
    'بريد الاسترداد': {g:'بريد الاسترداد', e:'Recovery email'},
    'بنحفظه عشان نرجّع حسابك لو نسيت كلمة المرور.': {g:'بنحفظه عشان نرجّع حسابك لو نسيت كلمة المرور.', e:'Saved so you can recover your account if you forget your password.'},
    'حفظ البريد': {g:'حفظ البريد', e:'Save email'},
    'البريد مش صح': {g:'البريد مش صح', e:'That email does not look right'},
    'بريد الاسترداد اتحفظ': {g:'بريد الاسترداد اتحفظ', e:'Recovery email saved'},
    'التحقق بخطوتين': {g:'التحقق بخطوتين', e:'Two-step verification'},
    'أضف طبقة حماية تانية بحساب مصادقة.': {g:'أضف طبقة حماية تانية بحساب مصادقة.', e:'Add a second layer with an authenticator app.'},
    'تشغيل التحقق بخطوتين': {g:'تشغيل التحقق بخطوتين', e:'Turn on two-step verification'},
    'مفعّل ✅': {g:'مفعّل ✅', e:'Enabled ✅'},
    'إيقاف التحقق': {g:'إيقاف التحقق', e:'Turn off'},
    'اتوقف التحقق': {g:'اتوقف التحقق', e:'Two-step verification turned off'},
    'التحقق اتفعّل': {g:'التحقق اتفعّل', e:'Two-step verification is on'},
    'افتح تطبيق المصادقة (Google Authenticator) وأضف المفتاح ده:': {g:'افتح تطبيق المصادقة وأضف المفتاح ده:', e:'Open your authenticator app and add this key:'},
    'تأكيد': {g:'تأكيد', e:'Confirm'},
    'التحقق بخطوتين مش متاح دلوقتي': {g:'التحقق بخطوتين مش متاح دلوقتي', e:'Two-step verification is not available right now'},
    'الأجهزة': {g:'الأجهزة', e:'Devices'},
    'اخرج من الأجهزة التانية': {g:'اخرج من الأجهزة التانية', e:'Sign out other devices'},
    'اتقفلت الأجهزة التانية': {g:'اتقفلت الأجهزة التانية', e:'Other devices were signed out'},
    'جهات اتصالي فقط': {g:'جهات اتصالي فقط', e:'My contacts only'},
    'جهات اتصالي ما عدا...': {g:'جهات اتصالي ما عدا...', e:'My contacts except...'},
    'جهات اتصالي ما عدا': {g:'جهات اتصالي ما عدا', e:'My contacts except'},
    'كل الناس': {g:'كل الناس', e:'Everyone'},
    'لسه مفيش أصدقاء — ضيف حد من صفحة الأشخاص': {g:'لسه مفيش أصدقاء — ضيف حد من صفحة الأشخاص', e:'No friends yet — add someone from the People tab'},
    'المكالمات للأصدقاء بس — ابعت طلب صداقة الأول': {g:'المكالمات للأصدقاء بس — ابعت طلب صداقة الأول', e:'Calls are for friends only — send a friend request first'},
    '{by} ضاف {name}': {g:'{by} ضاف {name}', e:'{by} added {name}'},
    '{name} انضم للمجموعة': {g:'{name} انضم للمجموعة', e:'{name} joined the group'},
    '{name} خرج من المجموعة': {g:'{name} خرج من المجموعة', e:'{name} left the group'},
    'الاسم اتغير لـ {text}': {g:'الاسم اتغير لـ {text}', e:'Name changed to {text}'},
    'التسجيل قصير جدًا': {g:'التسجيل قصير جدًا', e:'Recording too short'},
    'الفويس مش اترفع': {g:'الفويس مش اترفع', e:'Voice note upload failed'},
    'الفيديو أقصى ٣٠ ثانية': {g:'الفيديو أقصى ٣٠ ثانية', e:'Videos up to 30 seconds'},
    'الفيديو كبير أوي (أقصى ٤٠ ميجا)': {g:'الفيديو كبير أوي (أقصى ٤٠ ميجا)', e:'Video too large (40 MB max)'},
    'مش قادر أقرا الفيديو': {g:'مش قادر أقرا الفيديو', e:'Could not read the video'},
    'مش قادر أرفع الفيديو': {g:'مش قادر أرفع الفيديو', e:'Could not upload the video'},
    'الخلفية اتغيرت': {g:'الخلفية اتغيرت', e:'Wallpaper changed'},
    'الخلفية اتشالت': {g:'الخلفية اتشالت', e:'Wallpaper removed'},
    'غير المقروءة': {g:'غير المقروءة', e:'Unread'},
    'المفضلة': {g:'المفضلة', e:'Favourites'},
    'المجموعات': {g:'المجموعات', e:'Groups'},
    '🔵 تعليم كغير مقروء': {g:'🔵 علّمها كغير مقروءة', e:'🔵 Mark as unread'},
    '📥 أرشفة المحادثة': {g:'📥 أرشفة المحادثة', e:'📥 Archive chat'},
    '📥 إلغاء الأرشفة': {g:'📥 إلغاء الأرشفة', e:'📥 Unarchive chat'},
    'اتعلمت كغير مقروء': {g:'اتعلمت كغير مقروءة', e:'Marked as unread'},
    'اتأرشفت': {g:'اتأرشفت', e:'Archived'},
    'رجعت للقائمة': {g:'رجعت للقائمة', e:'Back in your list'},
    'الحساب': {g:'الحساب', e:'Account'},
    'الإشعارات والمظهر': {g:'الإشعارات والمظهر', e:'Notifications & appearance'},
    'الخصوصية والأمان': {g:'الخصوصية والأمان', e:'Privacy & security'},
    'استعادة كلمة السر': {g:'استعادة كلمة السر', e:'Reset password'},
    'اكتب اسم المستخدم، وهنبعت كود على بريد الاسترداد المسجل.': {g:'اكتب اسم المستخدم، وهنبعت كود على بريد الاسترداد المسجل.', e:'Enter your username and we will email a code to your saved recovery address.'},
    'اسم المستخدم': {g:'اسم المستخدم', e:'Username'},
    'ابعت الكود': {g:'ابعت الكود', e:'Send code'},
    'الكود ٦ أرقام': {g:'الكود ٦ أرقام', e:'6-digit code'},
    'كلمة السر الجديدة': {g:'كلمة السر الجديدة', e:'New password'},
    'غيّر كلمة السر': {g:'غيّر كلمة السر', e:'Change password'},
    'اكتب اسم المستخدم': {g:'اكتب اسم المستخدم', e:'Enter your username'},
    'حصلت مشكلة، جرّب تاني': {g:'حصلت مشكلة، جرّب تاني', e:'Something went wrong, try again'},
    'الحساب ده مفيهوش بريد استرداد موثّق. سجّل دخولك وأضف بريد من الأمان والحساب.': {g:'الحساب ده مفيهوش بريد استرداد موثّق. سجّل دخولك وأضف بريد من الأمان والحساب.', e:'This account has no verified recovery email. Sign in and add one from Security & account.'},
    'بعتنالك كود على بريد الاسترداد': {g:'بعتنالك كود على بريد الاسترداد', e:'We emailed a code to your recovery address'},
    'كلمة السر ٣ حروف على الأقل': {g:'كلمة السر ٣ حروف على الأقل', e:'Password must be at least 3 characters'},
    'الكود غلط': {g:'الكود غلط', e:'Wrong code'},
    'الكود انتهت صلاحيته': {g:'الكود انتهت صلاحيته', e:'That code expired'},
    'مش عارفين نغيّرها. جرّب تاني.': {g:'مش عارفين نغيّرها. جرّب تاني.', e:'We could not change it. Try again.'},
    'اتغيرت. ادخل بكلمة السر الجديدة': {g:'اتغيرت. ادخل بكلمة السر الجديدة', e:'Changed. Sign in with your new password'},
    'بعتنالك كود على البريد. اكتبه هنا:': {g:'بعتنالك كود على البريد. اكتبه هنا:', e:'We emailed you a code. Enter it here:'},
    'تأكيد البريد': {g:'تأكيد البريد', e:'Confirm email'},
    'الكود مش صح أو انتهى': {g:'الكود مش صح أو انتهى', e:'Code is wrong or expired'},
    'البريد اتأكد': {g:'البريد اتأكد', e:'Email confirmed'},
    'التحقق بخطوتين': {g:'التحقق بخطوتين', e:'Two-step verification'},
    'اكتب الكود من تطبيق المصادقة.': {g:'اكتب الكود من تطبيق المصادقة.', e:'Enter the code from your authenticator app.'},
    'تأكيد': {g:'تأكيد', e:'Confirm'},
    'بعتنالك كود على': {g:'بعتنالك كود على', e:'We sent a code to'},
    'نوتتك': {g:'نوتتك', e:'Your note'},
    'تظهر فوق صورتك لأصحابك لمدة ٢٤ ساعة': {g:'تظهر فوق صورتك لأصحابك لمدة ٢٤ ساعة', e:'Shows above your photo to your friends for 24 hours'},
    'حفظ النوتة': {g:'حفظ النوتة', e:'Save note'},
    'مسح النوتة': {g:'مسح النوتة', e:'Clear note'},
    'اتحفظت النوتة': {g:'اتحفظت النوتة', e:'Note saved'},
    'اتمسحت النوتة': {g:'اتمسحت النوتة', e:'Note cleared'}
  };
  var PH = {
    'اكتب رسالة...': {g:'اكتب رسالة...', e:'Type a message...'},
    'دور في محادثاتك': {g:'دوّر في محادثاتك', e:'Search your chats'},
    'اكتب اسم مستخدم': {g:'اكتب اسم مستخدم', e:'Search username'},
    'اسم المستخدم (بالإنجليزي)': {g:'اسم المستخدم (بالإنجليزي)', e:'Username (English)'},
    'الاسم اللي هيظهر للناس': {g:'الاسم اللي يظهر للناس', e:'Display name'},
    'كلمة السر': {g:'كلمة السر', e:'Password'},
    '3 حروف على الأقل': {g:'٣ حروف على الأقل', e:'At least 3 characters'},
    'إيلاف': {g:'إيلاف', e:'Elaf'},
    'elaf_2026': {g:'elaf_2026', e:'elaf_2026'},
    'رد': {g:'رد', e:'Reply'},
    'رقم الموبايل بيشتغل كاسم دخول بس، من غير تأكيد SMS — للاستعادة والكود استخدم بريد': {g:'رقم الجوال يشتغل كاسم دخول فقط، بدون تأكيد SMS — للاستعادة والكود استخدم بريد', e:'A phone number works as a sign-in name only, with no SMS verification - use an email for recovery and codes'},
    'الحساب اتعمل — رقم الموبايل مش متأكد إنه بتاعك. ضيف بريد من «الأمان والحساب» عشان استعادة الحساب والكود.': {g:'الحساب انشأ — رقم الجوال ما هو متأكد إنه لك. ضف بريد من «الأمان والحساب» عشان استعادة الحساب والكود.', e:'Account created - the phone number is not verified as yours. Add an email from Security & account for recovery and codes.'},
    'صلاحية الرابط': {g:'صلاحية الرابط', e:'Link validity'},
    'عدد الاستخدامات': {g:'عدد الاستخدامات', e:'Number of uses'},
    'يوم واحد': {g:'يوم واحد', e:'1 day'},
    '٧ أيام': {g:'٧ أيام', e:'7 days'},
    '٣٠ يوم': {g:'٣٠ يوم', e:'30 days'},
    'بلا حد': {g:'بلا حد', e:'Unlimited'},
    'استخدام واحد': {g:'استخدام واحد', e:'Single use'},
    '٥ استخدامات': {g:'٥ استخدامات', e:'5 uses'},
    '١٠ استخدامات': {g:'١٠ استخدامات', e:'10 uses'},
    'اعمل رابط جديد بالاختيارات دي': {g:'اعمل رابط جديد بالاختيارات دي', e:'Create a new link with these choices'},
    'أي حد يفتح الرابط ده يقدر ينضم.': {g:'أي حد يفتح الرابط هذا يقدر ينضم.', e:'Anyone with this link can join.'},
    'رابط جديد جاهز ✓': {g:'رابط جديد جاهز ✓', e:'New link ready ✓'}
  };
  var SKIP = {SCRIPT:1, STYLE:1, TEXTAREA:1, INPUT:1, NOSCRIPT:1};
  var lang = 'ar';
  try{ lang = localStorage.getItem('elaf_lang') || 'ar'; }catch(e){}
  if(lang === 'g'){ lang = 'ar'; try{ localStorage.setItem('elaf_lang','ar'); }catch(e){} }

  function pick(map, key){
    var v = map[key];
    if(!v) return null;
    if(lang === 'en') return v.e;
    return null;
  }
  var ORIG = new WeakMap(), ORIGPH = new WeakMap();
  function walk(node){
    if(node.nodeType === 3){
      var p = node.parentNode;
      if(!p || SKIP[p.nodeName]) return;
      if(p.closest && p.closest('#msgs')) return;
      if(!ORIG.has(node)) ORIG.set(node, node.nodeValue);
      var raw = ORIG.get(node);
      var t = raw.trim();
      if(!t) return;
      var out = pick(L, t);
      node.nodeValue = out ? raw.replace(t, out) : raw;
      return;
    }
    if(node.nodeType === 1){
      if(node.nodeName === 'INPUT' || node.nodeName === 'TEXTAREA'){
        var iph = node.getAttribute && node.getAttribute('placeholder');
        if(iph){
          if(!ORIGPH.has(node)) ORIGPH.set(node, iph);
          var ibase = ORIGPH.get(node);
          var inp = pick(PH, ibase.trim());
          node.setAttribute('placeholder', inp || ibase);
        }
        return;
      }
      if(SKIP[node.nodeName]) return;
      if(node.id === 'msgs') return;
      var ph = node.getAttribute && node.getAttribute('placeholder');
      if(ph){
        if(!ORIGPH.has(node)) ORIGPH.set(node, ph);
        var base = ORIGPH.get(node);
        var np = pick(PH, base.trim());
        node.setAttribute('placeholder', np || base);
      }
      for(var i=0;i<node.childNodes.length;i++) walk(node.childNodes[i]);
    }
  }
  function apply(){
    if(!document.body) return;
    var root = document.getElementById('app') || document.body;
    walk(root);
    document.documentElement.lang = (lang === 'en') ? 'en' : 'ar';
    document.documentElement.dir = (lang === 'en') ? 'ltr' : 'rtl';
    try{ if(document.body) document.body.style.direction = (lang === 'en') ? 'ltr' : 'rtl'; }catch(e){}
  }
  var t=null;
  function applySoon(){ if(t) clearTimeout(t); t=setTimeout(apply,120); }
  function setLang(l){
    lang = l;
    try{ localStorage.setItem('elaf_lang', l); }catch(e){}
    // reset to source strings before re-applying: simplest is a full re-render of static parts
    apply(); paintPicker();
  }
  function paintPicker(){
    document.querySelectorAll('[data-lang]').forEach(function(b){
      var on = b.getAttribute('data-lang') === lang;
      b.style.background = on ? 'linear-gradient(95deg,var(--pink),var(--pink2))' : 'rgba(140,140,160,.18)';
      b.style.color = on ? '#fff' : 'var(--ink)';
      b.style.opacity = '1';
    });
  }
  document.addEventListener('DOMContentLoaded', function(){
    apply();
    paintPicker();
    document.querySelectorAll('[data-lang]').forEach(function(b){
      b.onclick = function(){ setLang(b.getAttribute('data-lang')); };
    });
    try{
      new MutationObserver(function(){ applySoon(); }).observe(document.body, {childList:true, subtree:true});
    }catch(e){}
  });
  window.elafSetLang = setLang;
  window.elafT = function(text){ try{ return pick(L, String(text).trim()) || text; }catch(e){ return text; } };
})();
