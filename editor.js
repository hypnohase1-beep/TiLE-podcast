const defaults = {
  heroEyebrow:"WILLKOMMEN BEI",
  heroTitle:"TiLe Podcast.",
  heroSubtitle:"Gespräche, Geschichten und alles dazwischen.",
  aboutText:"Willkommen beim TiLe Podcast! Wir sprechen über interessante Themen, erzählen lustige Geschichten und teilen unsere Meinungen. Ehrlich, unterhaltsam und ganz ohne Drehbuch.",
  contactText:"Fragen, Ideen oder Feedback? Schreib uns gerne eine Nachricht.",
  email:"tile.scool1@gmail.com",
  team:["Moderator 1","Moderator 2","Moderator 3","Moderator 4"]
};
const ids=["heroEyebrow","heroTitle","heroSubtitle","aboutText","contactText","email"];
const $=id=>document.getElementById(id);
let saved={...defaults,team:[...defaults.team]};

function fill(data){
  ids.forEach(id=>$(id).value=data[id]||"");
  data.team.forEach((name,i)=>$("team"+i).value=name||"");
  refreshPreview();
}
function readForm(){
  return {
    heroEyebrow:$("heroEyebrow").value.trim(),
    heroTitle:$("heroTitle").value.trim(),
    heroSubtitle:$("heroSubtitle").value.trim(),
    aboutText:$("aboutText").value.trim(),
    contactText:$("contactText").value.trim(),
    email:$("email").value.trim(),
    team:[0,1,2,3].map(i=>$("team"+i).value.trim())
  };
}
function showMessage(text,ok=true){
  const el=$("message");el.textContent=text;el.style.background=ok?"#e4eddf":"#f4dfd9";el.classList.add("show");
}
function refreshPreview(){
  const frame=$("preview");
  try{
    const data=readForm();
    frame.contentWindow.postMessage({type:"tile-preview",data},"*");
  }catch{}
}
async function load(){
  try{
    const r=await fetch("/api/content",{cache:"no-store"});
    if(!r.ok) throw new Error("Laden fehlgeschlagen");
    const data=await r.json();
    saved={...defaults,...data,team:data.team||defaults.team};
  }catch{
    saved={...defaults,team:[...defaults.team]};
  }
  fill(saved);
}
async function save(){
  const data=readForm();
  if(!data.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)){
    showMessage("Bitte gib eine gültige E-Mail-Adresse ein.",false);return;
  }
  try{
    const r=await fetch("/api/admin/content",{
      method:"PUT",
      headers:{"Content-Type":"application/json"},
      body:JSON.stringify(data)
    });
    if(!r.ok){
      const body=await r.json().catch(()=>({}));
      throw new Error(body.error||"Speichern fehlgeschlagen. Prüfe den Cloudflare-Access-Schutz und die KV-Konfiguration.");
    }
    saved=data;
    $("preview").contentWindow.location.reload();
    showMessage("Gespeichert! Deine Webseite wurde aktualisiert.");
  }catch(e){showMessage(e.message,false);}
}
ids.forEach(id=>$(id).addEventListener("input",refreshPreview));
[0,1,2,3].forEach(i=>$("team"+i).addEventListener("input",refreshPreview));
$("save").addEventListener("click",save);
$("saveTop").addEventListener("click",save);
$("reset").addEventListener("click",()=>fill(defaults));
$("preview").addEventListener("load",refreshPreview);
load();
