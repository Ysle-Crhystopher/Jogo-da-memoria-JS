// Classe para gerencir as cartas e suas acoes 
class CardManeger {
    //atributos, a carta set mostra quantas cartas foi virado, o set ja é do proprio js, factory é pra imagem 
    flippedCards = new set();
    urlFactory;
    //contructor ira receber uma outra funcao dentro dele
    constructor(factory){
        //atribuir essa funcao ao atributo urlfactory
        this.urlFactory = factory;
    }
    
    
    //gen sua duncao é gerar a carta
    gen(heroNumber) {
        let template = document.getElementById("cardTemplate"); //refenciar o templete
        let clone = template.content.cloneNode(true);  //cria um clone
        //retornar o clone
        return clone;
   }
}
