let num1 = Number(prompt("Ingresa el primer número"));
let num2 = Number(prompt("Ingresa el segundo número"));
let num3 = Number(prompt("Ingresa el tercer número"));

let numeros = [num1, num2, num3];

let menorAMayor;
let mayorAMenor;
let centro;
let resultadoHTML = "";

if (num1 === num2 && num2 === num3) {
  console.log("Todos los números son iguales:", num1, num2, num3);

  resultadoHTML = `
    <p><strong>Todos los números son iguales:</strong> ${num1}, ${num2}, ${num3}</p>
  `;
} else {
  menorAMayor = [...numeros].sort((a, b) => a - b);
  mayorAMenor = [...numeros].sort((a, b) => b - a);

  console.log("De mayor a menor:", mayorAMenor);
  console.log("De menor a mayor:", menorAMayor);

  centro = menorAMayor[1];
  console.log("Número del centro:", centro);

  resultadoHTML = `
    <p><strong>De mayor a menor:</strong> ${mayorAMenor.join(", ")}</p>
    <p><strong>De menor a mayor:</strong> ${menorAMayor.join(", ")}</p>
    <p><strong>Número del centro:</strong> ${centro}</p>
  `;
}

document.getElementById("resultado").innerHTML = resultadoHTML;
