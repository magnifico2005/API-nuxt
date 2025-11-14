<template>
  <div class="page">
    <h1>APP_CEP_NUXT</h1>

    <div class="form">
    <ClientOnly>
      <input
        v-model="cep"
        v-maska="'#####-###'"
        class="input"
        type="text"
        placeholder="Digite o CEP"
        @keyup.enter="buscarCepAction"
      />
</ClientOnly>
      <button class="button" @click="buscarCepAction">Buscar</button>
      <button class="button" @click="limpar">Limpar</button>
    </div>


     <h2>Buscar por endereço</h2>
     <div class="form ">
       <select v-model="uf" class="select">
       <option disabled value="UF">UF</option>
       <option v-for="sigla in ufs" key="sigla" :value="sigla">{{ sigla }}</option>
       </select>

       <input
       v-model="cidade"
       class="input"
       type="text"
       placeholder="Cidade"/>   
     </div>
       <input
       v-model="rua"
       class="input"
       type="text"
       placeholder="Digite o nome da Rua"   
       @input="onChangeRua"/>

        <ul v-if="sugestoes.length" class="sugestoes">
        <li
        v-for="item  in sugestoes"
        :key="item.cep + item.logradouro"
        @click="selecionarEndereco(item)">

        {{  item.logradouro }} - {{  item.bairro }} - ({{  item.localidade }} - {{ item.uf }})
        -  CEP: {{ item.cep }}
        </li>
        </ul>

       <!-- RESULTADO GERAL --> 

    <div v-if="resultado" class="resultado">
      <h2>Resultado</h2>

      <p><b>Logradouro:</b> {{ resultado.logradouro }}</p>
      <p><b>Bairro:</b> {{ resultado.bairro }}</p>
      <p><b>Cidade:</b> {{ resultado.localidade }}</p>
      <p><b>UF:</b> {{ resultado.uf }}</p>
    </div>
  </div>
</template>

<script setup>
//importações
import { ref } from 'vue'
import { buscarCep, buscarEnderecos } from '~/services/cepServices'


// CEP Variáveis reativas
const cep = ref('')
const resultado = ref(null)

//Endereco

const uf =ref('SC')
const cidade =ref('Florianópolis')
const rua =ref('')
const sugestoes =ref([])


const ufs = [
  'AC', 'AL', 'AP', 'AM', 'BA', 'CE', 'DF', 'ES',
  'GO', 'MA', 'MT', 'MS', 'MG', 'PA', 'PB', 'PR',
  'PE', 'PI', 'RJ', 'RN', 'RS', 'RO', 'RR', 'SC',
  'SP', 'SE', 'TO'
]


// Função de busca
async function buscarCepAction() {
 const res = await buscarCep(cep.value)

 console.log(res)

 if(res.erro){
    console.log("dentro do if")

    alert("CEP não encontrado")
    return
 }



  resultado.value = res
}

// Função para limpar os campos
function limpar() {
  cep.value = ''
  resultado.value = null
}

//quando o usuário digitar a rua , buscar sugestões

async  function onChangeRua() {
    sugestoes.value = await buscarEnderecos(uf.cidade, cidade.value, rua.value)
}

// quando clicar em uma sugestão

function selecionarEndereco(){
    resultado.value = item
    cep.value = item.cep
    rua.value = item.rua
    rua.value = item.logradouro || ''
    sugestoes.value = []

}

</script>

<style>
.page {
  max-width: 600px;
  margin: 40px auto;
  padding: 20px;
  font-family: Arial;
}

h1 {
  margin-bottom: 20px;
}

h2 {
  margin-top: 30px;
  margin-bottom: 10px;
}

.form {
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
}

.input {
  flex: 1;
  padding: 8px;
  font-size: 16px;
}

.button {
  padding: 8px 14px;
  cursor: pointer;
}

.resultado {
  margin-top: 20px;
  padding: 15px;
  border: 1px solid #ccc;
}
.select {
  padding: 8px;
  font-size: 16px;
}
.sugestoes {
  list-style: none;
  padding: 0;
  margin-top: 5px;
  margin-bottom: 15px;
  border: 1px solid #ccc;
  max-height: 200px;
  overflow-y: auto;
}

.sugestoes li {
  padding: 8px;
  cursor: pointer;
}

.sugestoes li:hover {
  background-color: #f0f0f0;
}
</style>
