import {readFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import path from 'node:path';
import {lessons as java} from '../public/content/java.js';
import {lessons as sql} from '../public/content/sql.js';
import {lessons as security} from '../public/content/security.js';
import {grade} from '../runtime/grade.mjs';
import {runSQL} from '../server.mjs';
import {summarize} from '../public/evaluator.js';
const [id,file]=process.argv.slice(2),lesson=[...java,...sql,...security].find(l=>l.id===id);
if(!lesson||!['Solucao.java','relatorio.sql','solucao.py'].includes(file))throw Error('Projeto desconhecido.');
const source=await readFile(path.resolve(file),'utf8');
// Os caminhos do runtime são relativos à raiz da instalação, nunca ao aluno.
process.chdir(fileURLToPath(new URL('../',import.meta.url)));
const result=lesson.language==='sql'?summarize(lesson.solo.cases,await runSQL(source,lesson.solo.cases)):await grade(source,lesson.solo,'submit');
console.log(JSON.stringify(result,null,2));if(result.status!=='passed')process.exitCode=1;
