const labels={
 ru:"История обновлений|Хроника игры|Играть|Все|Мир|Бой|Графика|Интерфейс|Производительность|Поиск обновлений…|Версии|Развернуть все|Свернуть все|Последняя|Версии не найдены|Сбросить фильтры|Наверх",
 zh:"更新日志|游戏更新历史|开始游戏|全部|世界|战斗|画面|界面|性能|搜索更新…|版本|全部展开|全部收起|最新|没有匹配的版本|清除筛选|返回顶部",
 pl:"Kronika zmian|Historia aktualizacji gry|Graj|Wszystkie|Świat|Walka|Grafika|Interfejs|Wydajność|Szukaj w zmianach…|Wersje|Rozwiń wszystko|Zwiń wszystko|Najnowsza|Brak pasujących wersji|Wyczyść filtry|Na górę",
 en:"Patch notes|Game update history|Play|All|World|Combat|Graphics|Interface|Performance|Search updates…|Versions|Expand all|Collapse all|Latest|No matching versions|Clear filters|Back to top",
 de:"Patchnotes|Alle Spielupdates im Überblick|Spielen|Alle|Welt|Kampf|Grafik|Menüs|Leistung|Updates durchsuchen…|Versionen|Alle öffnen|Alle schließen|Aktuell|Keine passenden Versionen|Filter löschen|Nach oben",
 fr:"Notes de mise à jour|Historique du jeu|Jouer|Tout|Monde|Combat|Graphismes|Interface|Performances|Rechercher une mise à jour…|Versions|Tout ouvrir|Tout fermer|Dernière version|Aucune version trouvée|Effacer les filtres|Haut de page",
 es:"Notas del parche|Historial de actualizaciones|Jugar|Todo|Mundo|Combate|Gráficos|Interfaz|Rendimiento|Buscar cambios…|Versiones|Expandir todo|Contraer todo|Más reciente|No hay resultados|Borrar filtros|Volver arriba",
 it:"Note di rilascio|Cronologia degli aggiornamenti|Gioca|Tutto|Mondo|Combattimento|Grafica|Interfaccia|Prestazioni|Cerca modifiche…|Versioni|Espandi tutto|Comprimi tutto|Ultima versione|Nessuna versione trovata|Azzera filtri|Torna su"
}
const $=id=>document.getElementById(id), releases=window.worldforgeReleases, cats=labels.pl.split('|').slice(3,9)
let saved,cat=0,strings,locale
try{saved=localStorage.getItem('cot.locale')}catch{}
const url=new URL(location.href)
const normalize=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ł/g,'l')
function node(type,text,cls){const n=document.createElement(type);if(text)n.textContent=text;if(cls)n.className=cls;return n}
function toggleLabel(){
 const all=document.querySelectorAll('details')
 $('toggle').hidden=!all.length
 $('toggle').textContent=strings[all.length&&[...all].every(d=>d.open)?12:11]
}
function render(){
 const list=$('entries'),q=normalize($('query').value.trim())
 list.replaceChildren()
 ;[...$('filters').children].forEach((b,i)=>b.setAttribute('aria-pressed',i===cat))
 for(const [id,date,title,tags,items] of releases){
  const [heading,...points]=locale==='pl'?[title,...items]:window.notes[locale][id]
  if(cat&&!tags.includes(cats[cat]))continue
  const topics=tags.map(t=>strings[3+cats.indexOf(t)])
  if(q&&(/^[v]?\d+$/.test(q)?Number(q.replace('v',''))!==id:!normalize([heading,...points,...topics].join(' ')).includes(q)))continue
  const article=node('article'),meta=node('div','','meta'),link=node('a','v'+id),time=node('time'),details=node('details'),summary=node('summary'),body=node('div'),labels=node('div','','tags'),ul=node('ul')
  article.id='v'+id;link.href='#'+article.id
  time.dateTime=date;time.textContent=new Intl.DateTimeFormat(locale,{dateStyle:'medium',timeZone:'UTC'}).format(new Date(date))
  link.onclick=()=>details.open=true
  meta.append(link,time)
  if(id===releases[0][0])labels.append(node('span',strings[13],'latest'))
  for(const tag of topics)labels.append(node('span',tag))
  body.append(labels,node('h2',heading));summary.append(body,node('span','','fold'))
  for(const p of points)ul.append(node('li',p))
  details.append(summary,ul);details.open=!!q||!!cat||list.children.length<2||location.hash==='#'+article.id
  details.ontoggle=toggleLabel
  article.append(meta,details);list.append(article)
 }
 $('count').textContent=strings[10]+'  ·  '+list.children.length+(cat||q?' / '+releases.length:'')
 $('empty').hidden=!!list.children.length;toggleLabel()
}
function language(l){
 const gameUrl=new URL($('play').href,location.href)
 gameUrl.searchParams.set('lang',l)
 $('play').href=gameUrl.href
 document.querySelector('a.brand').href=gameUrl.href
 $('lang').setAttribute('aria-label',({pl:'Język',en:'Language',fr:'Langue',de:'Sprache',es:'Idioma',it:'Lingua',ru:'Язык',zh:'语言'})[l])
 locale=l;strings=labels[l].split('|');document.documentElement.lang=l;$('lang').value=l
 document.title='Crown of Thorns: The Last Confession · '+strings[0]
 for(const [id,i] of Object.entries({title:0,sub:1,play:2,none:14,clear:15,up:16}))$(id).textContent=strings[i]
 $('query').placeholder=strings[9];$('query').setAttribute('aria-label',strings[9])
 $('filters').replaceChildren(...strings.slice(3,9).map((label,i)=>{let b=node('button',label);b.onclick=()=>{cat=i;render()};return b}))
 render()
}
$('query').oninput=render
$('toggle').onclick=()=>{let open=!!document.querySelector('details:not([open])');document.querySelectorAll('details').forEach(d=>d.open=open);toggleLabel()}
$('clear').onclick=()=>{cat=0;$('query').value='';render()}
$('lang').onchange=e=>{
 const code=e.target.value
 try{localStorage.setItem('cot.locale',code)}catch{}
 const url=new URL(location.href);url.searchParams.set('lang',code);history.replaceState(null,'',url)
 $('query').value='';language(code)
}
language([url.searchParams.get('lang'),saved,navigator.language.split('-')[0],'en'].find(l=>Object.hasOwn(labels,l)))
function locate(){let a=$(location.hash.slice(1));if(a?.tagName==='ARTICLE'){a.querySelector('details').open=true;a.scrollIntoView()}}
window.onhashchange=locate;locate()
