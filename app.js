import { getElementById, createCliente, showClientes, popularTabela, removerCliente } from "./utils.js"
import { Cliente } from "./classes.js"

const formCliente = getElementById("formCliente")
const btnCarregarClientes = getElementById("btnCarregarClientes")
const tabelaCliente = getElementById("clientes-table")
const clientesTableBody = getElementById("clientes-table-body")


btnCarregarClientes.addEventListener("click", (e) => {
    showClientes().then(clientes => popularTabela(clientesTableBody, clientes))
})


formCliente.addEventListener("submit", (e) => {
    e.preventDefault()
    const nome = e.target.nome.value.trim()
    const email = e.target.email.value.trim()
    if (nome.length === 0 || email.length === 0) {
        alert("Campos vazios!")
        return
    }
    const cliente = new Cliente(nome, email)
    createCliente(cliente)
    e.target.reset();
})



document.addEventListener("click", (e) => {
    if (!e.target.classList.contains("btn-deletar")) {
        return
    }
    const confirmarDelete = confirm("Deseja deletar esse cliente")
    if (!confirmarDelete) {
        return
    }
    const linha = e.target.closest("tr")
    const idCliente = linha.dataset.id
    removerCliente(idCliente)
    linha.remove()
})