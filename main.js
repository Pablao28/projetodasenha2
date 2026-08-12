const campoSenha = document.querySelector('#senha');
const btnMenos = document.querySelector('#btn-menos');
const btnMais = document.querySelector('#btn-mais');
const textoTamanho = document.querySelector('#tamanho-texto');

const chkMaiusculas = document.querySelector('#maiusculas');
const chkMinusculas = document.querySelector('#minusculas');
const chkNumeros = document.querySelector('#numeros');
const chkSimbolos = document.querySelector('#simbolos');
const checkboxes = document.querySelectorAll('.opcoes input');

const barra = document.querySelector('#barra');
const textoForca = document.querySelector('#texto-forca');
const textoTempo = document.querySelector('#texto-tempo');

const letrasMaiusculas = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const letrasMinusculas = 'abcdefghijklmnopqrstuvwxyz';
const listaNumeros = '0123456789';
const listaSimbolos = '!@#$%^&*()_+-=[]{}|;:,.<>?';

let tamanho = 12;

btnMenos.onclick = function() {
    if (tamanho > 4) {
        tamanho--;
        gerar();
    }
}

btnMais.onclick = function() {
    if (tamanho < 30) {
        tamanho++;
        gerar();
    }
}

checkboxes.forEach(function(chk) {
    chk.onchange = gerar;
});

function gerar() {
    textoTamanho.textContent = tamanho;
    
    let caracteres = '';
    if (chkMaiusculas.checked) caracteres += letrasMaiusculas;
    if (chkMinusculas.checked) caracteres += letrasMinusculas;
    if (chkNumeros.checked) caracteres += listaNumeros;
    if (chkSimbolos.checked) caracteres += listaSimbolos;

    if (caracteres === '') {
        campoSenha.value = '';
        barra.className = '';
        textoForca.textContent = 'Selecione uma opção';
        textoTempo.textContent = 'Tempo para quebrar: 0 dias';
        return;
    }

    let senha = '';
    for (let i = 0; i < tamanho; i++) {
        let numAleatorio = Math.floor(Math.random() * caracteres.length);
        senha += caracteres[numAleatorio];
    }

    campoSenha.value = senha;
    
    let entropia = Math.floor(tamanho * Math.log2(caracteres.length));
    avaliarSenha(entropia);
}

function avaliarSenha(entropia) {
    barra.className = '';

    let dias = Math.floor(Math.pow(2, entropia) / 1e10 / 86400);

    if (entropia < 35) {
        barra.classList.add('fraca');
        textoForca.textContent = 'Força: Fraca';
    } else if (entropia < 60) {
        barra.classList.add('media');
        textoForca.textContent = 'Força: Média';
    } else {
        barra.classList.add('forte');
        textoForca.textContent = 'Força: Forte';
    }

    if (dias < 1) {
        textoTempo.textContent = 'Tempo para quebrar: Menos de 1 dia';
    } else if (dias > 36500) {
        textoTempo.textContent = 'Tempo para quebrar: Anos demais';
    } else {
        textoTempo.textContent = 'Tempo para quebrar: ' + dias + ' dias';
    }
}

gerar();