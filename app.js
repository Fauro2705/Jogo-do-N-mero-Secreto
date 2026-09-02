let listaNumerosSorteados = [];
let numeroLimite = 10;
let numeroSecreto = gerarNumeroAleatorio();
let tentativas = 1;
exibirMensagemInicial();

function exibirTextoNaTela(tag, texto) {
let campo = document.querySelector(tag);
campo.innerHTML = texto;
responsiveVoice.speak(texto, 'Brazilian Portuguese Female', {rate: 1.2});
}

function exibirMensagemInicial() {

exibirTextoNaTela('h1', 'Jogo do número secreto');
exibirTextoNaTela('p', 'Escolha um número entre 1 e 10');

}


function verificarChute() {
    let chute = document.querySelector('input').value;
    if (chute == numeroSecreto) {
    let palavraTentativa = tentativas > 1? 'tentativas' : 'tentativa';
    let mensagem = `Você descobriu o numero secreto com ${tentativas} ${palavraTentativa}`;
    exibirTextoNaTela('h1', 'Acertou');
    exibirTextoNaTela('p', mensagem);
    document.getElementById('reiniciar').removeAttribute('disabled');
    } else {

        if ( chute > numeroSecreto){
           
            exibirTextoNaTela('p', 'O Número Secreto é menor');

        } else {

            if ( chute < numeroSecreto){
           
            exibirTextoNaTela('p', 'O Número Secreto é maior');
        }

    }
    tentativas++;
    limparCampo();
}

}

function gerarNumeroAleatorio() {
    let numeroEscolhido = parseInt(Math.random() * numeroLimite + 1);
    let quantidadeDeElementosNaLista = listaNumerosSorteados.length;

    if(quantidadeDeElementosNaLista == numeroLimite){

        listaNumerosSorteados = [];

    }

    if(listaNumerosSorteados.includes(numeroEscolhido)){

        return gerarNumeroAleatorio();

    } else{
         listaNumerosSorteados.push(numeroEscolhido);
        console.log(listaNumerosSorteados);
       
        return numeroEscolhido;

    }
}

function limparCampo() {

    chute = document.querySelector('input');
    chute.value = '';
}

function reiniciarJogo() {
    numeroSecreto = gerarNumeroAleatorio();
    limparCampo();
    tentativas = 1;
    exibirMensagemInicial();
    document.getElementById('reiniciar').setAttribute('disable', true);

}












