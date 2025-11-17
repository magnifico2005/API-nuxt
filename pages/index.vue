<template>
  <div class="page">
    <h1>APP_CEP_NUXT</h1>

    <div class="form">
    <ClientOnly>
      <input
        v-model="cep"
       v-maska="{ mask: '#####-###' }"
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
     <div class="form">
  <select v-model="uf" class="select">
    <option disabled value="UF">UF</option>
    <option v-for="sigla in ufs" :key="sigla" :value="sigla">
      {{ sigla }}
    </option>
  </select>

  <input
    v-model="cidade"
    class="input"
    type="text"
    placeholder="Cidade"
  />
</div>

<!-- CAMPO DA RUA + AUTOCOMPLETE -->
<div style="position: relative;">
  <input
    v-model="rua"
    class="input"
    type="text"
    placeholder="Digite a rua"
    @input="onChangeRua"
    @blur="fecharSugestoes"
  />

  <ul
    v-if="dropdownAtivo && (sugestoes.length || carregando)"
    class="sugestoes"
    style="position: absolute; width: 100%; z-index: 50"
  >
    <!-- Loading -->
    <li v-if="carregando" class="loading">
      🔄 Carregando...
    </li>

    <!-- Lista -->
    <li
      v-for="item in sugestoes"
      :key="item.cep + item.logradouro"
      @mousedown.prevent="selecionarEndereco(item)"
    >
      <b>{{ item.logradouro }}</b> — {{ item.bairro }}
      <br />
      <small>{{ item.localidade }} - {{ item.uf }} | CEP: {{ item.cep }}</small>
    </li>
  </ul>
</div>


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
const carregando = ref(false)
const dropdownAtivo = ref(false)


const ufs = [
  'AC', 'AL', 'AP', 'AM', 'BA', 'CE', 'DF', 'ES',
  'GO', 'MA', 'MT', 'MS', 'MG', 'PA', 'PB', 'PR',
  'PE', 'PI', 'RJ', 'RN', 'RS', 'RO', 'RR', 'SC',
  'SP', 'SE', 'TO'
]

// --------------------------
// FUNÇÃO DE DEBOUNCE
// --------------------------
let timer = null
function debounce(func, delay = 400) {
  clearTimeout(timer)
  timer = setTimeout(func, delay)
}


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
   dropdownAtivo.value = true
  if(!rua.value || rua.value.length <3){
    sugestoes.value= []
    return
  }
    sugestoes.value = await buscarEnderecos(uf.value, cidade.value, rua.value)


      debounce(async () => {
    carregando.value = true

    try {
      sugestoes.value = await buscarEnderecos(
        uf.value,
        cidade.value,
        rua.value
      )
    } catch (e) {
      sugestoes.value = []
    }

    carregando.value = false
  })
}

// quando clicar em uma sugestão

function selecionarEndereco(item){
    resultado.value = item
    cep.value = item.cep
    rua.value = item.rua
    rua.value = item.logradouro || ''
    sugestoes.value = []

}


// --------------------------
// FECHAR DROPDOWN AO CLICAR FORA
// --------------------------
function fecharSugestoes() {
  setTimeout(() => {
    dropdownAtivo.value = false
  }, 200)
}
</script>

<style>

.page {
  max-width: 700px;
  margin: 40px auto;
  padding: 20px;
  font-family: Arial, sans-serif;
}

.form {
  display: flex;
  gap: 12px;
  margin-bottom: 20px;
}

.input {
  flex: 1;
  padding: 10px 14px;
  font-size: 16px;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  transition: 0.2s;
}

.input:focus {
  outline: none;
  border-color: #2563eb;
  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.2);
}

.button {
  padding: 10px 16px;
  background-color: #2563eb;
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: 0.2s;
}

.button:hover {
  background-color: #1e40af;
}

.select {
  padding: 10px;
  font-size: 16px;
  border: 1px solid #d1d5db;
  border-radius: 8px;
}

/* DROPDOWN */
.sugestoes {
  background: white;
  border-radius: 8px;
  margin-top: 6px;
  border: 1px solid #d1d5db;
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
  max-height: 250px;
  overflow-y: auto;
  padding: 0;
  list-style: none;
}

/* ROLAGEM BONITA */
.sugestoes::-webkit-scrollbar {
  width: 6px;
}
.sugestoes::-webkit-scrollbar-thumb {
  background: #9ca3af;
  border-radius: 10px;
}
.sugestoes::-webkit-scrollbar-track {
  background: #f3f4f6;
}

.sugestoes li {
  padding: 12px;
  cursor: pointer;
  transition: 0.1s;
  border-bottom: 1px solid #f3f4f6;
}

.sugestoes li:last-child {
  border-bottom: none;
}

.sugestoes li:hover {
  background: #eff6ff;
}

/* LOADING */
.loading {
  padding: 12px;
  text-align: center;
  color: #2563eb;
  font-weight: bold;
}

</style>
