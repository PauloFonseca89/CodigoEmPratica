export const schema=`clientes(id INTEGER PRIMARY KEY, nome TEXT, cidade TEXT)
vendas(id INTEGER PRIMARY KEY, cliente_id INTEGER, estado TEXT, total INTEGER)
clientes: (1,'Ana','Porto'), (2,'Rui','Lisboa'), (3,'Inês','Porto'), (4,'Eva',NULL)
vendas: (1,1,'paga',1200), (2,1,'cancelada',500), (3,2,'paga',2500),
        (4,3,'paga',0), (5,2,'pendente',900)
Variante extra: cliente (5,'Tomás',NULL), vendas (6,5,'paga',1200), (7,5,'pendente',100).
Escrita: quando indicado, reservas(id PRIMARY KEY, cliente NOT NULL,
quantidade INTEGER NOT NULL CHECK(quantidade>0)); estado inicial no enunciado.
Cada caso repõe a base. Não há acesso a bases ou ficheiros pessoais.`;
