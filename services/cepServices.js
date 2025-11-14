export async function buscarCep(cep) {
    if(!cep) return null

    cep = cep.replace('-', '')

    const result = await $fetch(`/api/cep/${cep}`)
  
    return result
    
}

export async function buscarEnderecos(uf, cidade, rua) {
    if(!uf || !cidade || !rua || rua.length < 3){
        return []
    }
    
    const url = `/api/endereco?uf=${uf}&cidade=${encodeURIComponent(cidade)}&rua=${encodeURIComponent(rua)}`

    const result = await $fetch(url)

    return Array.isArray(result) ? result :[]
}