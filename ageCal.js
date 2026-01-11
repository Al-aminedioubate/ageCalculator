//Declaration et initialisation de nos variables
let inputDate = document.getElementById("ageDate");
let btn = document.querySelector("button");

let age = document.getElementById("ageResult");

//Calculons l'age
function ageCal(currentDate, dateInput) {
	let currentAge = currentDate - dateInput;
	return currentAge;
}

let today = new Date();

const day = today.getDate();
const month = today.getMonth() + 1;
const year = today.getFullYear();

const formattedDay = day < 10 ? "0" + day : day;

const formattedMonth = month < 10 ? "0" + month : month;

const formattedDate = year + " " + formattedMonth + " " + formattedDay;
//const finalDate = formattedDate.

//Evenement permettant de faire le calcul d'age
btn.addEventListener("click", () => {
	let myDate = inputDate.value;
	let myFinalDate = formattedDate.replace(" ", "-");

	let resultat = myFinalDate - myDate;

	console.log("my finale date " + myDate);
	console.log("My format date " + formattedDate);
	console.log("Wow sa fonctionne " + resultat);
});
