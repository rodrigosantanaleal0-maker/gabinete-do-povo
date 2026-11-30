/* =========================================================
   GABINETE DO POVO — SAÚDE INTELIGENTE  (Supabase)
   ========================================================= */
const SB_URL="https://wymqgizeqjnytlcobzhg.supabase.co";
const SB_KEY="sb_publishable_w2yML7ojmJiyCki3ZIyEWg_1AGWcnzQ";
const MAIL="@gabinetedopovo.app";
const sb=supabase.createClient(SB_URL,SB_KEY,{auth:{persistSession:true,autoRefreshToken:true}});

const ICON={
heart:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z"/><path d="M3.5 12h4l2-3 3 6 2-3h6"/></svg>',
home:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12l9-8 9 8"/><path d="M5 10v10h14V10"/></svg>',
map:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
team:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12h4l3-8 4 16 3-8h4"/></svg>',
users:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="M7 9h10M7 13h10M7 17h6"/></svg>',
cal:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>',
plus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/></svg>',
search:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#8e8e93" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>',
chev:'<svg class="chev" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M9 6l6 6-6 6"/></svg>',
check:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#4D8DFF" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5 9-10"/></svg>',
add:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
cake:''
};

/* ---------- constantes ---------- */
const CATS={
  Cirurgia:{cor:"#1F6BFF",plural:"Cirurgias",tipos:["Hérnia","Vesícula","Laqueadura","Próstata","Histerectomia","Catarata","Varizes","Mamoplastia","Amígdalas","Hemorroidas"]},
  Exame:{cor:"#0A1633",plural:"Exames",tipos:["Ultrassonografia","Tomografia","Ressonância magnética","Mamografia","Endoscopia","Colonoscopia","Raio-X","Eletrocardiograma","Ecocardiograma","Exames de sangue","Preventivo"]},
  Consulta:{cor:"#0F766E",plural:"Consultas",tipos:["Cardiologista","Ortopedista","Ginecologista","Oftalmologista","Neurologista","Urologista","Dermatologista","Endocrinologista","Otorrinolaringologista","Psiquiatra","Pediatra","Clínico geral"]}
};
const CATK=Object.keys(CATS);
const SIT=["Aguardando","Agendada","Realizada","Cancelada"];
const SITC={Aguardando:"o",Agendada:"b",Realizada:"g",Cancelada:"r"};
const LOCAIS=["Hospital Regional de Eunápolis","Hospital Municipal","Policlínica","Clínica parceira","UBS do bairro"];
const AVC=["#1F6BFF","#0A1633","#4D8DFF","#1450C8","#2B3F6E","#0F766E","#4A5877","#3B5BDB"];

let BAIRROS=[];        // [{nome,slug}]
let S={users:[],patients:[],peds:[],log:[]};
let PBY={};            // pedidos por paciente
let ME=null,VIEW=null,UI={q:"",sit:"Todos",cat:"Todas",bairro:"Todos",lim:40},CHART="Cirurgia",DIRTY=false;

/* ---------- utilidades ---------- */
const pad=n=>String(n).padStart(2,"0");
const iso=d=>d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate());
const today=()=>{const d=new Date();d.setHours(0,0,0,0);return d};
const addDays=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x};
const parse=s=>{const[a,b,c]=s.slice(0,10).split("-").map(Number);return new Date(a,b-1,c)};
const fmt=s=>{if(!s)return"—";const d=parse(s);return pad(d.getDate())+"/"+pad(d.getMonth()+1)+"/"+d.getFullYear()};
const DOW=["dom","seg","ter","qua","qui","sex","sáb"],MES=["jan","fev","mar","abr","mai","jun","jul","ago","set","out","nov","dez"];
const fmtLong=s=>{const d=parse(s);return DOW[d.getDay()]+", "+d.getDate()+" de "+MES[d.getMonth()]+(d.getFullYear()!=new Date().getFullYear()?" de "+d.getFullYear():"")};
const idade=n=>{const t=new Date(),d=parse(n);let a=t.getFullYear()-d.getFullYear();if(t.getMonth()<d.getMonth()||(t.getMonth()==d.getMonth()&&t.getDate()<d.getDate()))a--;return a};
const niver=n=>{const t=new Date(),d=parse(n);return t.getMonth()==d.getMonth()&&t.getDate()==d.getDate()};
const ago=ts=>{const m=Math.round((Date.now()-new Date(ts))/60000);if(m<1)return"agora";if(m<60)return m+" min";const h=Math.round(m/60);if(h<24)return h+" h";const d=Math.round(h/24);if(d<31)return d+(d>1?" dias":" dia");return fmt(iso(new Date(ts)))};
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const ini=n=>String(n).split(" ").filter(Boolean).map(x=>x[0]).slice(0,2).join("").toUpperCase();
const avc=id=>AVC[[...String(id)].reduce((a,c)=>a+c.charCodeAt(0),0)%AVC.length];
const av=(name,id,cls="")=>`<div class="av ${cls}" style="background:${avc(id)}">${esc(ini(name))}</div>`;
const digits=s=>String(s||"").replace(/\D/g,"");
const mCPF=v=>{v=digits(v).slice(0,11);return v.replace(/(\d{3})(\d)/,"$1.$2").replace(/(\d{3})(\d)/,"$1.$2").replace(/(\d{3})(\d{1,2})$/,"$1-$2")};
const mTel=v=>{v=digits(v).slice(0,11);if(!v)return"";if(v.length>10)return v.replace(/(\d{2})(\d{5})(\d{0,4})/,"($1) $2-$3");return v.replace(/(\d{2})(\d{0,4})(\d{0,4})/,(m,a,b,c)=>"("+a+") "+b+(c?"-"+c:""))};
const mSUS=v=>{v=digits(v).slice(0,15);return v.replace(/(\d{3})(\d)/,"$1 $2").replace(/(\d{3}) (\d{4})(\d)/,"$1 $2 $3").replace(/(\d{3}) (\d{4}) (\d{4})(\d)/,"$1 $2 $3 $4")};
function cpfOK(c){c=digits(c);if(c.length!=11||/^(\d)\1+$/.test(c))return false;for(let t=9;t<11;t++){let s=0;for(let i=0;i<t;i++)s+=+c[i]*(t+1-i);let d=(s*10)%11%10;if(d!=+c[t])return false}return true}
const user=id=>S.users.find(u=>u.id==id)||{nome:"—",id:id||"x"};
const fname=n=>String(n).split(" ")[0];
const short=n=>String(n).split(" ").slice(0,2).join(" ");
const pac=id=>S.patients.find(p=>p.id==id);

/* ---------- dados ---------- */
async function fetchAll(table,order){let out=[],from=0;for(;;){const{data,error}=await sb.from(table).select("*").order(order,{ascending:false}).range(from,from+999);if(error)throw error;out=out.concat(data);if(data.length<1000)break;from+=1000}return out}
async function loadData(){
  const[u,p,d,l]=await Promise.all([sb.from("perfis").select("*"),fetchAll("pacientes","created_at"),fetchAll("pedidos","created_at"),sb.from("atividades").select("*").order("t",{ascending:false}).limit(400)]);
  if(u.error)throw u.error;if(l.error)throw l.error;
  S.users=u.data.map(x=>({id:x.user_id,nome:x.nome,papel:x.papel=="admin"?"admin":"cad",bairro:x.bairro}));
  S.patients=p.map(x=>({id:x.id,nome:x.nome,cpf:x.cpf,sus:x.sus||"",end:x.endereco,bairro:x.bairro,tel:x.tel,tel2:x.tel2||"",nasc:x.nasc,cad:x.cad,por:x.por,ts:x.created_at}));
  S.peds=d.map(x=>({id:x.id,pid:x.paciente_id,bairro:x.bairro,cat:x.categoria,tipo:x.tipo,sit:x.sit,local:x.local||"",data:x.data||"",criado:x.criado,por:x.por}));
  S.log=l.data.map(x=>({t:x.t,u:x.u,a:x.a,pid:x.pid,d:x.d,bairro:x.bairro}));
  PBY={};S.peds.forEach(x=>(PBY[x.pid]=PBY[x.pid]||[]).push(x));
}
async function loadBairros(){const{data,error}=await sb.from("bairros").select("nome,slug").order("nome");if(error)throw error;BAIRROS=data}

/* ---------- consultas ---------- */
const count=(arr,f)=>arr.filter(f).length;
function st(peds){return{t:peds.length,ag:count(peds,p=>p.sit=="Aguardando"),sc:count(peds,p=>p.sit=="Agendada"),re:count(peds,p=>p.sit=="Realizada"),ca:count(peds,p=>p.sit=="Cancelada")}}
function byTipo(peds,cat){const m={};peds.filter(p=>p.cat==cat).forEach(p=>m[p.tipo]=(m[p.tipo]||0)+1);return Object.entries(m).sort((a,b)=>b[1]-a[1]).slice(0,8)}
const recent=(arr,days,key="cad")=>{const lim=iso(addDays(today(),-days+1));return arr.filter(p=>p[key]>=lim)};
const bNames=()=>BAIRROS.map(b=>b.nome);
const myPats=()=>ME.papel=="admin"?S.patients:S.patients.filter(p=>p.bairro==ME.bairro);
const myPeds=()=>ME.papel=="admin"?S.peds:S.peds.filter(p=>p.bairro==ME.bairro);
const ORD={Aguardando:0,Agendada:1,Realizada:2,Cancelada:3};
function mainSit(pid){const l=PBY[pid]||[];if(!l.length)return null;return l.slice().sort((a,b)=>ORD[a.sit]-ORD[b.sit])[0].sit}

/* ---------- componentes ---------- */
const kpi=(label,val,col,note="",d=0)=>`<div class="kpi rv ${col=="hero"?"hero":""}" style="--c:${col=="hero"?"#fff":col};--d:${d}"><span>${label}</span><b data-count="${val}">0</b>${note?`<i>${note}</i>`:""}</div>`;
function bars(entries,col){if(!entries.length)return`<div class="empty">Ainda não há registros.</div>`;const mx=Math.max(1,...entries.map(e=>e[1]));return`<div class="bars">${entries.map(([k,v])=>`<div class="row"><span>${esc(k)}</span><div class="bar"><i data-w="${v/mx*100}" ${col?`style="background:${col}"`:""}></i></div><b>${v}</b></div>`).join("")}</div>`}
function stackBar(s){const t=Math.max(1,s.t);return`<div class="stack">${[["ag","#F59E0B"],["sc","#1F6BFF"],["re","#15803D"],["ca","#C2410C"]].map(([k,c])=>`<i style="width:${s[k]/t*100}%;background:${c}"></i>`).join("")}</div>`}
const legend=`<div class="legend"><span><i style="background:#F59E0B"></i>Aguardando</span><span><i style="background:#1F6BFF"></i>Agendado</span><span><i style="background:#15803D"></i>Realizado</span></div>`;
const pill=s=>s?`<span class="pill p-${SITC[s]}">${s}</span>`:`<span class="pill p-n">Sem pedido</span>`;
const catTag=c=>`<span class="cat" style="color:${CATS[c]?.cor||"#aaa"}">${esc(c)}</span>`;
function pRow(p,showB){const l=PBY[p.id]||[];const desc=l.length==1?l[0].cat+" · "+l[0].tipo:l.length?l.length+" pedidos":"Sem pedidos";
  return`<button class="li" data-act="pac" data-id="${p.id}">${av(p.nome,p.id)}<div class="tx"><b>${esc(p.nome)}</b><span>${showB?esc(p.bairro)+" · ":""}${esc(desc)} · ${idade(p.nasc)} anos</span></div>${pill(mainSit(p.id))}</button>`}
function feed(items){if(!items.length)return`<div class="empty">Nenhuma ação ainda.</div>`;return`<div class="list feed">${items.map(l=>{const u=user(l.u);return`<button class="li" ${l.pid?`data-act="pac" data-id="${l.pid}"`:""}>${av(u.nome,u.id)}<div class="tx"><b>${esc(u.nome)}</b><span>${esc(l.d)}</span></div><span class="when">${ago(l.t)}</span></button>`}).join("")}</div>`}
function weekly(arr,weeks=12){const T=today(),out=[];for(let w=weeks-1;w>=0;w--){const a=iso(addDays(T,-w*7-6)),b=iso(addDays(T,-w*7));out.push([w==0?"agora":pad(parse(a).getDate())+"/"+pad(parse(a).getMonth()+1),count(arr,p=>p.cad>=a&&p.cad<=b)])}
  const mx=Math.max(1,...out.map(o=>o[1]));return`<div class="spark">${out.map(([l,v])=>`<div><i data-h="${v/mx*100}" title="${v}"></i><span>${l}</span></div>`).join("")}</div>`}
function niverList(arr){const n=arr.filter(p=>niver(p.nasc));if(!n.length)return`<div class="empty">Nenhum aniversariante hoje.</div>`;
  return`<div class="list">${n.map(p=>`<div class="li">${av(p.nome,p.id)}<button class="tx" style="text-align:left" data-act="pac" data-id="${p.id}"><b>${esc(p.nome)}</b><span>${esc(p.bairro)} · faz ${idade(p.nasc)} anos</span></button><a class="btn wa" href="https://wa.me/55${digits(p.tel)}?text=${encodeURIComponent("Olá, "+fname(p.nome)+"! O Gabinete do Povo e Adriano Cardoso desejam um feliz aniversário, com muita saúde! 🎉")}" target="_blank" rel="noopener">Parabenizar</a></div>`).join("")}</div>`}
function catCards(peds){return`<div class="catcards">${CATK.map(c=>{const a=peds.filter(p=>p.cat==c);return`<button class="catc ${CHART==c?"on":""}" style="--c:${CATS[c].cor}" data-chart="${c}"><span class="cat" style="color:${CATS[c].cor}">${CATS[c].plural}</span><b>${a.length}</b><span>${count(a,p=>p.sit=="Aguardando")} aguardando</span></button>`}).join("")}</div>`}

/* ---------- views ---------- */
function vPainel(){
  const P=myPats(),D=myPeds(),s=st(D),h=new Date().getHours(),sd=h<12?"Bom dia":h<18?"Boa tarde":"Boa noite";
  const adm=ME.papel=="admin";
  const rank=bNames().map(b=>[b,count(P,p=>p.bairro==b)]).sort((a,b)=>b[1]-a[1]);
  return`<div class="rv"><div class="live"><i></i>Ao vivo</div><h1 class="h1" style="margin-top:6px">${adm?`${sd}, <em>${fname(ME.nome)}.</em>`:esc(ME.bairro)}</h1><p class="lead">${adm?`Eunápolis · ${BAIRROS.length} bairros · `:"Total do bairro · "}${recent(P,7).length} pacientes cadastrados nesta semana</p></div>
  <div class="grid g2 g4">${kpi("Pacientes cadastrados",P.length,"hero","",0)}${kpi("Pedidos aguardando",s.ag,"#B45309","",1)}${kpi("Agendados",s.sc,"#1F6BFF","",2)}${kpi("Realizados",s.re,"#15803D","",3)}</div>
  <div class="mt rv" style="--d:3">${catCards(D)}</div>
  <div class="grid cols mt">
    <div class="card rv" style="--d:4"><div class="h2">${CATS[CHART].plural} por tipo</div>${bars(byTipo(D,CHART),CATS[CHART].cor)}</div>
    ${adm?`<div class="card rv" style="--d:5"><div class="h2">Bairros que mais cadastram <button class="link" data-go="bairros">Ver todos</button></div>${bars(rank.slice(0,6))}</div>`:`<div class="card rv" style="--d:5"><div class="h2">Cadastros por semana</div>${weekly(P)}</div>`}
  </div>
  ${adm?`<div class="card rv mt" style="--d:5"><div class="h2">Cadastros por semana <small>últimas 12</small></div>${weekly(P)}</div>`:""}
  <div class="grid cols mt">
    <div class="card rv" style="--d:6"><div class="h2">${ICON.cake} Aniversariantes do dia <small>${count(P,p=>niver(p.nasc))}</small></div>${niverList(P)}</div>
    <div class="card rv" style="--d:7"><div class="h2">${adm?"Atividade dos bairros":"Atividade do bairro"} ${adm?`<button class="link" data-go="equipe">Ver tudo</button>`:""}</div>${feed(S.log.slice(0,6))}</div>
  </div>
  <p class="foot">Gabinete do Povo · Eunápolis-BA · Dados protegidos (LGPD)<br>Desenvolvido por <b>RS Fintech</b></p>`}

function vBairros(){
  const rows=bNames().map(b=>{const P=S.patients.filter(p=>p.bairro==b),D=S.peds.filter(p=>p.bairro==b);return{b,n:P.length,s:st(D),D,w:recent(P,7).length}}).sort((x,y)=>y.n-x.n||x.b.localeCompare(y.b));
  return`<div class="rv"><h1 class="h1">Bairros</h1><p class="lead">Toque em um bairro para ver tudo o que foi feito nele.</p></div>${legend}
  <div class="grid cols">${rows.map((r,i)=>`<button class="card bcard rv" style="--d:${Math.min(i,10)}" data-act="bairro" data-id="${esc(r.b)}">
    <div class="bhead"><div><b>${esc(r.b)}</b><span>+${r.w} pacientes na semana</span></div><div class="big">${r.n}</div></div>
    ${stackBar(r.s)}<div class="legend" style="margin:10px 0 0">${CATK.map(c=>`<span>${count(r.D,p=>p.cat==c)} ${CATS[c].plural.toLowerCase()}</span>`).join("")}<span>${r.s.ag} aguardando</span></div></button>`).join("")}</div>`}

function vEquipe(){
  const team=S.users.filter(u=>u.papel=="cad").map(u=>{const a=S.patients.filter(p=>p.bairro==u.bairro);const last=S.log.find(l=>l.u==u.id);return{u,t:a.length,w:recent(a,7).length,last}}).sort((a,b)=>b.t-a.t||a.u.nome.localeCompare(b.u.nome));
  const mx=Math.max(1,...team.map(t=>t.t));
  return`<div class="rv"><h1 class="h1">Atividade</h1><p class="lead">${team.length} bairros · ${recent(S.patients,7).length} pacientes nos últimos 7 dias</p></div>
  <div class="grid cols"><div class="card rv" style="--d:1"><div class="h2">Ranking dos bairros</div><div class="list">${team.map((t,i)=>`<button class="li" data-act="bairro" data-id="${esc(t.u.bairro)}">${av(t.u.nome,t.u.id)}<div class="tx"><b>${t.t&&i<3?["1º","2º","3º"][i]+" ":""}${esc(t.u.nome)}</b><span>+${t.w} na semana · ${t.last?"ativo há "+ago(t.last.t):"sem atividade"}</span><div class="bar" style="margin-top:7px;height:5px"><i data-w="${t.t/mx*100}"></i></div></div><div class="num">${t.t}<small>pacientes</small></div></button>`).join("")}</div></div>
  <div class="card rv" style="--d:2"><div class="h2">Tudo o que foi feito</div>${feed(S.log.slice(0,40))}</div></div>`}

function vPacientes(){
  const P=myPats(),adm=ME.papel=="admin";
  const q=UI.q.trim().toLowerCase(),qd=digits(q);
  let f=P.filter(p=>{
    if(UI.bairro!="Todos"&&p.bairro!=UI.bairro)return false;
    if(q&&!(p.nome.toLowerCase().includes(q)||(qd.length>=3&&(digits(p.cpf).includes(qd)||digits(p.sus).includes(qd)))))return false;
    if(UI.cat!="Todas"||UI.sit!="Todos"){const l=PBY[p.id]||[];return l.some(x=>(UI.cat=="Todas"||x.cat==UI.cat)&&(UI.sit=="Todos"||x.sit==UI.sit))}
    return true});
  f=f.slice().sort((a,b)=>(b.ts||"").localeCompare(a.ts||""));
  return`<div class="rv"><h1 class="h1">Pacientes</h1><p class="lead">${f.length} de ${P.length} pacientes${adm?"":" do bairro"}</p></div>
  <div class="toolbar"><label class="search">${ICON.search}<input id="q" placeholder="Nome, CPF ou cartão SUS" value="${esc(UI.q)}" autocomplete="off"></label>
  ${adm?`<select class="sel" id="fb"><option>Todos</option>${bNames().map(b=>`<option ${UI.bairro==b?"selected":""}>${esc(b)}</option>`).join("")}</select>`:""}<button class="btn" data-act="novo">${ICON.add} Novo</button></div>
  <div class="chips">${["Todas",...CATK].map(c=>`<button class="chip ${UI.cat==c?"on":""}" data-cat="${c}">${c=="Todas"?"Todos os tipos":CATS[c].plural}</button>`).join("")}</div>
  <div class="chips">${["Todos",...SIT].map(s=>`<button class="chip ${UI.sit==s?"on":""}" data-sit="${s}">${s=="Todos"?"Todas as situações":s}</button>`).join("")}</div>
  <div class="card">${f.length?`<div class="list">${f.slice(0,UI.lim).map(p=>pRow(p,adm)).join("")}</div>${f.length>UI.lim?`<button class="btn sec more" data-act="mais">Mostrar mais</button>`:""}`:`<div class="empty">${P.length?"Nenhum paciente encontrado.":"Nenhum paciente cadastrado ainda."}</div>`}</div>`}

function vAgenda(){
  const a=myPeds().filter(p=>p.sit=="Agendada").sort((x,y)=>(x.data||"9").localeCompare(y.data||"9"));
  const g={};a.forEach(p=>(g[p.data||"sem"]=g[p.data||"sem"]||[]).push(p));
  return`<div class="rv"><h1 class="h1">Agenda</h1><p class="lead">${a.length} atendimentos agendados${ME.papel=="cad"?" no "+esc(ME.bairro):""} · cirurgias, exames e consultas</p></div>
  <div class="card rv" style="--d:1">${a.length?Object.entries(g).map(([d,list])=>`<div class="dhead">${d=="sem"?"Sem data definida":fmtLong(d)}</div><div class="list">${list.map(x=>{const p=pac(x.pid)||{nome:"—",id:x.pid,bairro:""};return`<button class="li" data-act="pac" data-id="${x.pid}">${av(p.nome,p.id)}<div class="tx">${catTag(x.cat)}<b>${esc(p.nome)}</b><span>${esc(x.tipo)}${x.local?" · "+esc(x.local):""} · ${esc(p.bairro)}</span></div>${ICON.chev}</button>`}).join("")}</div>`).join(""):`<div class="empty">Nenhum atendimento agendado.</div>`}</div>`}

function vCadastrar(){
  const mine=S.patients.filter(p=>p.bairro==ME.bairro);
  return`<div class="rv"><span class="badge">${ICON.map.replace("<svg",'<svg width="16" height="16"')} Bairro ${esc(ME.bairro)}</span><h1 class="h1" style="margin-top:14px">Novo <em>paciente.</em></h1><p class="lead">O bairro já tem <b style="color:var(--ink)">${mine.length}</b> pacientes · ${recent(mine,1).length} cadastrados hoje.</p></div>
  ${filaBanner()}
  <div class="card rv" style="--d:1"><div class="h2" style="margin-bottom:10px">Já tem cadastro?</div><label class="search">${ICON.search}<input id="busca" placeholder="Nome, CPF ou cartão do SUS" autocomplete="off"></label><div id="buscaRes"></div></div>
  <div class="card rv mt" style="--d:2">${formHTML()}</div>`}

/* ---------- formulários ---------- */
function pedFields(prefix,cat){
  return`<div class="fld wide"><label>Tipo de atendimento *</label><div class="seg" id="${prefix}seg">${CATK.map(c=>`<button type="button" class="${c==cat?"on":""}" data-seg="${c}" data-pf="${prefix}">${c}</button>`).join("")}</div><input type="hidden" id="${prefix}cat" value="${cat}"></div>
  <div class="fld" id="f-${prefix}tipo"><label for="${prefix}tipo" id="${prefix}tipoL">${cat=="Consulta"?"Especialidade *":cat=="Exame"?"Qual exame *":"Qual cirurgia *"}</label><input id="${prefix}tipo" list="${prefix}dl" autocomplete="off" placeholder="Toque para escolher ou digite"><datalist id="${prefix}dl">${CATS[cat].tipos.map(t=>`<option value="${t}">`).join("")}</datalist><div class="hint"></div></div>
  <div class="fld" id="f-${prefix}local"><label for="${prefix}local">Local / hospital</label><input id="${prefix}local" list="dlLocais" autocomplete="off" placeholder="Opcional"><div class="hint"></div></div>
  <div class="fld" id="f-${prefix}sit"><label for="${prefix}sit">Situação</label><select id="${prefix}sit">${SIT.slice(0,3).map(s=>`<option>${s}</option>`).join("")}</select><div class="hint"></div></div>
  <div class="fld" id="f-${prefix}data"><label for="${prefix}data">Data do atendimento</label><input id="${prefix}data" type="date"><div class="hint"></div></div>`}
const dlLocais=`<datalist id="dlLocais">${LOCAIS.map(l=>`<option value="${l}">`).join("")}</datalist>`;

function formHTML(){
  const adm=ME.papel=="admin";
  const f=(id,label,inp,cls="")=>`<div class="fld ${cls}" id="f-${id}"><label for="${id}">${label}</label>${inp}<div class="hint"></div></div>`;
  return`<form class="form" id="form" novalidate>${dlLocais}
  ${f("nome","Nome completo *",`<input id="nome" autocomplete="off" placeholder="Ex.: Maria José dos Santos">`,"wide")}
  <div class="wide" id="dupBox"></div>
  ${f("cpf","CPF *",`<input id="cpf" inputmode="numeric" data-mask="cpf" placeholder="000.000.000-00">`)}
  ${f("sus","Cartão do SUS",`<input id="sus" inputmode="numeric" data-mask="sus" placeholder="000 0000 0000 0000">`)}
  ${f("nasc","Data de nascimento *",`<input id="nasc" type="date" max="${iso(today())}">`)}
  ${f("tel","Telefone / WhatsApp *",`<input id="tel" inputmode="tel" data-mask="tel" placeholder="(73) 90000-0000">`)}
  ${f("tel2","Segundo telefone",`<input id="tel2" inputmode="tel" data-mask="tel" placeholder="Opcional">`)}
  ${f("end","Endereço *",`<input id="end" placeholder="Rua, número" autocomplete="off">`)}
  ${f("bairro","Bairro",adm?`<select id="bairro">${bNames().map(b=>`<option>${esc(b)}</option>`).join("")}</select>`:`<input id="bairro" value="${esc(ME.bairro)}" readonly>`)}
  <div class="wide h2" style="margin:10px 0 -4px">Pedido</div>
  ${pedFields("p_","Cirurgia")}
  <div class="wide" style="font-size:13px;color:var(--tx3)">Data do cadastro: <b style="color:var(--tx2)">${fmt(iso(today()))}</b> · Feito por: <b style="color:var(--tx2)">${esc(ME.nome)}</b></div>
  <div class="wide draft" id="draftMsg"></div>
  <button class="btn full wide" type="submit" id="sbtn">Cadastrar paciente</button></form>`}

function bindPed(root,prefix){
  const $=id=>root.querySelector("#"+prefix+id);
  const dc=$("data").closest(".fld");const togg=()=>{dc.style.display=["Agendada","Realizada"].includes($("sit").value)?"":"none"};togg();$("sit").onchange=togg;
}
function readPed(root,prefix,er){
  const $=id=>root.querySelector("#"+prefix+id);
  const cat=$("cat").value,tipo=$("tipo").value.trim(),sit=$("sit").value,data=["Agendada","Realizada"].includes(sit)?$("data").value:"";
  if(!tipo)er(prefix+"tipo","Informe "+(cat=="Consulta"?"a especialidade":cat=="Exame"?"o exame":"a cirurgia"));
  if(sit=="Agendada"&&!data)er(prefix+"data","Informe a data");
  return{categoria:cat,tipo,sit,local:$("local").value.trim()||null,data:data||null};
}
function errHelper(form){const errs=[];form.querySelectorAll(".fld").forEach(x=>{x.classList.remove("err");const h=x.querySelector(".hint");if(h&&!h.querySelector(".ok"))h.textContent=""});
  return{errs,er:(id,m)=>{const el=form.querySelector("#"+id);const x=el.closest(".fld");x.classList.add("err");const h=x.querySelector(".hint");if(h)h.textContent=m;errs.push(el)}}}

/* ---------- busca de cadastro (todos os bairros, mínimo de dados) ---------- */
const normNome=s=>String(s||"").normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().replace(/\s+/g," ").trim();
async function buscaCad(termo){
  termo=String(termo||"").trim();const d=digits(termo);
  if(d.length!=11&&d.length!=15&&normNome(termo).length<4)return[];
  try{const{data,error}=await sb.rpc("busca_cadastro",{termo});if(error)throw error;return data||[]}
  catch(e){ // sem internet: procura só no que já está carregado
    const n=normNome(termo);return S.patients.filter(p=>(d.length==11?digits(p.cpf)==d:d.length==15?digits(p.sus)==d:normNome(p.nome).includes(n))).slice(0,8).map(p=>({id:p.id,nome:p.nome,bairro:p.bairro,nasc:p.nasc,cpf_final:digits(p.cpf).slice(-2)}))}
}
function dupHTML(list,titulo){if(!list.length)return"";
  return`<div class="dup"><b>${titulo}</b>${list.map(r=>`<div class="dup-i">${av(r.nome,r.id||r.nome)}<div class="tx"><b>${esc(r.nome)}</b><span>${esc(r.bairro)}${r.nasc?" · nasc. "+fmt(r.nasc):""}${r.cpf_final?" · CPF final "+esc(r.cpf_final):""}</span></div>${r.id&&pac(r.id)?`<button type="button" class="btn sm" data-act="pac" data-id="${r.id}">Abrir ficha</button>`:`<span class="pill p-n">Outro bairro</span>`}</div>`).join("")}<p>Pessoa já cadastrada não pode ser cadastrada de novo. Abra a ficha e use <b>Adicionar cirurgia, exame ou consulta</b>.${list.some(r=>!(r.id&&pac(r.id)))?" Se for de outro bairro, peça ao bairro dela ou ao administrador.":""}</p></div>`}
function bindBusca(root){
  const i=root.querySelector("#busca"),out=root.querySelector("#buscaRes");if(!i)return;let t;
  i.oninput=()=>{clearTimeout(t);const v=i.value;if(!v.trim()){out.innerHTML="";return}
    t=setTimeout(async()=>{const l=await buscaCad(v);if(i.value!==v)return;
      out.innerHTML=l.length?dupHTML(l,l.length==1?"Já tem cadastro:":"Já têm cadastro:"):(digits(v).length!=11&&digits(v).length!=15&&normNome(v).length<4?"":`<div class="dup ok"><b>Nenhum cadastro encontrado.</b><p>Pode cadastrar normalmente abaixo.</p></div>`)},300)};
}

/* ---------- rascunho automático e fila sem internet ---------- */
const FIELDS=["nome","cpf","sus","nasc","tel","tel2","end","bairro","p_cat","p_tipo","p_local","p_sit","p_data"];
const dKey=()=>"gp_rascunho_"+ME.id,qKey=()=>"gp_fila_"+ME.id;
const lsGet=(k,d)=>{try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}};
const lsSet=(k,v)=>{try{v==null?localStorage.removeItem(k):localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}};
const isNet=e=>!navigator.onLine||/fetch|network|Load failed|NetworkError|timeout/i.test(String(e&&(e.message||e)));
function fila(){return lsGet(qKey(),[])}
async function enviarFila(manual){
  if(!ME)return;let q=fila();if(!q.length)return;if(!navigator.onLine){if(manual)toast("Ainda sem internet",false);return}
  let ok=0,dup=[],keep=[];
  for(let i=0;i<q.length;i++){const it=q[i];
    try{
      const{data:np,error}=await sb.from("pacientes").insert(it.paciente).select().single();
      if(error){if(error.code=="23505"){dup.push(it.paciente.nome);continue}throw error}
      const{error:e2}=await sb.from("pedidos").insert({paciente_id:np.id,...it.pedido});if(e2)throw e2;ok++;
    }catch(e){if(isNet(e)){keep=keep.concat(q.slice(i));break}keep.push(it)}
  }
  lsSet(qKey(),keep.length?keep:null);
  if(ok||dup.length){await loadData();renderSoft()}
  if(ok)toast(ok==1?"Cadastro pendente enviado":ok+" cadastros pendentes enviados");
  if(dup.length)setTimeout(()=>toast("Já estava cadastrado: "+dup.join(", "),false),2800);
}
addEventListener("online",()=>enviarFila());
setInterval(()=>enviarFila(),30000);
function filaBanner(){const n=fila().length;return n?`<div class="pend rv"><div><b>${n} ${n==1?"cadastro aguardando":"cadastros aguardando"} internet</b><span>Será enviado sozinho quando a conexão voltar.</span></div><button class="btn sm" data-act="fila">Enviar agora</button></div>`:""}

function bindForm(root,after){
  const form=root.querySelector("#form");if(!form)return;
  const $=id=>form.querySelector("#"+id);
  bindPed(form,"p_");
  const nascHint=()=>{const h=$("nasc").closest(".fld").querySelector(".hint");h.innerHTML=$("nasc").value?`<span class="ok">${idade($("nasc").value)} anos</span>`:""};
  $("nasc").addEventListener("input",nascHint);
  // rascunho: restaura
  const dr=lsGet(dKey(),null);
  if(dr&&FIELDS.some(k=>k!="bairro"&&k!="p_cat"&&k!="p_sit"&&dr[k])){
    if(dr.p_cat){const b=form.querySelector(`[data-seg="${dr.p_cat}"]`);if(b)b.click()}
    FIELDS.forEach(k=>{const el=$(k);if(el&&dr[k]!=null&&!el.readOnly&&k!="p_cat")el.value=dr[k]});
    $("p_sit").dispatchEvent(new Event("change"));nascHint();
    $("draftMsg").innerHTML=`Rascunho recuperado (salvo ${ago(dr.t)=="agora"?"agora há pouco":"há "+ago(dr.t)}). <button type="button" class="link" data-act="limpar">Limpar</button>`;
  }
  const salvar=()=>{const o={t:new Date().toISOString()};FIELDS.forEach(k=>{const el=$(k);if(el)o[k]=el.value});lsSet(dKey(),o);$("draftMsg").innerHTML=`✓ Rascunho salvo automaticamente neste aparelho · <button type="button" class="link" data-act="limpar">Limpar formulário</button>`};
  let st;form.addEventListener("input",()=>{clearTimeout(st);st=setTimeout(salvar,400)});form.addEventListener("change",()=>{clearTimeout(st);st=setTimeout(salvar,400)});
  // verificação de duplicado ao digitar
  const box=$("dupBox");let dt,last="";
  const checar=async()=>{
    const cpf=$("cpf").value,nome=$("nome").value.trim();
    const sus=$("sus").value;
    const termo=digits(cpf).length==11?cpf:digits(sus).length==15?sus:nome;if(termo===last)return;last=termo;
    if(digits(cpf).length<11&&digits(sus).length<15&&nome.split(/\s+/).length<2){box.innerHTML="";return}
    const l=await buscaCad(termo);if(termo!==last)return;
    const viaCpf=digits(cpf).length==11;
    box.innerHTML=dupHTML(l,viaCpf?"Este CPF já está cadastrado:":digits(sus).length==15?"Este cartão do SUS já está cadastrado:":"Encontramos cadastro com esse nome:");
    const h=$("cpf").closest(".fld").querySelector(".hint");
    if(viaCpf){if(l.length){$("cpf").closest(".fld").classList.add("err");h.textContent="CPF já cadastrado"}else{$("cpf").closest(".fld").classList.remove("err");h.innerHTML=cpfOK(cpf)?'<span class="ok">CPF válido e sem cadastro</span>':"CPF inválido"}}
  };
  const agendar=()=>{clearTimeout(dt);dt=setTimeout(checar,450)};
  $("nome").addEventListener("input",agendar);$("cpf").addEventListener("input",agendar);$("sus").addEventListener("input",agendar);
  if(dr)agendar();
  form.onsubmit=async e=>{e.preventDefault();
    const{errs,er}=errHelper(form);
    const nome=$("nome").value.trim().replace(/\s+/g," ");
    if(nome.split(" ").length<2)er("nome","Informe nome e sobrenome");
    const cpf=$("cpf").value;
    if(!cpfOK(cpf))er("cpf","CPF inválido");
    if(digits($("sus").value).length&&digits($("sus").value).length!=15)er("sus","O cartão do SUS tem 15 números");
    const nasc=$("nasc").value;if(!nasc||nasc>iso(today())||idade(nasc)>120)er("nasc","Data inválida");
    if(digits($("tel").value).length<10)er("tel","Telefone incompleto");
    if(digits($("tel2").value).length&&digits($("tel2").value).length<10)er("tel2","Telefone incompleto");
    if($("end").value.trim().length<4)er("end","Informe o endereço");
    const ped=readPed(form,"p_",er);
    if(errs.length){errs[0].focus();toast("Confira os campos destacados",false);return}
    const btn=$("sbtn");btn.disabled=true;btn.style.opacity=.6;btn.textContent="Verificando…";
    const paciente={nome,cpf:mCPF(cpf),sus:mSUS($("sus").value)||null,endereco:$("end").value.trim(),bairro:$("bairro").value,tel:mTel($("tel").value),tel2:mTel($("tel2").value)||null,nasc};
    const fim=()=>{btn.disabled=false;btn.style.opacity=1;btn.textContent="Cadastrar paciente"};
    const guardarOffline=()=>{const q=fila();q.push({paciente,pedido:ped,t:new Date().toISOString()});
      if(!lsSet(qKey(),q)){toast("Sem internet e sem espaço para guardar. Não feche a tela.",false);fim();return}
      lsSet(dKey(),null);toast("Sem internet: cadastro guardado e será enviado sozinho");fim();after&&after(null)};
    if(!navigator.onLine){guardarOffline();return}
    try{
      // bloqueia pessoa já cadastrada (CPF, ou mesmo nome + nascimento)
      const porCpf=await sb.rpc("busca_cadastro",{termo:cpf});if(porCpf.error)throw porCpf.error;
      let dupl=porCpf.data||[];
      if(!dupl.length&&digits($("sus").value).length==15){const porSus=await sb.rpc("busca_cadastro",{termo:$("sus").value});if(porSus.error)throw porSus.error;dupl=porSus.data||[]}
      if(!dupl.length){const porNome=await sb.rpc("busca_cadastro",{termo:nome});if(porNome.error)throw porNome.error;dupl=(porNome.data||[]).filter(r=>normNome(r.nome)==normNome(nome)&&r.nasc==nasc)}
      if(dupl.length){box.innerHTML=dupHTML(dupl,"Esta pessoa já está cadastrada:");box.scrollIntoView({behavior:"smooth",block:"center"});toast("Pessoa já cadastrada",false);fim();return}
      btn.textContent="Salvando…";
      const{data:np,error}=await sb.from("pacientes").insert(paciente).select().single();
      if(error){if(error.code=="23505"){er("cpf","Esta pessoa já está cadastrada");toast("Pessoa já cadastrada",false);fim();return}throw error}
      const{error:e2}=await sb.from("pedidos").insert({paciente_id:np.id,...ped});if(e2)throw e2;
      lsSet(dKey(),null);await loadData();toast("Paciente cadastrado");fim();after&&after(np);
    }catch(err){console.error(err);if(isNet(err)){guardarOffline();return}toast("Não foi possível salvar. Seus dados continuam no formulário.",false);fim()}
  };
}

/* ---------- sheets ---------- */
function shPac(id){
  const p=pac(id);if(!p){toast("Paciente não encontrado",false);return}
  const u=user(p.por),peds=(PBY[id]||[]).slice().sort((a,b)=>ORD[a.sit]-ORD[b.sit]);
  const hist=S.log.filter(l=>l.pid==id);
  const adm=ME.papel=="admin";
  openSheet(`<div style="display:flex;gap:14px;align-items:center;margin:6px 40px 18px 0">${av(p.nome,p.id,"lg")}<div><div style="font-size:24px;font-weight:800;letter-spacing:-.03em;line-height:1.1">${esc(p.nome)}</div><div style="margin-top:6px;color:var(--tx2);font-size:14px">${idade(p.nasc)} anos · ${esc(p.bairro)}</div></div></div>
  <div class="dl">
    <div><span>CPF</span><b class="mono">${esc(p.cpf)}</b></div><div><span>Cartão do SUS</span><b class="mono">${esc(p.sus||"—")}</b></div>
    <div><span>Nascimento</span><b>${fmt(p.nasc)}</b></div><div><span>Telefone / WhatsApp</span><b>${esc(p.tel)}</b></div>${p.tel2?`<div class="wide"><span>Segundo telefone</span><b>${esc(p.tel2)}</b></div>`:""}
    <div class="wide"><span>Endereço</span><b>${esc(p.end)} — ${esc(p.bairro)}</b></div>
    <div><span>Cadastrado em</span><b>${fmt(p.cad)}</b></div><div><span>Cadastrado por</span><b>${esc(u.nome)}</b></div>
  </div>
  <a class="btn wa full mt" style="padding:13px" href="https://wa.me/55${digits(p.tel)}" target="_blank" rel="noopener">Abrir WhatsApp</a>${p.tel2?`<a class="btn wa full mt" style="padding:13px;background:#E7F9EE" href="https://wa.me/55${digits(p.tel2)}" target="_blank" rel="noopener">WhatsApp do 2º telefone</a>`:""}
  <div class="h2 mt2">Pedidos <small>${peds.length}</small></div>
  ${peds.length?CATK.filter(c=>peds.some(x=>x.cat==c)).map(c=>`<div class="dhead" style="color:${CATS[c].cor}">${CATS[c].plural}</div>${peds.filter(x=>x.cat==c).map(x=>`<div class="ped">${catTag(x.cat)}<div class="ped-h"><div><b>${esc(x.tipo)}</b><span>${x.local?esc(x.local)+" · ":""}${x.data?fmt(x.data):"sem data"} · pedido em ${fmt(x.criado)}</span></div>${pill(x.sit)}</div>
    <div class="row2"><select id="s-${x.id}">${SIT.map(s=>`<option ${s==x.sit?"selected":""}>${s}</option>`).join("")}</select><input type="date" id="d-${x.id}" value="${x.data}"><button class="btn" data-act="upd" data-id="${x.id}">Salvar</button></div></div>`).join("")}`).join(""):'<div class="empty">Nenhum pedido.</div>'}
  <div class="card" id="addPed" style="margin-top:6px"><button class="btn sec full" data-act="addped" data-id="${p.id}">${ICON.add} Adicionar cirurgia, exame ou consulta</button></div>
  <div class="h2 mt2">Histórico</div>${feed(hist)}
  ${adm?`<button class="btn sec full mt2" style="color:#ff453a" data-act="del" data-id="${p.id}">Excluir paciente</button>`:""}`);
}
function addPedForm(pid){
  const box=document.getElementById("addPed");
  box.innerHTML=`<form class="form" id="pform" novalidate style="grid-template-columns:1fr">${dlLocais}<div class="h2" style="margin:0">Novo pedido</div>${pedFields("n_","Exame")}<button class="btn full" type="submit" id="nbtn">Adicionar pedido</button></form>`;
  const form=box.querySelector("#pform");bindPed(form,"n_");
  form.onsubmit=async e=>{e.preventDefault();const{errs,er}=errHelper(form);const ped=readPed(form,"n_",er);if(errs.length){errs[0].focus();return}
    const b=form.querySelector("#nbtn");b.disabled=true;b.textContent="Salvando…";
    const{error}=await sb.from("pedidos").insert({paciente_id:pid,...ped});
    if(error){console.error(error);toast("Não foi possível salvar",false);b.disabled=false;b.textContent="Adicionar pedido";return}
    await loadData();toast("Pedido adicionado");renderSoft();shPac(pid)};
}
function shBairro(b){
  const P=S.patients.filter(p=>p.bairro==b),D=S.peds.filter(p=>p.bairro==b),s=st(D);
  const quem={};P.forEach(p=>{quem[p.por]=quem[p.por]||{n:0,w:0,last:""};quem[p.por].n++;if(p.cad>=iso(addDays(today(),-6)))quem[p.por].w++;if(p.cad>quem[p.por].last)quem[p.por].last=p.cad});
  const acc=S.users.find(u=>u.bairro==b);if(acc&&!quem[acc.id])quem[acc.id]={n:0,w:0,last:""};
  openSheet(`<div class="eyebrow" style="animation:none">Bairro</div><div class="h1" style="font-size:40px">${esc(b)}</div><p class="lead">${recent(P,7).length} pacientes nesta semana · ${recent(P,30).length} no mês</p>
  <div class="grid g2">${kpi("Pacientes",P.length,"hero")}${kpi("Aguardando",s.ag,"#B45309")}${kpi("Agendados",s.sc,"#1F6BFF")}${kpi("Realizados",s.re,"#15803D")}</div>
  <div class="mt">${`<div class="catcards">${CATK.map(c=>{const a=D.filter(p=>p.cat==c);return`<div class="catc" style="--c:${CATS[c].cor}"><span class="cat" style="color:${CATS[c].cor}">${CATS[c].plural}</span><b>${a.length}</b><span>${count(a,p=>p.sit=="Aguardando")} aguardando</span></div>`}).join("")}</div>`}</div>
  <div class="h2 mt2">Quem cadastrou</div><div class="card" style="padding:6px 16px"><div class="list">${Object.entries(quem).sort((a,b)=>b[1].n-a[1].n).map(([id,q])=>{const u=user(id);return`<div class="li">${av(u.nome,u.id)}<div class="tx"><b>${esc(u.nome)}${u.papel=="admin"?" (administrador)":""}</b><span>+${q.w} na semana · último: ${q.last?fmt(q.last):"—"}</span></div><div class="num">${q.n}<small>pacientes</small></div></div>`}).join("")||'<div class="empty">Sem cadastros.</div>'}</div></div>
  ${CATK.map(c=>{const e=byTipo(D,c);return e.length?`<div class="h2 mt2">${CATS[c].plural}</div><div class="card">${bars(e,CATS[c].cor)}</div>`:""}).join("")}
  <div class="h2 mt2">Atividade do bairro</div><div class="card" style="padding:6px 16px">${feed(S.log.filter(l=>l.bairro==b).slice(0,20))}</div>
  <div class="h2 mt2">Últimos pacientes</div><div class="card" style="padding:6px 16px"><div class="list">${P.slice(0,10).map(p=>pRow(p,false)).join("")||'<div class="empty">Nenhum paciente.</div>'}</div></div>`);
}
function shNovo(){openSheet(`<div class="h1" style="font-size:34px;margin-bottom:18px">Novo <em>paciente.</em></div>${formHTML()}`);bindForm(document.getElementById("sheetBody"),np=>{if(np){renderSoft();shPac(np.id)}else closeSheet()})}
function shPerfil(){
  openSheet(`<div style="display:flex;gap:14px;align-items:center;margin:6px 0 20px">${av(ME.nome,ME.id,"lg")}<div><div style="font-size:24px;font-weight:800">${esc(ME.nome)}</div><div style="color:var(--tx2)">${ME.papel=="admin"?"Administrador · vê todos os bairros":"Acesso do bairro "+esc(ME.bairro)}</div></div></div>
  ${ME.papel=="admin"?`<div class="h2">Trocar senha</div>
  <form id="pwf" class="form" style="grid-template-columns:1fr" novalidate><div class="fld"><label>Nova senha (mínimo 8 caracteres)</label><input id="npw" type="password" autocomplete="new-password"><div class="hint"></div></div><button class="btn sec full" type="submit">Salvar nova senha</button></form>`:""}
  <button class="btn full sec mt2" data-act="sair" style="color:#ff453a">Sair</button>
  <p class="foot" style="text-align:left">Cada bairro só vê e cadastra os próprios pacientes. O administrador vê tudo. Toda ação fica registrada com data, hora e autor. Não compartilhe sua senha.</p>`);
  const pwf=document.getElementById("pwf");if(pwf)pwf.onsubmit=async e=>{e.preventDefault();const v=document.getElementById("npw").value;if(v.length<8){toast("Use pelo menos 8 caracteres",false);return}
    const{error}=await sb.auth.updateUser({password:v});if(error){toast("Não foi possível trocar a senha",false);return}toast("Senha alterada");closeSheet()};
}
function openSheet(html){const s=document.getElementById("sheet");document.getElementById("sheetBody").innerHTML=html;s.querySelector(".sheet-panel").scrollTop=0;s.classList.add("open");document.body.style.overflow="hidden";animate(s)}
function closeSheet(){document.getElementById("sheet").classList.remove("open");document.body.style.overflow="";if(DIRTY)renderSoft()}
const sheetOpen=()=>document.getElementById("sheet").classList.contains("open");

/* ---------- toast / animações ---------- */
let tt;function toast(m,ok=true){const t=document.getElementById("toast");t.innerHTML=(ok?ICON.check:"⚠️")+" "+esc(m);t.classList.add("on");clearTimeout(tt);tt=setTimeout(()=>t.classList.remove("on"),2600)}
function animate(root){
  requestAnimationFrame(()=>{root.querySelectorAll("[data-w]").forEach(e=>e.style.width=e.dataset.w+"%");root.querySelectorAll("[data-h]").forEach(e=>e.style.height=Math.max(3,+e.dataset.h)+"%")});
  root.querySelectorAll("[data-count]").forEach(e=>{const to=+e.dataset.count,t0=performance.now(),dur=1100;const step=n=>{const k=Math.min(1,(n-t0)/dur),v=Math.round(to*(1-Math.pow(1-k,3)));e.textContent=v.toLocaleString("pt-BR");if(k<1)requestAnimationFrame(step)};requestAnimationFrame(step)});
}

/* ---------- navegação ---------- */
const TABS={admin:[["painel","Painel","home"],["bairros","Bairros","map"],["equipe","Atividade","team"],["pacientes","Pacientes","users"],["agenda","Agenda","cal"]],
            cad:[["cadastrar","Cadastrar","plus"],["pacientes","Pacientes","users"],["painel","Bairro","map"],["agenda","Agenda","cal"]]};
const VIEWS={painel:vPainel,bairros:vBairros,equipe:vEquipe,pacientes:vPacientes,agenda:vAgenda,cadastrar:vCadastrar};
function go(v){VIEW=v;UI.lim=40;render();window.scrollTo({top:0,behavior:"instant"})}
function render(){
  DIRTY=false;
  document.getElementById("tabs").innerHTML=TABS[ME.papel].map(([k,l,i])=>`<button class="tab ${VIEW==k?"on":""}" data-go="${k}">${ICON[i]}<span>${l}</span></button>`).join("");
  const m=document.getElementById("main");m.innerHTML=VIEWS[VIEW]();animate(m);
  if(VIEW=="cadastrar"){bindForm(m,()=>render());bindBusca(m)}
  const q=m.querySelector("#q");if(q){q.oninput=()=>{UI.q=q.value;UI.lim=40;const pos=q.selectionStart;render();const n=document.getElementById("q");n.focus();n.setSelectionRange(pos,pos)}}
  const fb=m.querySelector("#fb");if(fb)fb.onchange=()=>{UI.bairro=fb.value;render()};
}
// re-render sem atrapalhar quem está digitando
function renderSoft(){const a=document.activeElement;if(VIEW=="cadastrar"||sheetOpen()||(a&&/INPUT|SELECT|TEXTAREA/.test(a.tagName))){DIRTY=true;return}render()}

/* ---------- tempo real ---------- */
let rtT,chan;
function realtime(){if(chan)sb.removeChannel(chan);const h=()=>{clearTimeout(rtT);rtT=setTimeout(async()=>{try{await loadData();renderSoft()}catch(e){}},700)};
  chan=sb.channel("db").on("postgres_changes",{event:"*",schema:"public",table:"pacientes"},h).on("postgres_changes",{event:"*",schema:"public",table:"pedidos"},h).subscribe()}

/* ---------- login ---------- */
function renderLogin(msg=""){
  document.getElementById("login").innerHTML=`<div class="logo"><div class="logo-mark">${ICON.heart}</div><div><b>Gabinete do Povo</b><span>Adriano Cardoso – O Homem da Saúde</span></div></div>
  <div class="eyebrow">Saúde Inteligente · Eunápolis</div>
  <h1 class="hero-t">Saúde que chega<br>em <em>cada bairro.</em></h1>
  <p class="hero-s">Cadastro de pacientes por bairro: cirurgias, exames e consultas. Acompanhe a fila e tudo o que cada bairro fez, em tempo real.</p>
  <form class="login-box" id="lf" novalidate>
    <div class="fld"><label>Entrar como</label><select id="lu"><option value="admin">Administrador</option>${BAIRROS.map(b=>`<option value="${esc(b.slug)}">Bairro ${esc(b.nome)}</option>`).join("")}</select></div>
    <div class="fld" id="lpBox"><label>Senha do administrador</label><input id="lp" type="password" autocomplete="current-password" placeholder="Digite a senha"></div>
    <div class="err-msg" id="lerr">${esc(msg)}</div>
    <button class="btn full" type="submit" id="lb">Entrar</button>
  </form>
  <p class="demo-note">Acesso restrito. Dados de saúde protegidos conforme a LGPD.<br>Desenvolvido por RS Fintech</p>`;
  try{const last=localStorage.getItem("gp_last");if(last)document.getElementById("lu").value=last}catch(e){}
  const lu=document.getElementById("lu"),lpBox=document.getElementById("lpBox");const tog=()=>{lpBox.style.display=lu.value=="admin"?"":"none";document.getElementById("lerr").textContent=""};lu.onchange=tog;tog();
  document.getElementById("lf").onsubmit=async e=>{e.preventDefault();const u=document.getElementById("lu").value,p=document.getElementById("lp").value,b=document.getElementById("lb"),er=document.getElementById("lerr");
    const adm=u=="admin";
    if(adm&&!p){er.textContent="Digite a senha";return}
    b.disabled=true;b.textContent="Entrando…";er.textContent="";
    const{error}=await sb.auth.signInWithPassword({email:u+MAIL,password:adm?p:"gp-"+u+"-acesso-bairro"});
    if(error){b.disabled=false;b.textContent="Entrar";er.textContent=error.message.includes("Invalid")?"Senha incorreta":"Erro ao entrar. Tente novamente.";return}
    try{localStorage.setItem("gp_last",u)}catch(e){}
    boot();
  };
}
async function boot(){
  const{data:{session}}=await sb.auth.getSession();
  if(!session){showLogin();return}
  document.getElementById("login").innerHTML='<div class="spin"></div>';
  try{await loadData()}catch(e){console.error(e);showLogin("Não foi possível carregar os dados.");return}
  ME=S.users.find(u=>u.id==session.user.id);
  if(!ME){await sb.auth.signOut();showLogin("Este acesso não tem permissão.");return}
  VIEW=ME.papel=="admin"?"painel":"cadastrar";UI={q:"",sit:"Todos",cat:"Todas",bairro:"Todos",lim:40};
  document.body.classList.remove("on-login");document.getElementById("login").hidden=true;document.getElementById("app").hidden=false;
  document.getElementById("sub").textContent=ME.papel=="admin"?"Saúde Inteligente · Administrador":"Saúde Inteligente · "+ME.bairro;
  document.getElementById("me").innerHTML=av(ME.nome,ME.id);
  fx.stop();render();realtime();window.scrollTo(0,0);enviarFila();
}
function showLogin(msg){document.body.classList.add("on-login");ME=null;document.getElementById("app").hidden=true;document.getElementById("login").hidden=false;renderLogin(msg);fx.start();window.scrollTo(0,0)}

/* ---------- eventos ---------- */
document.addEventListener("click",async e=>{
  const t=e.target.closest("[data-act],[data-go],[data-sit],[data-cat],[data-chart],[data-seg]");if(!t)return;
  if(t.dataset.seg){const pf=t.dataset.pf,c=t.dataset.seg,root=t.closest("form");root.querySelector("#"+pf+"cat").value=c;
    t.parentElement.querySelectorAll("button").forEach(b=>b.classList.toggle("on",b==t));
    root.querySelector("#"+pf+"dl").innerHTML=CATS[c].tipos.map(x=>`<option value="${x}">`).join("");root.querySelector("#"+pf+"tipo").value="";
    root.querySelector("#"+pf+"tipoL").textContent=c=="Consulta"?"Especialidade *":c=="Exame"?"Qual exame *":"Qual cirurgia *";return}
  if(t.dataset.go){closeSheet();return go(t.dataset.go)}
  if(t.dataset.sit){UI.sit=t.dataset.sit;UI.lim=40;return render()}
  if(t.dataset.cat){UI.cat=t.dataset.cat;UI.lim=40;return render()}
  if(t.dataset.chart){CHART=t.dataset.chart;if(!sheetOpen())render();return}
  const a=t.dataset.act,id=t.dataset.id;
  if(a=="close")closeSheet();
  else if(a=="pac")shPac(id);
  else if(a=="bairro")shBairro(id);
  else if(a=="novo")shNovo();
  else if(a=="perfil")shPerfil();
  else if(a=="addped")addPedForm(id);
  else if(a=="fila")enviarFila(true);
  else if(a=="limpar"){lsSet(dKey(),null);closeSheet();render();toast("Formulário limpo")}
  else if(a=="mais"){UI.lim+=40;render()}
  else if(a=="sair"){closeSheet();if(chan)sb.removeChannel(chan);await sb.auth.signOut();showLogin()}
  else if(a=="upd"){
    const x=S.peds.find(p=>p.id==id),ns=document.getElementById("s-"+id).value,nd=document.getElementById("d-"+id).value;
    if(ns=="Agendada"&&!nd){toast("Informe a data do atendimento",false);return}
    const data=(ns=="Aguardando")?null:(nd||null);
    if(ns==x.sit&&(data||"")==x.data){toast("Nada foi alterado",false);return}
    t.disabled=true;t.textContent="…";
    const{error}=await sb.from("pedidos").update({sit:ns,data}).eq("id",id);
    if(error){console.error(error);toast("Não foi possível salvar",false);t.disabled=false;t.textContent="Salvar";return}
    await loadData();toast("Situação atualizada");DIRTY=true;shPac(x.pid);
  }
  else if(a=="del"){
    if(t.dataset.ok!="1"){t.dataset.ok="1";t.textContent="Toque de novo para excluir definitivamente";return}
    const{error}=await sb.from("pacientes").delete().eq("id",id);
    if(error){toast("Não foi possível excluir",false);return}
    await loadData();closeSheet();render();toast("Paciente excluído");
  }
});
document.addEventListener("input",e=>{const m=e.target.dataset&&e.target.dataset.mask;if(!m)return;const f={cpf:mCPF,tel:mTel,sus:mSUS}[m];const v=f(e.target.value);if(v!==e.target.value)e.target.value=v});
document.addEventListener("keydown",e=>{if(e.key=="Escape")closeSheet()});
sb.auth.onAuthStateChange(ev=>{if(ev=="SIGNED_OUT"&&ME)showLogin()});

/* ---------- partículas (tela de entrada) ---------- */
const fx=(()=>{const c=document.getElementById("fx"),x=c.getContext("2d");let W,H,pts=[],on=false,raf;
  const dpr=Math.min(2,window.devicePixelRatio||1);
  function size(){W=c.width=innerWidth*dpr;H=c.height=innerHeight*dpr;c.style.width=innerWidth+"px";c.style.height=innerHeight+"px";
    const n=Math.round(Math.min(90,innerWidth/9));pts=Array.from({length:n},()=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.25*dpr,vy:(-.15-Math.random()*.35)*dpr,r:(.6+Math.random()*1.8)*dpr,a:.15+Math.random()*.55,g:Math.random()<.6}))}
  function frame(){x.clearRect(0,0,W,H);
    for(const p of pts){p.x+=p.vx;p.y+=p.vy;if(p.y<-10){p.y=H+10;p.x=Math.random()*W}if(p.x<-10)p.x=W+10;if(p.x>W+10)p.x=-10;x.beginPath();x.arc(p.x,p.y,p.r,0,7);x.fillStyle=p.g?`rgba(77,141,255,${p.a})`:`rgba(255,255,255,${p.a*.6})`;x.fill()}
    for(let i=0;i<pts.length;i++)for(let j=i+1;j<pts.length;j++){const a=pts[i],b=pts[j],d=Math.hypot(a.x-b.x,a.y-b.y);if(d<110*dpr){x.strokeStyle=`rgba(77,141,255,${.12*(1-d/(110*dpr))})`;x.lineWidth=dpr*.7;x.beginPath();x.moveTo(a.x,a.y);x.lineTo(b.x,b.y);x.stroke()}}
    if(on)raf=requestAnimationFrame(frame)}
  addEventListener("resize",()=>{if(on)size()});
  return{start(){if(on)return;on=true;c.style.display="";size();frame()},stop(){on=false;cancelAnimationFrame(raf);c.style.display="none"}}})();

/* ---------- início ---------- */
document.getElementById("topMark").innerHTML=ICON.heart.replace('width="24" height="24"','width="18" height="18"');
(async()=>{document.body.classList.add("on-login");fx.start();document.getElementById("login").innerHTML='<div class="spin"></div>';
  try{await loadBairros()}catch(e){console.error(e)}
  boot();})();
