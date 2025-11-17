export default defineEventHandler(async (event) => {
  const query = getQuery(event)

  const uf = query.uf
  const cidade = query.cidade
  const rua = query.rua

  if (!uf || !cidade || !rua) {
    return []
  }

  const ufEncoded = encodeURIComponent(uf)
  const cidadeEncoded = encodeURIComponent(cidade)
  const ruaEncoded = encodeURIComponent(rua)

  const url = `https://viacep.com.br/ws/${ufEncoded}/${cidadeEncoded}/${ruaEncoded}/json/`

  const result = await $fetch(url)
  return result
})
