const express = require('express');
const cors = require('cors');
const mysql = require('mysql2');

const db =  mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "db_geekstore"
})

//testar a conexão 
db.connect((erro) =>{
    if(erro){
        console.error("Erro ao conectar", erro)
    }else{
        console.log("Conectado ao BD")
    }
})

//listar todos os Figures
const monstrarFigures  = (req, res) => {
    const sql = "SELECT  id, nome, categoria, descricao, marca, quantidade, imagem_url AS imagem, preco FROM produtos"
    db.query(sql,(erro, resultados)=> {
         if(erro){
            return res.status(500).send("Erro ao consulta DB")
        }
        res.send(resultados)
    })
}
//Cadastrar Figures
const novaFigure = (req, res) =>{
    const{nome, categoria, descricao, marca, quantidade, imagem_url, preco}=req.body

    if(nome && categoria && descricao && marca && quantidade && imagem_url && preco){
        const sql = "INSERT INTO produtos (nome, categoria, descricao, marca, quantidade, imagem_url, preco) VALUES (?, ?, ?, ?, ?, ?, ?)"
        const valores = [nome, categoria, descricao, marca, quantidade, imagem_url, preco]

        db.query(sql, valores,(erro, resultados)=>{
            if(erro){
                return res.status(500).send("Erro ao inserir figure")
            }
            res.send("Figure cadastrada com Sucesso!")
        })
    }else{
        res.status(400).send("Erro: Preencha todos os campos")
    }
}

//Alterar Figure
const atualizarFigure = (req, res)=>{
    const { id } = req.params
    const{nome, categoria, descricao, marca, quantidade, imagem_url, preco} = req.body

    if(nome && categoria && descricao && marca && quantidade && imagem_url && preco){
        const sql= "UPDATE produtos SET nome = ?, categoria = ?, descricao = ?, marca = ?, quantidade = ?, imagem_url = ?, preco = ? WHERE id = ?"
        const valores = [nome, categoria, descricao, marca, quantidade, imagem_url, preco, id]

        db.query(sql, valores,(erro, resultados)=>{
            if(erro){
                return res.status(500).send("Erro ao atualizar figure")
            }
            res.send("figure atualizada com sucesso")
        })
        }else{
            res.status(400).send("Erro: Preencha todos os campos")
        }
}

const deletarFigures = (req, res)=>{
    const { id } = req.params
    const sql = "DELETE FROM produtos WHERE id = ?"

    db.query(sql,[id],(erro, resultados)=>{
        if(erro){
            return res.status(500).send("Erro ao deletar figure")
        }
        res.send("figure deletada com sucesso")
    })
}

//Middlewares

const app = express()

app.use(cors())
app.use(express.json())
app.use(express.urlencoded({extended: true}))

const porta = 3000

//rotas
app.use("/listar", monstrarFigures)
app.post("/cadastrar", novaFigure)
app.put("/atualizar/:id", atualizarFigure)
app.delete("/deletar/:id",deletarFigures)

app.listen(porta,()=>{
    console.log(`Servidor rodando! porta${porta}`)
})