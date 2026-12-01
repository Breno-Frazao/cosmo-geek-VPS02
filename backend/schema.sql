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
('My Little Pony Twilight Sparkle Bishoujo', 'Estátua Colecionável(Escala 1/7)', 'Estátua em PVC (aprox. 21,5 cm) com uniforme escolar, cabelos longos com mechas roxas e miniatura pônei flutuante na base.', 'Kotobukiya (Licença Oficial Hasbro)',1.237,59, 1,'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ5sc-GxI8TnOvoZO9rA1MPzVPh_2BFiyATXps48w-cdg&s=10'),
('My Little Pony Pinkie Pie Bishoujo', 'Estátua Colecionável(Escala 1/7)', 'Estátua em PVC (aprox. 21,5 cm) em pose alegre, com saia de babados, cabelos rosas cacheados e miniatura pônei na base.', 'Kotobukiya (Licença Oficial Hasbro)',4.618,65, 1, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTO4A8B6pLH7bnGZa2ZyT-4jebpJGefbXzqbxxoS8hc1w&s=10'),
('My Little Pony Applejack Bishoujo', 'Estátua Colecionável(Escala 1/7)', 'Estátua em PVC (aprox. 21,5 cm) em visual country com chapéu de cowboy, camisa xadrez, saia jeans, botas e miniatura pônei.', 'Kotobukiya (Licença Oficial Hasbro)', 1.630,63, 1, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ_uaf8b0szR2ubNk_23vb79B9HULBp9NzpCI77La1iSA&s=10'),
('My Little Pony Rarity Bishoujo', 'Estátua Colecionável(Escala 1/7)', 'Estátua em PVC (22 cm) com vestido elegante, cabelos roxos com pintura gradiente, salto translúcido e pônei com acabamento perolado.', 'Kotobukiya (Licença Oficial Hasbro)', 1.848,77, 1, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSwY4gZkcwZTiUPf57_fffyCC4IJ92TqOP1RoLrMqypiw&s=10'),
('My Little Pony Fluttershy Bishoujo', 'Estátua Colecionável(Escala 1/7)', 'Estátua em PVC (aprox. 22 cm) com vestido fluido em tons pastel, detalhes de borboletas, cabelos rosas longos e miniatura pônei.', 'Kotobukiya (Licença Oficial Hasbro)', 1.664,86, 1, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSfvtLcthLeTD6mQDaCuuy6PbnLbjRKammeOoQvxMNFrw&s=10'),
('My Little Pony Rainbow Dash Bishoujo', 'Estátua Colecionável(Escala 1/7)', 'Estátua em PVC (23 a 24 cm) em pose esportiva com jaqueta curta, cabelos arco-íris translúcidos e miniatura pônei na base.', 'Kotobukiya (Licença Oficial Hasbro)', 1.336,36, 1, 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSG0pMSwCn4ctIwIz-Z-FMNe1_YhEumI0YGM0UnpCV4drWD4HVt1ua7Dhw&s=10');