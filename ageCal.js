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
			ageRes.textContent = `Your age is ${age} year old`;
		}
	}
}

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
