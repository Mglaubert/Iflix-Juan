create table gerente(
matricula_ger VARCHAR(20) primary key,
nome_ger VARCHAR(255),
senha_ger VARCHAR(10)
);

create table usuario(
matricula VARCHAR(20) primary key,
nome VARCHAR(255),
senha varchar(50),
matricula_ger VARCHAR(20),
foreign key (matricula_ger) references gerente(matricula_ger)
);

create table conteudo(
id_cont SERIAL primary key,
titulo VARCHAR(255),
tipo VARCHAR(255),
genero VARCHAR(255),
matricula_ger VARCHAR(20),
foreign key (matricula_ger) references gerente(matricula_ger)
);

create table avaliacao(
cod_nota VARCHAR(1) primary key,
comentario VARCHAR(500),
matricula VARCHAR(20),
id_cont int,
foreign key (matricula) references usuario(matricula),
foreign key (id_cont) references conteudo(id_cont)
);

create table repertorio_sc(
id_reper int primary key,
tema VARCHAR(255),
descricao VARCHAR(500),
matricula_ger VARCHAR(20),
foreign key (matricula_ger) references gerente(matricula_ger)
);

create table reper_cont(
id_reper int,
id_cont int,
PRIMARY KEY (id_reper, id_cont),
FOREIGN KEY (id_reper) REFERENCES repertorio_sc(id_reper),
FOREIGN KEY (id_cont) REFERENCES conteudo(id_cont)
);