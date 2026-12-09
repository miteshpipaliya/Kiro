import { cp, mkdir, rm, lstat } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = dirname(dirname(fileURLToPath(import.meta.url)));
const target = join(root, 'www');
const required = ['index.html','app.js','curriculum.js','style.css','pwa.js','manifest.webmanifest','icon.svg','icons','data'];
const optional = ['config.js','native.js','dock.js','anatomy.js'];
const sources = [];
for (const name of [...required, ...optional]) {
  try {
    const stat = await lstat(join(root,name));
    if (stat.isSymbolicLink()) throw new Error(`Symlink not allowed: ${name}`);
    sources.push(name);
  } catch (e) {
    if (e.code !== 'ENOENT' || required.includes(name)) throw e;
  }
}
await rm(target,{recursive:true,force:true});
await mkdir(target,{recursive:true});
for (const name of sources) await cp(join(root,name),join(target,name),{recursive:true,errorOnExist:true,force:false,filter:async path=>{if ((await lstat(path)).isSymbolicLink()) throw new Error(`Symlink not allowed: ${path}`);return true;}});
console.log(`Bundled ${sources.length} allowlisted web assets into www/`);
