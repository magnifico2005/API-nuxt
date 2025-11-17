export async function buscarCep(cep) {
    if(!cep) return null

    cep = cep.replace('-', '')

    const result = await $fetch(`/api/cep/${cep}`)
  
    return result
    
}

export async function buscarEnderecos(uf, cidade, rua) {
  return await $fetch('/api/endereco', {
    method: 'GET',
    query: {
      uf,
      cidade,
      rua
    }
  })
}
