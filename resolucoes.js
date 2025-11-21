function atividade1(){
    let metros = prompt ('metros:')
    let resultado = metros = 100
    alert (metros+'é equivalente a'+ resultado+'cm')
}

function atividade2(){
    let lado = prompt ('Valor:')
    let area = lado * lado
    let dobro = area * 2
    alert ('A área do quadrado é:'+area+'\n'+'Dobro da área:'+dobro)
}

function atividade3(){
    let valorHora = prompt ('Valor por Hora R$')
    let horasTrabalhadas = prompt ('Horas trabalhadas:')
    let salario = valorHora * horasTrabalhadas*30
    alert ('0 Salário é:salario')
}

function atividade4(){
    let fahrenheit = prompt('Digite a temperatura em Fahrenheit:');
    fahrenheit = Number(fahrenheit);
    let celsius = (5 * (fahrenheit - 32)) / 9;
    alert("Temperatura em Celsius: " + celsius.toFixed(2) + " °C");
}

function atividade5(){
    let n1 = parseInt(prompt('Digite o primeiro número inteiro:'));
    let n2 = parseInt(prompt('Digite o segundo número inteiro:'));
    let n3 = parseFloat(prompt('Digite o número real:'))

    let a = (n1 * 2) * (n2 / 2);
    let b = (n1 * 3) + n3;
    let c = Math.pow(n3, 3);

    alert('a) O produto do dobro do primeiro com metade do segundo:' + a +
         '\n b) A soma do triplo do primeiro com o terceiro:' + b + '\n c) O terceiro elevado ao cubo:' + c);
}
function atividade6(){
    let altura = parseFloat(prompt('Digite sua altura em metros:'));
    let pesoIdeal = (72.7 * altura) - 58;
    alert('Seu peso ideal é' + pesoIdeal.toFixed(2) + 'kg');
}
function atividade7(){
    let c = parseFloat(prompt('Digite a temperatura em Celsius:'));
    let f = (c * 1.8) + 32;
    alert(c + '°C equivalem a' + f.toFixed(2) + '°F');
}
function atividade8(){
    let raio = parseFloat(prompt('Digite o raio do círculo:'));
    let area = Math.PI * (raio * raio);
    alert('A área do círculo é' + area.toFixed(2));
}
function atividade9(){
    let n1 = parseFloat(prompt('Digite a nota 1:'));
    let n2 = parseFloat(prompt('Digite a nota 2:'));
    let n3 = parseFloat(prompt('Digite a nota 1:'));
    let n4 = parseFloat(prompt('Digite a nota 1:'));

    let media = (n1 + n2 + n3 + n4) / 4;
    alert('A média é' + media.toFixed(2));
}
function atividade10(){
    let a = parseFloat(prompt('Digite o primeiro número:'));
    let b = parseFloat(prompt('Digite o segundo número:'));
    let soma = a + b;
    alert('A soma é' + soma);
}
