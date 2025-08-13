import readline from 'readline';

// Criando a interface para ler do teclado e escrever na tela
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Pergunta o primeiro número
rl.question("Digite o primeiro número: ", (resposta1) => {
  // Converte a resposta para número
  let numero1 = parseFloat(resposta1);

  // Pergunta o segundo número
  rl.question("Digite o segundo número: ", (resposta2) => {
    let numero2 = parseFloat(resposta2);

    // Pergunta o operador
    rl.question("Digite o operador (+, -, *, /): ", (operador) => {
      let resultado;

      if (operador === "+") {
        resultado = numero1 + numero2;
      } else if (operador === "-") {
        resultado = numero1 - numero2;
      } else if (operador === "*") {
        resultado = numero1 * numero2;
      } else if (operador === "/") {
        resultado = numero1 / numero2;
      } else {
        console.log("Operador inválido!");
        rl.close();
        return;
      }

      console.log(`O resultado é: ${resultado}`);
      rl.close(); // Encerra a interface
    });
  });
});

