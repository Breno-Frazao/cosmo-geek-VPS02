const API_URL = "http://localhost:3000" 

const modalCadastro = document.getElementById("modalCadastro") 
const btnCadastrar = document.getElementById("btnCadastrar") 
const btnCancelar = document.getElementById("btnCancelar") 
const formfigure= document.getElementById("formfigure") 
const listarFigures = document.getElementById("listarFigures") 
const mensagemVazia = document.getElementById("mensagemVazia") 

let idEditando = null 

btnCadastrar.addEventListener("click", () => {
    idEditando = null 
    formfigure.reset() 
    modalCadastro.showModal() 
}) 

btnCancelar.addEventListener("click", () => {
    modalCadastro.close() 
    formfigure.reset() 
}) 

modalCadastro.addEventListener("close", () => {
    idEditando = null 
    formfigure.reset() 
}) 

// Carregar as Figures do BD (GET)
async function carregarFigures() {
    try {
        const resposta = await fetch(API_URL + '/listar') 
        const figures = await resposta.json() 

        listarFigures.innerHTML = "" 

        if (figures.length === 0) {
            mensagemVazia.hidden = false 
            listarFigures.appendChild(mensagemVazia) 
            return 
        }

        mensagemVazia.hidden = true 

        figures.forEach(figure => {
            criarCard(figure) 
        }) 
    } catch (erro) {
        console.error("Erro ao carregar figures:", erro) 
        alert("Não foi possível conectar ao servidor") 
    }
}

formfigure.addEventListener("submit", async (evento) => {
    evento.preventDefault() 
    if (idEditando) {
        await atualizarFigure(idEditando) 
    } else {
        await cadastrarFigure() 
    }
}) 

// Cadastrar novo figure (POST)
async function cadastrarFigure() {
    const novaFigure = {
        nome: document.getElementById("nome").value.trim(),
        categoria: document.getElementById("categoria").value.trim(),
        descricao: document.getElementById("descricao").value.trim(),
        marca: document.getElementById("marca").value.trim(),
        quantidade: Number(document.getElementById("quantidade").value),
        imagem_url: document.getElementById("imagem").value.trim(),
        preco: Number(document.getElementById("preco").value)
    } 

    try {
        const resposta = await fetch(API_URL + '/cadastrar', {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(novaFigure)
        }) 

        if (resposta.ok) {
            formfigure.reset() 
            modalCadastro.close() 
            carregarFigures() 
        } else {
            alert("Erro ao salvar figure. Verifique o BD.") 
        }
    } catch (erro) {
        console.error("Erro na requisição:", erro) 
        alert("Erro de conexão com o servidor") 
    }
}

// Atualizar figure existente (PUT)
async function atualizarFigure(id) {
    const figureAtualizada = {
        nome: document.getElementById("nome").value.trim(),
        categoria: document.getElementById("categoria").value.trim(),
        descricao: document.getElementById("descricao").value.trim(),
        marca: document.getElementById("marca").value.trim(),
        quantidade: Number(document.getElementById("quantidade").value),
        imagem_url: document.getElementById("imagem").value.trim(),
        preco: Number(document.getElementById("preco").value)
    } 

    try {
        const resposta = await fetch(API_URL + '/atualizar/' + id, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(figureAtualizada)
        }) 

        if (resposta.ok) {
            modalCadastro.close() 
            carregarFigures()
        } else {
            alert("Erro ao atualizar figure. Verifique o BD.") 
        }
    } catch (erro) {
        console.error("Erro na requisição:", erro) 
        alert("Erro de conexão com o servidor") 
    }
}

// Deletar figure (DELETE)
async function deletarFigure(id) {
    console.log("  ", id)
    try {
        const resposta = await fetch(API_URL + '/deletar/' + id, {
            method: "DELETE"
        }) 

        if (resposta.ok) {
            carregarFigures() 
        } else {
            alert("Erro ao deletar figure") 
        }
    } catch (erro) {
        console.error("Erro na requisição:", erro) 
        alert("Erro de conexão com o servidor") 
    }
}

// Criar o card na tela
function criarCard(figure) {
    mensagemVazia.hidden = true 
    const card = document.createElement("article") 
    card.classList.add("card-figure") 

    const capa = document.createElement("div") 
    capa.classList.add("capa") 

    const imagemCapa = document.createElement("img") 
 
    imagemCapa.src = figure.imagem_url || figure.imagem
    imagemCapa.alt = figure.nome 
    capa.appendChild(imagemCapa) 

    const info = document.createElement("div") 
    info.classList.add("info-figures") 

    const nome = document.createElement("h3") 
    nome.textContent = figure.nome 

    const pCategoria = document.createElement("p") 
    pCategoria.textContent = "Categoria: " + figure.categoria 

    const pDescricao = document.createElement("p") 
    pDescricao.textContent = "Descrição: " + figure.descricao 

    const pMarca = document.createElement("p") 
    pMarca.textContent = "Marca: " + figure.marca 

    const pQuantidade = document.createElement("p") 
    pQuantidade.textContent = "Quantidade: " + figure.quantidade 

    const valor = document.createElement("strong") 
    valor.classList.add("preco") 
    valor.textContent = Number(figure.preco).toLocaleString("pt-BR", { style: "currency", currency: "BRL" }) 

    const acoesCard = document.createElement("div") 
    acoesCard.classList.add("acoes-card") 

    // Botão Editar
    const btnEditar = document.createElement("button") 
    btnEditar.type = "button" 
    btnEditar.classList.add("btn-editar") 
    btnEditar.textContent = "Editar" 

    btnEditar.addEventListener("click", () => {
        idEditando = figure.id
        document.getElementById("nome").value = figure.nome 
        document.getElementById("categoria").value = figure.categoria 
        document.getElementById("descricao").value = figure.descricao 
        document.getElementById("marca").value = figure.marca 
        document.getElementById("quantidade").value = figure.quantidade 
        document.getElementById("imagem").value = figure.imagem_url 
        document.getElementById("preco").value = figure.preco 
        
        modalCadastro.showModal()  
    }) 

    // Botão Excluir
    const btnExcluir = document.createElement("button") 
    btnExcluir.type = "button" 
    btnExcluir.classList.add("btn-excluir") 
    btnExcluir.textContent = "Excluir" 

    const idProduto = figure.id
    
    btnExcluir.addEventListener("click", () => deletarFigure(figure.id)) 

    acoesCard.append(btnEditar, btnExcluir) 
    info.append(nome, pCategoria, pDescricao, pMarca, pQuantidade, valor) 
    card.append(capa, info, acoesCard) 
    listarFigures.appendChild(card) 
}

carregarFigures() 
