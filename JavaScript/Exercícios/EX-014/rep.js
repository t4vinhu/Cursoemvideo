/*
Repetições em JavaScript:

As repetições funcionam de maneira similar às condições, e determinam um resultado conforme a condição for verdadeira ou falsa. Porém, quando a condição de uma repetição é verdadeira, ela não prossegue com o código de modo sequencial, em vez disso ela vai criar um loop que se repete enquanto a condição for verdadeira.

Usam o comando 'while'.
*/

var cont = 1
do {
    console.log("helo")
    cont++
} while (cont <= 500)

// ou

while (cont <= 500){
    console.log('helo')
}

/*
O teste lógico pode vir tanto antes quanto depois da condição, quando o teste vem antes, se usa 'do' e depois o 'while'.
*/

