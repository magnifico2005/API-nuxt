import {defineEventHandler , getQuery } from 'h3'
import {$fetch} from 'ofetch'


export default defineEventHandler (async (event) => {
    const {uf,cidade,rua } = getQuery(event)

    if( !uf ||!cidade || !rua){
        return[]
    }


const url = `https://viacep.com.br/ws/${uf}/${enderecoURIComponent(cidade)}/$encodeURIComponent(rua)}/json/`

const data = await $fetch(url)

return Array.isArray(data) ? data : []

})