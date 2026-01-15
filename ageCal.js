//Declaration et initialisation de nos variables
let biDate = document.getElementById("birthDate");
let btn = document.querySelector("button");

let ageRes = document.getElementById("ageResult");

//Fonction permettant de calculer age
function calculateAge() {
	let biDateValue = biDate.value;
	if (biDateValue === "") {
		alert("Please enter your birth date");
	} else {
		const age = getAge(biDateValue);

		if (age > 1) {
			ageRes.textContent = `Your age is ${age} years old`;
		} else {
			ageRes.innerHTML = `Your age is ${age} year old`;
		}
	}
}
`https://api.spoonacular.com/recipes/random?number=10&apiKey=275d58779ccf4e22af03e792e8819fff`;
function getAge(birthday) {
	const currentDate = new Date();
	const birthdayDate = new Date(birthday);

	let age = currentDate.getFullYear() - birthdayDate.getFullYear();
	const month = currentDate.getMonth() - birthdayDate.getMonth();

	//Verifions que le mois est different de zero
	if (month < 0 || (month === 0 && currentDate.getDate() < birthdayDate.getDate())) {
		age--;
	}

	return age;
}

//Evenement permettant de faire le calcul d'age
btn.addEventListener("click", calculateAge);
