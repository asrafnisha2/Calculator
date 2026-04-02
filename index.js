function getValues() {
    let n1 = document.getElementById("num1").value;
    let n2 = document.getElementById("num2").value;

    if (n1 === "" || n2 === "") {
        showResult("Enter both numbers");
        return null;
    }

    return [parseFloat(n1), parseFloat(n2)];
}

function showResult(value) {
    document.getElementById("result").innerText = "Result: " + value;
}


function add() {
    let values = getValues();
    if (!values) return;
    let [a, b] = values;
    showResult(a + b);
}

function sub() {
    let values = getValues();
    if (!values) return;
    let [a, b] = values;
    showResult(a - b);
}

function mul() {
    let values = getValues();
    if (!values) return;
    let [a, b] = values;
    showResult(a * b);
}

function div() {
    let values = getValues();
    if (!values) return;
    let [a, b] = values;

    if (b === 0) {
        showResult("Cannot divide by 0");
    } else {
        showResult(a / b);
    }
}


function squareRoot() {
    let n1 = document.getElementById("num1").value;

    if (n1 === "") {
        showResult("Enter first number");
        return;
    }

    showResult(Math.sqrt(n1));
}

function cubeRoot() {
    let n1 = document.getElementById("num1").value;

    if (n1 === "") {
        showResult("Enter first number");
        return;
    }

    showResult(Math.cbrt(n1));
}

function power() {
    let values = getValues();
    if (!values) return;
    let [a, b] = values;

    showResult(Math.pow(a, b));
}


function clearData() {
    document.getElementById("num1").value = "";
    document.getElementById("num2").value = "";
    showResult("");
}