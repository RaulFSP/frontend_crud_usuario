const apiPath = "https://crudcrud.com/api/3bf9e1d5139549e582047d64cdf71a0e/clientes"

export const getElementById = (id) => {
    return document.getElementById(id)
}

export async function createCliente(cliente) {
    const resp = await fetch(apiPath, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(cliente)
    })
    if (!resp.ok) {
        throw new Error(`${resp.status} - Não foi possível criar cliente`)
    }
}

export async function removerCliente(id) {
    const resp = await fetch(apiPath.concat("/",id), {
        method: "DELETE"
    })
    if (!resp.ok) {
        throw new Error(`Não foi possível deletar cliente\n${resp.status}`)
    }
    
}

export async function showClientes() {
    const resp = await fetch(apiPath, {
        method: "GET"
    })
    if (!resp.ok) {
        throw new Error(`${resp.status} - Não foi possível mostrar os clientes`)
    }
    const respData = await resp.json()
    return respData
}

export function popularTabela(clientesTableBody, clientes) {
    clientesTableBody.innerHTML = ""
    clientes.forEach(cliente => {
        const tr = document.createElement("tr")
        tr.dataset.id = cliente._id
        tr.innerHTML = `
        <td>${cliente.nome}</td>
        <td>${cliente.email}</td>
        <td>${cliente._id}</td>
        <td><button class="btn btn-outline-danger rounded-0 btn-deletar">Deletar</button></td>
        `
        clientesTableBody.appendChild(tr)
    })
}