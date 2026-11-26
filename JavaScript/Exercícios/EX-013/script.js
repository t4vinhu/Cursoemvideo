/*
Condições Múltiplas: São um jeito de dar diferentes condições a valores fixos. Comando switch. */

var hora = new Date()
var diaSem = hora.getDay()

switch(diaSem){
    case 0: // cada valor é dado com case
        console.log('Domingo')
        break // o caso é fechado por break
    case 1:
        console.log('Segunda-Feira')
        break
    case 2:
        console.log('Terça-Feira')
        break
    case 3:
        console.log('Quarta-Feira')
        break
    case 4:
        console.log('Quinta-Feira')
        break
    case 5:
        console.log('Sexta-Feira')
        break
    case 6:
        console.log('Sábado')
        break
    default:
        console.log('[ERRO] Dia inexistente ou linha de código errada.')
}