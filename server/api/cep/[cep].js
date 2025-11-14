import { defineEventHandler } from 'h3'
import { $fetch } from 'ofetch'

export default defineEventHandler(async (event) => {




     const cep = event.context.params.cep


     if( !/^\d{8}$/.test(cep)){
        return {error: "CEP inválido"  }
     }

     const url = `https://viacep.com.br/ws/${cep}/json/`

     try{

     const data = await $fetch(url)

     if(data.error){
        return {erro: true , error: "CEP não encontrado"}
        }

     return data

    } catch (e){
        return {error: "Erro ao consultar CEP"}
    }

     
})