-- Criar o banco de dados
CREATE DATABASE IF NOT EXISTS db_geekstore;
USE db_geekstore;

-- Criar a tabela de discos
CREATE TABLE IF NOT EXISTS produtos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    categoria VARCHAR(50) NOT NULL,
    descricao TEXT NOT NULL,
    marca VARCHAR(100) NOT NULL,
    preco DECIMAL(10, 2) NOT NULL,
    quantidade INT NOT NULL,
    imagem_url TEXT NOT NULL,
    data_lancamento DATE NULL,
    condicao VARCHAR(10) NOT NULL,
    destaque BOOLEAN DEFAULT FALSE,
    data_cadastro TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Inserção de dados de teste (Carga inicial)

INSERT INTO produtos (nome, categoria, descricao, marca, preco, quantidade, imagem_url) VALUES
('My Little Pony Twilight Sparkle Bishoujo', 'Estátua Colecionável(Escala 1/7)', 'Estátua em PVC (aprox. 21.5 cm) com uniforme escolar, cabelos longos com mechas roxas e miniatura pônei flutuante na base.', 'Kotobukiya (Licença Oficial Hasbro)',1237.59,1,'https://http2.mlstatic.com/D_NQ_NP_925047-CBT94308128161_102025-O.webp'),
('My Little Pony Pinkie Pie Bishoujo', 'Estátua Colecionável(Escala 1/7)', 'Estátua em PVC (aprox. 21.5 cm) em pose alegre, com saia de babados, cabelos rosas cacheados e miniatura pônei na base.', 'Kotobukiya (Licença Oficial Hasbro)',4618.65, 1, 'https://m.media-amazon.com/images/I/51Q5DLjWzlL.jpg'),
('My Little Pony Applejack Bishoujo', 'Estátua Colecionável(Escala 1/7)', 'Estátua em PVC (aprox. 21.5 cm) em visual country com chapéu de cowboy, camisa xadrez, saia jeans, botas e miniatura pônei.', 'Kotobukiya (Licença Oficial Hasbro)', 1630.63, 1, 'https://m.media-amazon.com/images/I/61fZ+QDAGIL.jpg'),
('My Little Pony Rarity Bishoujo', 'Estátua Colecionável(Escala 1/7)', 'Estátua em PVC (22 cm) com vestido elegante, cabelos roxo com pintura gradiente, salto translúcido e pônei com acabamento perolado.', 'Kotobukiya (Licença Oficial Hasbro)', 1848.77, 1, 'https://m.media-amazon.com/images/I/51EOftVa4KL.jpg'),
('My Little Pony Fluttershy Bishoujo', 'Estátua Colecionável(Escala 1/7)', 'Estátua em PVC (aprox. 22 cm) com vestido fluido em toncurta, cabelos arco-íris translúcidos e miniatura pônei na base.', 'Kotobukiya (Licença Oficial Hasbro)', 1336.36, 1, 'https://http2.mlstatic.com/D_NQ_NP_958985-CBT93755258595_092025-O.webp'),
('My Little Pony Rainbow Dash Bishoujo', 'Estátua Colecionável(Escala 1/7)', 'Estátua em PVC (aprox. 22 cm) com visual esportivo, cabelos coloridos, saia curta, tênis e miniatura pônei na base.', 'Kotobukiya (Licença Oficial Hasbro)', 1664.86, 1, 'https://cdn.awsli.com.br/800x800/222/222813/produto/49396256/e53fe6fb2f.jpg');