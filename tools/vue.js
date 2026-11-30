// Écrit vue.html : une copie lisible de index.html où chaque image en base64 est remplacée par un marqueur court.
// index.html contient des lignes de plusieurs centaines de milliers de caractères : lisez vue.html, modifiez index.html.
// Usage : node tools/vue.js
const fs=require("fs");
const s=fs.readFileSync("index.html","utf8").replace(/data:image\/[a-z+]+;base64,[A-Za-z0-9+\/=]+/g,m=>"data:B64["+m.length+"]");
fs.writeFileSync("vue.html",s);
console.log("vue.html : "+s.split("\n").length+" lignes, "+s.length+" caractères (index.html : "+fs.statSync("index.html").size+" octets)");
