// Classe para gerencir as cartas e suas acoes 
class CardManeger {
    //atributos, a carta set mostra quantas cartas foi virado, o set ja é do proprio js, factory é pra imagem 
    flippedCards = new Set();
    urlFactory;
    //contructor ira receber uma outra funcao dentro dele
    constructor(factory) {
        //atribuir essa funcao ao atributo urlfactory
        this.urlFactory = factory;
    }


    //gen sua duncao é gerar a carta
    gen(heroNumber) {
        let template = document.getElementById("cardTemplate"); //refenciar o templete
        let clone = template.content.cloneNode(true);  //cria um clone
        
        clone.children[0].addEventListener("click",
             event => this.onClick(event)
            )

        //retornar o clone
        return clone;

    }

    //adiciona o click
    onClick(event) {
        this.flip(event.target)
    }
    //vira a carta
    flip(cardNode) {
        cardNode.children[0].classList.add("selected");
    }

    //desvira a carta
    unFlip(cardNode) {
        cardNode.children[0].classList.remove("selected");
    }

    //metode que desabilita o movimento da carta que ja foi virada
    disable(cardNode) {
        cardNode.children[0].classList.remove("matched");
        this.unFlip(cardNode);
    }
}
