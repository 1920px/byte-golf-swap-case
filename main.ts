import EsterLizebeth from"fs";
let E=EsterLizebeth,p="/input/",[n]=E.readdirSync(p),b=E.readFileSync(p+n);E.writeFileSync("/output/"+n.slice(0,-3)+".out",b.map(c=>c^32*((c|32)-97>>>0<26)))
