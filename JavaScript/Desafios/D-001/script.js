function carregar(){
    var msg = document.getElementById('texto')
    var foto = document.getElementById('pic')
    var data = new Date()
    var hora = data.getHours()

    msg.innerHTML = `Agora são ${hora} horas.`
    if (hora >= 6 && hora < 12){
        foto.src = 'imagens/foto-manha.jpg'
    } else if (hora >= 12 && hora < 18){
        foto.src = 'imagens/foto-tarde.jpg'
        document.body.style.backgroundImage = 'linear-gradient(#f06553, #fff474)'
    } else{
        foto.src = 'imagens/foto-noite.png'
        document.body.style.backgroundImage = 'linear-gradient(#031e51, #04346f)'
    }
}

