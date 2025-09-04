//Doc documents

let menu = document.getElementById("menu");
let select = document.getElementById("numCards");
let botao = document.getElementById("start");
let board = document.getElementById("board");
//-----loop-----
for (let i = 4; i <= 10; i += 2) {

	//A cada interacao pegar o "i" vezes ele mesmo
	let n = i * i

	//criar nova opcao dentro do select
	let op = document.createElement("option");

	//setar a auqle "n" no valor e no visor
	op.value = n;
	op.innerHTML = n;

	//colocar a nova opcao sendo filha do select
	select.appendChild(op);

}
//======Disparo de evento========
botao.addEventListener("click", () => {
	// esconder o meu menu
	menu.classList.add("hidden");
	
	// remover o escondido do tabuleiro
	board.classList.remove("hidden");
	
})

botao.click()

