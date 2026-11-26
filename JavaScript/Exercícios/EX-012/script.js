var horário = new Date() // Essa função pega o horário do cliente.
var hora = horário.getHours()

console.log(`Agora são ${hora} horas.`)
if (hora > 6 && hora < 12){
    console.log('Bom dia!')
} else if (hora > 6 && hora <= 18){
    console.log('Boa tarde!')
} else if (hora >= 22 || hora < 6){
    console.log('Boa noite!')
}