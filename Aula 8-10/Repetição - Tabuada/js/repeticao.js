// let i = 1;
// while(i < 10){
//     ...
// }

/*
for(let i=1; i<= 5; i++){

    document.getElementById("resultado").innerHTML += "<p>Número: " + i + "</p>";
    
}
*/

/*
let numero = 10
do{
    ...
} while(numero < 5);
*/

// ---

function gerarTabuada() {
    num = document.getElementById("num").value;
    inicio = document.getElementById("inicio").value;
    fim = document.getElementById("fim").value;

    resultado = document.getElementById("resultado")

    resultado.innerHTML = ""

    if (num == "" || inicio == "" || fim == "") {

        resultado.innerHTML = "<p>Nenhuma tabuada foi gerada!</p>"

    } else {

        for (inicio; inicio <= fim; inicio++) {
            resultado = num * inicio
            document.getElementById("resultado").innerHTML += "<p>" + num + " X " + inicio + " = " + resultado + "</p>"
        }

    }
}