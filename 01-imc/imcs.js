const  peso = 70;
const altura = 1.75;

const imc = peso /(altura ** 2);

let classificacao

if (imc < 18.5 ) {
    classificacao = "Abaixo do peso";
  } else if ( imc < 25 ) {
    classificacao = "Peso Normal"; 
  } else if ( imc < 30 ) {
    classificacao = "Sobre Peso";
    
    } else {
        classificacao = "Obesidade";
    }

    console.log (`O IMC é: ${imc.toFixed(2)} e a classificação é: ${classificacao}`);
