function checkNumber() {

    // Taking input from user
    let number = Number(document.getElementById("number").value);

    // Checking valid input
    if (document.getElementById("number").value === "" ||
        !Number.isSafeInteger(number) || number <= 0) {

        alert("Please enter a valid positive number!");
        return;
    }


    // 1. SUM OF FIRST N NATURAL NUMBERS

    let sum = 0;

    for (let i = 1; i <= number; i++) {
        sum = sum + i;
    }


    // 2. MULTIPLICATION TABLE

    let table = "";

    for (let j = 1; j <= 10; j++) {
        table = table + number + " x " + j + " = " +
                (number * j) + "<br>";
    }


    // 3. CHECK PRIME NUMBER

    let isPrime = true;

    if (number <= 1) {
        isPrime = false;
    }

    for (let k = 2; k <= Math.sqrt(number); k++) {

        if (number % k === 0) {
            isPrime = false;
            break;
        }

    }


    // 4. PRINT ALL FACTORS

    let factors = [];

    for (let m = 1; m <= number; m++) {

        if (number % m === 0) {
            factors.push(m);
        }

    }


    // 5. SUM OF DIGITS

    let temp = number;
    let digitSum = 0;

    while (temp > 0) {

        let digit = temp % 10;

        digitSum = digitSum + digit;

        temp = Math.floor(temp / 10);

    }


    // 6. CHECK ARMSTRONG NUMBER

    let originalNumber = number;
    let armstrongTemp = number;
    let armstrongSum = 0;

    while (armstrongTemp > 0) {

        let digit = armstrongTemp % 10;

        armstrongSum = armstrongSum + (digit * digit * digit);

        armstrongTemp = Math.floor(armstrongTemp / 10);

    }

    let isArmstrong = (armstrongSum === originalNumber);


    // DISPLAY RESULTS USING console.log()

    console.log("Number: " + number);

    console.log("Sum of first " + number + " numbers: " + sum);

    console.log("Multiplication Table:");
    console.log(number + " x 1 to " + number + " x 10");

    for (let t = 1; t <= 10; t++) {
        console.log(number + " x " + t + " = " + (number * t));
    }

    console.log("Sum of its digit: " + digitSum);

    console.log("Is it an Armstrong no.? " +
        (isArmstrong ? "Yes" : "No"));

    console.log("Is it a Prime no.? " +
        (isPrime ? "Yes" : "No"));

    console.log("Factors: " + factors.join(", "));


    // DISPLAY RESULTS ON WEBPAGE

    document.getElementById("output").innerHTML =

        "<b>Number:</b> " + number + "<br>" +

        "<b>Sum of first " + number +
        " numbers:</b> " + sum + "<br><br>" +

        "<b>Multiplication Table:</b><br>" +
        table + "<br>" +

        "<b>Sum of its digit:</b> " + digitSum + "<br>" +

        "<b>Is it an Armstrong no.?</b> " +
        (isArmstrong ? "Yes" : "No") + "<br>" +

        "<b>Is it a Prime no.?</b> " +
        (isPrime ? "Yes" : "No") + "<br>" +

        "<b>Factors:</b> " + factors.join(", ");

}


// RESET FUNCTION

function resetResults() {

    document.getElementById("number").value = "";

    document.getElementById("output").innerHTML =
        "Enter a number to see the results.";

}