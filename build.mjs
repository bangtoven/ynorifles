import {cpSync, mkdirSync, rmSync} from 'node:fs';
rmSync('web-dist',{force:true,recursive:true});
mkdirSync('web-dist');
for (const item of ["index.html", "script.js", "style.css", "notes", "works"])
  cpSync(item,'web-dist/'+item,{recursive:true,filter:path=>!path.split('/').some(part=>part.startsWith('.'))});
