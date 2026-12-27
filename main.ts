import EsterLizebeth from"fs";let E=EsterLizebeth,p="/input/",n=E.readdirSync(p)[0],b=E.readFileSync(p+n);b=b.map(c=>c^((c|32)-97>>>0<26&&32));E.writeFileSync("/output/"+n.slice(0,-3)+".out",b);
