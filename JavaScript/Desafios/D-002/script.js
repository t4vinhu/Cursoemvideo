function verify(){
    var data = new Date()
    var ano = data.getFullYear()
    var fano = document.getElementById('txtano')
    var res = document.getElementById('res')

    if (fano.value.length == 0 || fano.value > ano){
        window.alert('Dados incorretos, tente nevamente.')
    } else{
        var fsex = document.getElementsByName('radsex')
        var idade = ano - Number(fano.value)
        var gender = ''
        var img = document.createElement('img')
        img.setAttribute('id', 'foto')
        img.style.borderRadius = '50%'

        if (fsex[0].checked){
            gender = 'Homem'
            if (idade >= 0 && idade < 13){
                img.setAttribute('src', 'imagens/menino.jpg')
            } else if (idade < 21){
                img.setAttribute('src', 'imagens/jovem-m.jpg')
            } else if (idade < 50){
                img.setAttribute('src', 'imagens/adulto-m.jpg')
            } else{
                img.setAttribute('src', 'imagens/idoso.jpg')
            }
        } else{
            gender = 'Mulher'
            if (idade >= 0 && idade < 13){
                img.setAttribute('src', 'imagens/menina.jpg')
            } else if (idade < 21){
                img.setAttribute('src', 'imagens/jovem-f.jpg')
            } else if (idade < 50){
                img.setAttribute('src', 'imagens/adulto-f.jpg')
            } else{
                img.setAttribute('src', 'imagens/idosa.jpg')
            }
        }
        res.style.textAlign = 'center'
        res.innerHTML = `${gender} de ${idade} anos.`
        res.appendChild(img)
    }
}