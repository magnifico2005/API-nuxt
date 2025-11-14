import {vMaska} from 'maska'

export default defineNuxtrPluguin((nuxtApp) => {
    nuxtApp.vueApp.directive('maska', vMaska)
})