import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {packFiles} from './submissions.js';
const root=new URL('../',import.meta.url),task=JSON.parse(await readFile(new URL('task.json',root),'utf8'));
if(!task.files)throw Error('Este exercício entrega código de um ficheiro no editor.');
const files={};for(const name of Object.keys(task.files))files[name]=await readFile(new URL(name,root),'utf8');
await mkdir(new URL('.local/',root),{recursive:true});await writeFile(new URL('.local/entrega.json',root),packFiles(files));console.log('Importa .local/entrega.json no exercício autónomo da escola.');
