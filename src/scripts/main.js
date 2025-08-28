//Doc documents

let menu= document.getElementById("menu");
let select= document.getElementById("numCards");
let start= document.getElementById("start");

//-----loop-----
for(let i=4; i <=10; i +=2) {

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
 start.addEventListener("click", () => {
    alert("O vinicius gosta de homem")
 })