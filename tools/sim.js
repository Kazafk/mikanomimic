// Simulateur : joue des parties complètes sans navigateur pour vérifier l'équilibrage.
// Usage : node tools/sim.js index.html <parties> <rand|midas|fureur|chrono|egide> <boucles> [secondesDeClics] [clicsParSeconde]
// Sortie par boucle : min = durée en minutes, st = meilleur étage, cur = étage final, boss = reliques,
// deaths = défaites cumulées, lv = niveaux d'équipe achetés, gold = or restant.
const fs=require("fs"),vm=require("vm");
const src=fs.readFileSync(process.argv[2],"utf8").match(/<script>([\s\S]*?)<\/script>/)[1];
const RUNS=+process.argv[3]||3,MODE=process.argv[4]||"rand",LOOPS=+process.argv[5]||1,CS=process.argv[6]===undefined?600:+process.argv[6],CPS=+process.argv[7]||4;
function mkEl(){const store={classList:{add(){},remove(){},toggle(){},contains(){return false}},style:{setProperty(){}}};const kids={};
 return new Proxy(store,{get(t,k){if(k in t)return t[k];if(k==="getBoundingClientRect")return()=>({left:0,top:0,width:0,height:0});
  if(["appendChild","addEventListener","remove","focus","setAttribute","select"].includes(k))return()=>{};if(k==="querySelector")return()=>kids.q||(kids.q=mkEl());
  if(["firstChild","lastChild","parentNode"].includes(k))return kids[k]||(kids[k]=mkEl());return undefined},set(t,k,v){t[k]=v;return true}})}
function run(){
 const els={};let T=1e12,tickFn=null;
 const ctx={document:{getElementById:id=>els[id]||(els[id]=mkEl()),createElement:()=>mkEl(),addEventListener(){},hidden:false},
  window:{addEventListener(){}},navigator:{},localStorage:{getItem:()=>null,setItem(){}},performance:{now:()=>T},
  Date:{now:()=>T},setInterval:f=>{tickFn=f},setTimeout:()=>0,clearTimeout(){},Math,console,isFinite,JSON,Object,Array,Error};
 vm.createContext(ctx);vm.runInContext(src,ctx);const g=e=>vm.runInContext(e,ctx);
 g("S.autoBuy=true");if(MODE!=="rand")g("S.fav='"+MODE+"'");
 const out=[];let t0=0,first=null,acc=0,i=0;
 for(;i<12*36000&&out.length<LOOPS;i++){T+=100;
  if(i<CS*10||i-t0<1200){acc+=CPS/10;while(acc>=1){acc--;els.act.onclick()}}
  tickFn();
  if(MODE==="rand")g("while(S.pend.length)choose(Math.random()<.5?0:1)");
  if(first===null&&g("S.real")>0)first=Math.round(i/10);
  if(g("ngp")){out.push({min:Math.round((i-t0)/600),st:g("S.best"),boss:g("S.relics"),deaths:g("S.deaths"),cur:g("S.stage"),opens:g("S.opens"),fort:g("S.sp.fortune||0"),lv:g("S.up.auto+S.up.dps+S.up.regen+S.up.hp"),gold:g("fmt(S.gold)")});t0=i;g("bless(blOpts.slice().sort((a,b)=>({dmg:0,hp:0,gold:1,xp:2,luck:3})[a]-({dmg:0,hp:0,gold:1,xp:2,luck:3})[b]||S.bl[a]-S.bl[b])[0])")}
 }
 if(out.length<LOOPS)out.push({stuck:true,min:Math.round((i-t0)/600),stage:g("S.stage"),ch:g("chance()"),deaths:g("S.deaths"),cur:g("S.stage"),relics:g("S.relics")});
 return{first,out};
}
for(let r=0;r<RUNS;r++){const x=run();console.log(MODE,"1er coffre",x.first+"s",JSON.stringify(x.out))}
