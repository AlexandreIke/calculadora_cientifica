//Indica se a calculadora esta no modo graus ou radianos
let isDegMode = true;

//Insire o valor no campo de texto da calculdora
//ex.:Clicando no "7", acrescenta "7" no visor
function insert(value) {
  const display = document.getElementById("display");
  display.value += value;
}

//Limpa o visor da calculadora
function clearDisplay() {
  document.getElementById("display").value = "";
}

//Remove o último caracterece da calculadora
function backspace() {
  const display = document.getElementById("display");
  display.value = display.value.slice(0, -1);
}

//Calcula a expressão escrita no visor
function calculate() {
  const display = document.getElementById("display");
  let expression = display.value;

  try {
    if (isDegMode) {
      expression = convertTrigToDeg(expression); //Caso esteja no modo grau, converte as funções trigonométricas para aceitar graus
    }
    const result = math.evaluate(expression); //Avalia a expressão matemática
    display.value = result;
  } catch {
    display.value = "Erro"; //Se não for válida ou dê erro, mostra "Erro" no visor
  }
}

//Transforma as funções trigonométricas para aceitarem valores em graus
function convertTrigToDeg(expression) {
  expression = expression.replace(/sin\(([^)]+)\)/g, 'sin($1 deg)');
  expression = expression.replace(/cos\(([^)]+)\)/g, 'cos($1 deg)');
  expression = expression.replace(/tan\(([^)]+)\)/g, 'tan($1 deg)');
  return expression;
}

//Função para calcular o fatorial do número atual no visor
function factorial() {
  const display = document.getElementById("display"); 


  let num = Number(display.value);

  if (isNaN(num) || num < 0 || !Number.isInteger(num)) { //verifica se o valor é um número inteiro não negativo
    display.value = "Erro"; //Mostra "Erro" caso não seja
    return;
  }

  const result = math.factorial(num); //Se for válido, é calculado o fatorial para exibir o resultado
  display.value = result;
}

//Função para colocar um número aleatório (entre 0 e 1) no visor
function random() {
  document.getElementById("display").value = Math.random();
}

//Função para alternar o modo entre graus e radianos
function toggleDegRad() {
  isDegMode = !isDegMode;
  document.getElementById("modeBtn").innerText = isDegMode ? "Deg" : "Rad";
}
