import { DatabaseSync } from 'node:sqlite';
let input='';
for await (const chunk of process.stdin) { input+=chunk; }
const {code,cases}=JSON.parse(input);
const outputs=[];
for(const test of cases){
  const db=new DatabaseSync(':memory:',{allowExtension:false});
  try{
    db.exec(`CREATE TABLE clientes(id INTEGER PRIMARY KEY,nome TEXT,cidade TEXT);
      CREATE TABLE vendas(id INTEGER PRIMARY KEY,cliente_id INTEGER REFERENCES clientes(id),estado TEXT,total INTEGER);
      INSERT INTO clientes VALUES(1,'Ana','Porto'),(2,'Rui','Lisboa'),(3,'Inês','Porto'),(4,'Eva',NULL);
      INSERT INTO vendas VALUES(1,1,'paga',1200),(2,1,'cancelada',500),(3,2,'paga',2500),(4,3,'paga',0),(5,2,'pendente',900);`);
    if(test.seed==='extra')db.exec(`INSERT INTO clientes VALUES(5,'Tomás',NULL); INSERT INTO vendas VALUES(6,5,'paga',1200),(7,5,'pendente',100);`);
    if(test.seed==='empty')db.exec(`DELETE FROM vendas;`);
    if(test.setup)db.exec(test.setup); // fixtures da escola, nunca recebidas do aluno
    // Node SQLite authorizer: deny all capabilities except SELECT/READ/functions.
    // Read-only + no functions touching files/extensions/virtual tables.
    const writable=new Set(test.writeTables||[]);
    db.exec(`PRAGMA query_only=${writable.size?'OFF':'ON'}; PRAGMA trusted_schema=OFF;`);
    db.setAuthorizer((action,arg1,arg2)=>{
      if(action===21 || action===20 || action===33) return 0; // SELECT, READ, RECURSIVE
      if(action===31){const name=(arg2||arg1||'').toLowerCase();return ['count','sum','total','coalesce','ifnull','min','max','avg','lower','upper','length','abs','round','row_number','rank','dense_rank','lag'].includes(name)?0:1;}
      if(writable.size){
        if([22,32].includes(action))return 0; // transações e savepoints
        if([18,23].includes(action)&&arg1==='sqlite_master')return 0; // catálogo interno de CREATE
        if([18,23,9,2].includes(action)&&writable.has(arg1))return 0;
        if(action===1&&writable.has(arg2))return 0; // CREATE INDEX na tabela autorizada
        if(action===27&&arg1===test.indexName)return 0; // REINDEX implícito do índice autorizado
      }
      return 1;
    });
    if(writable.size){
      db.exec(code);
      db.setAuthorizer(()=>0); // observação de autoria da escola, após terminar o código
      const query=test.observeIndex?`SELECT '${test.indexName}' AS name,name AS column_name FROM pragma_index_info('${test.indexName}') ORDER BY seqno`:test.observe;
      const observation=db.prepare(query);observation.setReturnArrays(true);
      const rows=observation.all();if(rows.length>500)throw Error('Limite de 500 linhas excedido.');
      outputs.push({status:'ok',actual:rows,columns:observation.columns().map(c=>c.name)});
      continue;
    }
    const statement=db.prepare(code);
    statement.setReturnArrays(true);
    const rows=[];
    for(const row of statement.iterate()){if(rows.length>=500)throw Error('Limite de 500 linhas excedido.');rows.push(row);}
    outputs.push({status:'ok',actual:rows,columns:statement.columns().map(c=>c.name)});
  }catch(error){const message=String(error.message).slice(0,600);outputs.push({status:/syntax|incomplete input|unrecognized token/.test(message)?'syntax':'runtime',message});}
  finally{db.close();}
}
process.stdout.write(JSON.stringify(outputs));
