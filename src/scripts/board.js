class Aluno {
    /*dentro dos () é o que o usuario vai dar */
    constructor(nome,idade) {
        /*o This diz para o nome o seu valor e diz para idade seu valor */
        this.nome = nome;
        this.idade = idade;
    }
    /*o "apresentar" no codigo é a mesma coisa de uma funcao, ou seja é uma 
    funcao com o nome apresentar e deve fazer sentido com a class*/ 
    apresentar() {
        /*console log é um "print" E TEM QUE USAR O `` NO CONSOLE
         LOG DA FUNCAO POIS SOMENTE COM `` DA PRA ABRIR CLASSES*/
        console.log(`ola meu nome é ${this.nome} e tenho ${this.idade} anos de idade.`);
    }

}
/*"const" é umavariavel que nao da pra mudar, tem que ter sempre o "new"*/
const aluno1 = new Aluno("Ysle", 16);
