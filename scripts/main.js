// Opdracht 1a:
console.log(`De afdeling Sales heeft ${departments.sales.numberOfEmployees} medewerkers`);
// Opdracht 1b:
console.log(`Marketing is een leuke afdeling om te werken. ${departments.marketing.description}.`);
// Opdracht 1c:
console.log(`De afdeling Customer Service heeft ${departments["customer-service"].numberOfEmployees} medewerkers`);
// Opdracht 1d:
console.log(`Sales is een uitdagende afdeling om te werken als Verkoopmanager. ${departments.sales.jobs[1].description}`);

// Opdracht 2a:
const userInput = prompt(`Over welke afdeling wil je meer informatie? Kies uit: [marketing / sales / customer-service].`);
console.log(userInput);

// Opdracht 2c:
if (userInput === "marketing" || userInput === "sales" || userInput === "customer-service") {
    const departmentInput = departments[userInput];

    // Opdracht 2b:
    console.log(`Je koos ${userInput}. ${departmentInput.description}`);

    // Opdracht 4a:
    console.log(`${userInput} is een leuke afdeling om te werken. Er werken op dit moment ${departmentInput.numberOfEmployees} medewerkers.`);

    // Opdracht 5b:
    document.getElementById("department-description").textContent = departmentInput.description;

    // Opdracht 4b:
    const jobs = departmentInput.jobs;
    const userDepartmentFunction = prompt(`Je koos ${userInput}. Over welke functie wil je meer weten? Voer een getal tussen 0 en 3 in.\n` +
        `0: ${jobs[0].title} \n` +
        `1: ${jobs[1].title} \n` +
        `2: ${jobs[2].title} \n` +
        `3: ${jobs[3].title} `);

    // Opdracht 4c
    if (userDepartmentFunction === "0" || userDepartmentFunction === "1" || userDepartmentFunction === "2" || userDepartmentFunction === "3") {
        console.log(`Je koos ${jobs[userDepartmentFunction].title}. Een uitdagende rol! ${jobs[userDepartmentFunction].description}`);

        // Opdracht 5b:
        document.getElementById("role-title").textContent = jobs[userDepartmentFunction].title;
        document.getElementById("role-description").textContent = jobs[userDepartmentFunction].description;
    } else {
        document.getElementById("error-message").textContent = "Ongeldige keuze. Probeer het opnieuw door de pagina te verversen.";
        console.error("Ongeldige keuze. Probeer het opnieuw door de pagina te verversen.");
    }
} else {
    document.getElementById("error-message").textContent = "Ongeldige keuze. Probeer het opnieuw door de pagina te verversen.";
    console.error("Ongeldige keuze. Probeer het opnieuw door de pagina te verversen.");
}

// Opdracht 3a:
// const userDepartmentFunction = prompt("" +
//     "Je koos marketing. Over welke functie wil je meer weten? Voer een getal tussen 0 en 3 in.\n" +
//     "0: " + departments.marketing.jobs[0].title +",\n" +
//     "1: " + departments.marketing.jobs[1].title +",\n" +
//     "2: " + departments.marketing.jobs[2].title +",\n" +
//     "3: " + departments.marketing.jobs[3].title +"");
//
// // Opdracht 3b:
// // Opdracht 3c:
// if (userDepartmentFunction === "0" || userDepartmentFunction === "1" || userDepartmentFunction === "2" || userDepartmentFunction === "3") {
//     console.log("Je koos " + departments.marketing.jobs[userDepartmentFunction].title + ". Een uitdagende rol! " + departments.marketing.jobs[userDepartmentFunction].description);
// } else {
//     console.error("Ongeldige keuze. Probeer het opnieuw door de pagina te verversen.");
// }

// Opdacht 5a:
// document.getElementById("role-title").textContent = "Anita Postma";
// document.getElementById("department-description").textContent = "Zalm"