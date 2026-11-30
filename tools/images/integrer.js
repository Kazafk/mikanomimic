// Remplace (ou ajoute) une image dans l'objet IMG de index.html.
// Usage : node tools/images/integrer.js <clé> <fichier.webp>     ex. : node tools/images/integrer.js eisen eisen.webp
// Pour connaître les clés existantes : node tools/vue.js, puis chercher « const IMG= » dans vue.html.
const fs=require("fs"),[k,file]=process.argv.slice(2);
if(!k||!file){console.error("Usage : node tools/images/integrer.js <clé> <fichier.webp>");process.exit(1)}
let s=fs.readFileSync("index.html","utf8");
const uri="data:image/webp;base64,"+fs.readFileSync(file).toString("base64");
const re=new RegExp('"'+k+'":"data:image/[a-z+]+;base64,[A-Za-z0-9+/=]+"');
if(re.test(s)){s=s.replace(re,()=>'"'+k+'":"'+uri+'"');console.log("Image « "+k+" » remplacée.")}
else{if(!s.includes("const IMG={"))throw new Error("const IMG={ introuvable");s=s.replace("const IMG={",()=>'const IMG={"'+k+'":"'+uri+'",');console.log("Image « "+k+" » ajoutée : il reste à l'utiliser dans le code.")}
fs.writeFileSync("index.html",s);
console.log("index.html : "+Math.round(s.length/1024)+" Ko");
