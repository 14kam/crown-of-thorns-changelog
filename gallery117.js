(()=>{
 const copy={
 ru:'Снимки игры|Добавить через GitHub ↗|Выберите файлы PNG, JPG или WebP и подтвердите изменения. Публиковать могут только редакторы.|Снимков пока нет.|Загрузка…|Не удалось загрузить галерею.|Обновить|Закрыть|Назад|Далее',
 zh:'游戏截图|通过GitHub添加截图 ↗|选择PNG、JPG或WebP文件并提交更改。仅编辑者可发布。|暂无截图。|正在加载…|无法加载图库。|刷新|关闭|上一张|下一张',
 pl:'Galeria z gry|Dodaj zrzuty przez GitHub ↗|Wybierz pliki PNG, JPG lub WebP i zatwierdź zmiany w repozytorium. Publikować mogą tylko redaktorzy.|Brak opublikowanych zrzutów.|Wczytywanie…|Nie udało się wczytać galerii.|Odśwież|Zamknij|Poprzedni|Następny',
 en:'Game screenshots|Add screenshots via GitHub ↗|Select PNG, JPG or WebP files and commit the changes. Only editors can publish.|No screenshots published yet.|Loading…|Could not load the gallery.|Refresh|Close|Previous|Next',
 de:'Spielgalerie|Bilder über GitHub hinzufügen ↗|PNG-, JPG- oder WebP-Dateien wählen und Änderungen bestätigen. Nur Redakteure können veröffentlichen.|Noch keine Bilder veröffentlicht.|Lädt…|Galerie konnte nicht geladen werden.|Aktualisieren|Schließen|Zurück|Weiter',
 fr:'Galerie du jeu|Ajouter des captures via GitHub ↗|Choisissez des fichiers PNG, JPG ou WebP et validez les modifications. Publication réservée aux rédacteurs.|Aucune capture publiée.|Chargement…|Impossible de charger la galerie.|Actualiser|Fermer|Précédente|Suivante',
 es:'Galería del juego|Añadir capturas mediante GitHub ↗|Selecciona archivos PNG, JPG o WebP y confirma los cambios. Solo los editores pueden publicar.|Aún no hay capturas publicadas.|Cargando…|No se pudo cargar la galería.|Actualizar|Cerrar|Anterior|Siguiente',
 it:'Galleria di gioco|Aggiungi immagini tramite GitHub ↗|Seleziona file PNG, JPG o WebP e conferma le modifiche. Solo i redattori possono pubblicare.|Nessuna immagine pubblicata.|Caricamento…|Impossibile caricare la galleria.|Aggiorna|Chiudi|Precedente|Successiva'}
 const root=document.getElementById('gallery'),repo='14kam/crown-of-thorns-changelog'
 root.innerHTML=`<style>
 #gallery{margin:12px 0 22px;scroll-margin-top:100px;border-block:1px solid #85694377;padding:10px 0}
 #gallery [hidden]{display:none!important}
 #gallery button,#gallery a{cursor:pointer;color:#ebca91;background:#231c15;border:1px solid #92754c;padding:9px 13px;border-radius:4px;font:inherit;display:inline-block}
 #gallery button:hover,#gallery a:hover{border-color:#ffe2b0}
 #gallery [aria-expanded]{width:100%;text-align:left;background:linear-gradient(100deg,#382819,#181612)}
 #gallery [aria-expanded]:after{content:'＋';float:right}
 #gallery [aria-expanded=true]:after{content:'−'}
 #gallery p{margin:10px 0;font-size:.94rem}
 #gallery .frames{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(215px,100%),1fr));gap:10px;margin:14px 0}
 #gallery .frames button{padding:0;overflow:hidden}
 #gallery .frames img{display:block;width:100%;aspect-ratio:16/10;object-fit:cover}
 #gallery dialog{max-width:96vw;max-height:94dvh;background:#13110f;color:#edd3a8;border:1px solid #99744c;text-align:center;padding:8px}
 #gallery dialog::backdrop{background:#070604e8}
 #gallery dialog img{display:block;max-width:90vw;max-height:77dvh;object-fit:contain;margin:0 auto 8px}
 </style><button aria-expanded="false" aria-controls="album117"></button><div hidden id="album117"><div class="frames"></div><p role="status"></p><button></button> <a target="_blank" rel="noopener noreferrer"></a><p></p></div><dialog><img><button>‹</button> <button></button> <button>›</button></dialog>`
 const [toggle,refresh,prev,close,next]=root.querySelectorAll('button'),panel=root.querySelector('#album117'),grid=root.querySelector('.frames'),dlg=root.querySelector('dialog'),img=dlg.querySelector('img'),upload=root.querySelector('a'),[status,help]=root.querySelectorAll('p')
 upload.href='https://github.com/'+repo+'/upload/main/screenshots'
 let strings,files,index=0,state=3
 function language(){
  strings=(copy[document.documentElement.lang]||copy.en).split('|')
  toggle.textContent=strings[0];upload.textContent=strings[1];help.textContent=strings[2];refresh.textContent=strings[6];close.textContent=strings[7]
  prev.setAttribute('aria-label',strings[8]);next.setAttribute('aria-label',strings[9]);dlg.setAttribute('aria-label',strings[0])
  status.textContent=strings[state]||''
 }
 function show(n){
  index=(n+files.length)%files.length
  img.src=files[index].url;img.alt=files[index].name
  next.hidden=prev.hidden=files.length<2
  if(!dlg.open)dlg.showModal()
 }
 prev.onclick=()=>show(index-1);next.onclick=()=>show(index+1);close.onclick=()=>dlg.close()
 dlg.onkeydown=e=>{if(e.key==='ArrowLeft')prev.click();if(e.key==='ArrowRight')next.click()}
 async function load(){
  if(refresh.disabled)return
  refresh.disabled=true;state=4;language()
  try{
   const r=await fetch('https://api.github.com/repos/'+repo+'/contents/screenshots?ref=main',{cache:'no-cache'})
   if(!r.ok)throw Error()
   files=(await r.json()).filter(f=>f.type==='file'&&/\.(png|jpe?g|webp)$/i.test(f.name)).sort((a,b)=>b.name.localeCompare(a.name,'en',{numeric:true}))
   grid.replaceChildren()
   files.forEach((f,i)=>{
    f.url='https://raw.githubusercontent.com/'+repo+'/main/screenshots/'+encodeURIComponent(f.name)+'?v='+f.sha
    const b=document.createElement('button'),thumb=document.createElement('img')
    thumb.loading='lazy';thumb.alt=f.name;thumb.src=f.url;b.append(thumb);b.onclick=()=>show(i);grid.append(b)
   })
   state=files.length?-1:3
  }catch{state=5}
  finally{refresh.disabled=false;language()}
 }
 function open(value){
  panel.hidden=!value;toggle.setAttribute('aria-expanded',String(value))
  if(value&&!files)load()
 }
 toggle.onclick=()=>open(panel.hidden);refresh.onclick=load
 document.getElementById('lang').addEventListener('change',language)
 window.addEventListener('hashchange',()=>open(location.hash==='#gallery'))
 language();open(location.hash==='#gallery')
})()
