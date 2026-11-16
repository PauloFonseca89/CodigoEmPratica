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
    // Node SQLite authorizer: deny all capabilities except SELECT/READ/functions.
    // Read-only + no functions touching files/extensions/virtual tables.
    db.exec('PRAGMA query_only=ON; PRAGMA trusted_schema=OFF;');
    db.setAuthorizer((action,arg1,arg2)=>{
      if(action===21 || action===20 || action===33) return 0; // SELECT, READ, RECURSIVE
      if(action===31){const name=(arg2||arg1||'').toLowerCase();return ['count','sum','total','coalesce','ifnull','min','max','avg','lower','upper','length','abs','round','row_number','rank','dense_rank'].includes(name)?0:1;}
      return 1;
    });
    const statement=db.prepare(code);
    statement.setReturnArrays(true);
    const rows=[];
    for(const row of statement.iterate()){if(rows.length>=500)throw Error('Limite de 500 linhas excedido.');rows.push(row);}
    outputs.push({status:'ok',actual:rows,columns:statement.columns().map(c=>c.name)});
  }catch(error){const message=String(error.message).slice(0,600);outputs.push({status:/syntax|incomplete input|unrecognized token/.test(message)?'syntax':'runtime',message});}
  finally{db.close();}
}
process.stdout.write(JSON.stringify(outputs));
