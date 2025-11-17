<template>
  <div class="layout">

    <!-- HEADER -->
    <header class="header">
      <h1>📍 Consulta de Endereços</h1>
    </header>

    <!-- CONTEÚDO -->
    <main class="container">

      <!-- CARD 1 · CONSULTA POR CEP -->
      <section class="card">
        <h2 class="card-title">Consulta por CEP</h2>

        <div class="form-row">
          <input
            v-model="cep"
            class="input"
            type="text"
            placeholder="Digite o CEP"
            @keyup.enter="buscarCepAction"
          />

          <button class="btn primary" @click="buscarCepAction">Buscar</button>
          <button class="btn" @click="limpar">Limpar</button>
        </div>

  
      </section>

      <!-- CARD 2 · CONSULTA POR ENDEREÇO -->
      <section class="card">
        <h2 class="card-title">Buscar por Endereço</h2>

        <div class="form-row">
          <select v-model="uf" class="input">
            <option disabled value="">UF</option>
            <option v-for="sigla in ufs" :key="sigla" :value="sigla">
              {{ sigla }}
            </option>
          </select>

          <input v-model="cidade" class="input" type="text" placeholder="Cidade" />
        </div>

        <!-- Campo Rua + Autocomplete -->
        <div class="autocomplete-container">
          <input
            v-model="rua"
            class="input"
            type="text"
            placeholder="Digite o nome da rua"
            @input="onChangeRua"
          />

          <ul
            v-if="dropdownAtivo && (sugestoes.length || carregando)"
            class="autocomplete-list"
          >
            <li v-if="carregando" class="loading">⏳ Carregando...</li>

            <li
              v-for="item in sugestoes"
              :key="item.cep + item.logradouro"
              @mousedown.prevent="selecionarEndereco(item)"
            >
              <strong>{{ item.logradouro }}</strong> — {{ item.bairro }}
              <br />
              <small>{{ item.localidade }} - {{ item.uf }} | CEP: {{ item.cep }}</small>
            </li>
          </ul>
        </div>
      </section>  

      <section>
      
            <div v-if="resultado" class="resultado">
          <h3>Resultado</h3>
          <p><b>Logradouro:</b> {{ resultado.logradouro }}</p>
          <p><b>Bairro:</b> {{ resultado.bairro }}</p>
          <p><b>Cidade:</b> {{ resultado.localidade }}</p>
          <p><b>UF:</b> {{ resultado.uf }}</p>
          <p><b>CEP:</b> {{ resultado.cep }}</p>
        </div>
      </section>


    </main>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { buscarCep, buscarEnderecos } from '~/services/cepServices'

// CEP
const cep = ref('')
const resultado = ref(null)

// Endereço
const uf = ref('SC')
const cidade = ref('Florianópolis')
const rua = ref('')
const sugestoes = ref([])
const carregando = ref(false)
const dropdownAtivo = ref(false)

const ufs = [
  'AC','AL','AP','AM','BA','CE','DF','ES','GO','MA','MT','MS',
  'MG','PA','PB','PR','PE','PI','RJ','RN','RS','RO','RR','SC','SP','SE','TO'
]

async function buscarCepAction() {
  const res = await buscarCep(cep.value)
  if (res.erro) {
    alert("CEP não encontrado")
    return
  }
  resultado.value = res
}

function limpar() {
  cep.value = ''
  resultado.value = null
  cidade.value = ''
}

async function onChangeRua() {
  if (rua.value.length < 3) {
    dropdownAtivo.value = false
    return
  }

  carregando.value = true
  dropdownAtivo.value = true

  sugestoes.value = await buscarEnderecos(uf.value, cidade.value, rua.value)
  carregando.value = false
}

function selecionarEndereco(item) {
  resultado.value = item
  cep.value = item.cep
  rua.value = item.logradouro
  sugestoes.value = []
  dropdownAtivo.value = false
}
</script>


<style>
/* LAYOUT */
.layout {
  background: #f8fafc;
  min-height: 100vh;
}

.header {
  background: #1e293b;
  color: white;
  padding: 18px 30px;
  font-size: 22px;
  font-weight: bold;
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
}

.container {
  max-width: 900px;
  margin: 40px auto;
  padding: 0 20px;
}

/* CARD */
.card {
  background: white;
  padding: 25px 30px;
  border-radius: 12px;
  margin-bottom: 30px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.06);
}

.card-title {
  margin-bottom: 20px;
  font-size: 20px;
  font-weight: bold;
  color: #1e293b;
}

/* FORM */
.form-row {
  display: flex;
  gap: 12px;
  margin-bottom: 20px;
}

.input {
  flex: 1;
  padding: 12px 14px;
  border-radius: 8px;
  border: 1px solid #cbd5e1;
  font-size: 16px;
}

.input:focus {
  outline: none;
  border-color: #2563eb;
  box-shadow: 0 0 0 3px rgba(37,99,235,0.2);
}

/* BOTÕES */
.btn {
  padding: 12px 16px;
  border-radius: 8px;
  background: #e2e8f0;
  cursor: pointer;
  border: none;
  transition: 0.2s;
}

.btn:hover {
  background: #cbd5e1;
}

.btn.primary {
  background: #2563eb;
  color: white;
}

.btn.primary:hover {
  background: #1e40af;
}

/* RESULTADO */
.resultado {
  background: #f1f5f9;
  padding: 15px;
  border-radius: 8px;
  border: 1px solid #cbd5e1;
  margin-top: 10px;
}

/* AUTOCOMPLETE */
.autocomplete-container {
  position: relative;
}

.autocomplete-list {
  position: absolute;
  width: 100%;
  background: white;
  border: 1px solid #cbd5e1;
  border-radius: 8px;
  margin-top: 4px;
  max-height: 250px;
  overflow-y: auto;
  z-index: 20;
  box-shadow: 0 4px 12px rgba(0,0,0,0.08);
}

.autocomplete-list li {
  padding: 12px;
  cursor: pointer;
  border-bottom: 1px solid #f1f5f9;
  transition: 0.1s;
}

.autocomplete-list li:hover {
  background: #eff6ff;
}

.loading {
  text-align: center;
  padding: 12px;
  font-weight: bold;
  color: #2563eb;
}

/* SCROLL BONITO */
.autocomplete-list::-webkit-scrollbar {
  width: 8px;
}
.autocomplete-list::-webkit-scrollbar-thumb {
  background: #94a3b8;
  border-radius: 10px;
}
.autocomplete-list::-webkit-scrollbar-track {
  background: #f1f5f9;
}
</style>

