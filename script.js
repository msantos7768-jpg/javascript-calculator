function insert(num){
   var numero = document.getElementById('resultado').innerHTML;
    document.getElementById('resultado').innerHTML = numero + num;
}

function clean(){
    document.getElementById('resultado').innerHTML = "";
}

function back(){
    var resultado = document.getElementById('resultado').innerHTML;
    document.getElementById('resultado').innerHTML = resultado.substring(0, resultado.length -1)
}


function somar(){
    /*lendo a expressão e inserindo em uma co*/
        const expressao = document.getElementById('resultado').innerHTML;
        const numeros = [];
        let fatia = expressao.split("+");
        for (let i = 0; i<fatia.length; i++){
            if(fatia[i] == ""){
                Swal.fire("Insira um valor válido");
                break;
            }
            let num = parseFloat(fatia[i]);
            numeros.push(num);
        }
        resultadoSoma = numeros.reduce((total, atual) => total + atual, 0);
        document.getElementById('resultado').innerHTML = resultadoSoma;
}

function subtrair(){
    const expressao = document.getElementById('resultado').innerHTML;
        const numeros = [];
        let fatia = expressao.split("-");
        for (let i = 0; i<fatia.length; i++){
            if(fatia[i] == ""){
                Swal.fire("Insira um valor válido");
                break;
            }
            let num = parseFloat(fatia[i]);
            numeros.push(num);
            let resultadoSubtracao = numeros[0];

            for (let i = 1; i<numeros.length; i++){
                resultadoSubtracao -=numeros[i];
            }
            document.getElementById('resultado').innerHTML = resultadoSubtracao;

        }

}

function multiplicar(){
    const expressao = document.getElementById('resultado').innerHTML;
       const numeros = [];
        let fatia = expressao.split("*");
        for (let i = 0; i<fatia.length; i++){
            if(fatia[i] == ""){
                Swal.fire("Insira um valor válido");
                break;
            }
            let num = parseFloat(fatia[i]);
            numeros.push(num);
        }
        let resultadoMultiplicacao = numeros[0];

        for (let i = 1; i<numeros.length; i++){
            resultadoMultiplicacao *=numeros[i];
        }
        document.getElementById('resultado').innerHTML = resultadoMultiplicacao;
}

function divisao(){
    const expressao = document.getElementById('resultado').innerHTML;
        numeros = [];
        let fatia = expressao.split("/");
        for (let i = 0; i<fatia.length; i++){
            if(fatia[i] == ""){
                Swal.fire("Insira um valor válido");
                break;
            }
            let num = parseFloat(fatia[i]);
            numeros.push(num);
        }
        let resultadoMultiplicacao = numeros[0];

        for (let i = 1; i<numeros.length; i++){
            resultadoMultiplicacao /=numeros[i];
        }
        document.getElementById('resultado').innerHTML = resultadoMultiplicacao;
}


function calcular(){
    const expressao = document.getElementById('resultado').innerHTML;

    if (expressao == ""){
        Swal.fire("Insira um valor válido");
        return;
    }
    if (expressao.includes("+")){
        somar();
    }
    if (expressao.includes("-")){
        subtrair();
    }
    if (expressao.includes('*')){
        multiplicar();
    }
    if(expressao.includes('/')){
        divisao();
    }
}