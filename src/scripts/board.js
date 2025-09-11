class BoardMenager{
     //ATRIBUTOS

    //vai gerenciar as cartas dentro do tabuleiro
    cardManager; //vai manipular as cartas dentro da tabuleiro
    
    //armazena uma referencia ao elemento do tabuleiro na pagina
    Node;//elemento DOM = 
    
    //numeros Contagens

    //numeros de imagens diferentes na biblioteca
    numImgs;//numero de imagens dentro da pasta img
    
    //numero de cartas no tabuleiro na partida atual
    carNumCards;//proximos numeros de cartas no tabuleiro

    //CONTRUTOR DA CLASSE - Da os valores da classe ou seja faz ela funcionar
    
    constructor(id, numImgs, cardManager) {
        //trazer o elemento que for enviado pelo ID
        this.Node = document.getElementById(id)
        //-------------*---------
        this.numImgs = numImgs
        this.cardManager = cardManager
    }

    //METODOS

    //apaga o conteudo do tabuleiro
    clear() {
        //inerHTML = "" vai limpar o que tiver dentro de NODE - o node nao sabemos
        //o que é, so saberemos o valor dele no this
        this.Node.innerHTML = ""
    }

    //preenche o numero recebido de cartas no tabuleiro
    fill(numberCards) {
        //checar se o numero de cartas viradas é igual as imagens ou seja se a pessoa acertou ou nao
        if(numberCards > 2 * this.numImgs) {
            //mensagem de erro
            console.error(`Erro: Não há imagens suficientes para ${numberCards} cartas.`)

            //faz voltar ao normal se o jogador nao fazer o ponto
            numberCards = 2 * this.numImgs;
        }

        this.clear();//limpa o tabuleiro
        this.addCard(this.cardManager.gen(1))//adicionar uma nova carta
    }

    //adiciona UMA carta no tabuleiro
    addCard(card) {
        this.Node.appendChild(card);

    }



}