const calcular = document.getElementById("calcular");
function imc() {
    const nome = document.getElementById("nome").value;
    const altura = document.getElementById("altura").value;
    const peso = document.getElementById("peso").value;
    const resultado = document.getElementById("resultado");

    if(nome === "" && altura === "" && peso === ""){
        alert("Preencha as informações necessarias!");
    }else{
        const valorIMC = (peso / (altura * altura)).toFixed(1);
        let classificacao = "";

        if(valorIMC < 18.5){
            classificacao = "abaixo do peso.";
        }else if(valorIMC > 18.5 && valorIMC < 24.9){
            classificacao = "com peso ideal.";
        }else if(valorIMC > 25.0 && valorIMC < 29.9){
            classificacao = "acima do peso.";
        }else{
            classificacao = "com obesidade, cuidado!!";
        }
        resultado.textContent = `${nome} seu IMC é ${valorIMC} e você está ${classificacao}`
    }


}

calcular.addEventListener("click", imc)