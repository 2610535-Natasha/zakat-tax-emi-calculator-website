const NISAB = 503529;
const ZAKAT_RATE = 2.5;

const items = ["cash", "gold", "silver", "savings", "debts"];
const names = {
    cash: "Cash",
    gold: "Gold",
    silver: "Silver",
    savings: "Savings",
    debts: "Debts"
};

const inputsBox = document.getElementById("inputs");
const alertBox = document.getElementById("alertBox");
const resultBox = document.getElementById("resultBox");

function formatRs(amount) {
    return "Rs " + Math.round(amount).toLocaleString("en-US");
}

function clearError(item) {
    document.getElementById(item + "Error").textContent = "";
    document.getElementById(item).classList.remove("invalid");
}

function addCommas(item) {
    const input = document.getElementById(item);
    const text = input.value.trim().replace(/,/g, "");
    if (text !== "" && !isNaN(text) && Number(text) >= 0) {
        input.value = Number(text).toLocaleString("en-US");
    }
}

function showHideBoxes() {
    let anyChecked = false;

    for (let i = 0; i < items.length; i++) {
        const item = items[i];
        const checkbox = document.getElementById(item + "Check");
        const box = document.getElementById(item + "Box");
        if (checkbox.checked) {
            box.classList.remove("hidden");
            anyChecked = true;
        } else {
            box.classList.add("hidden");
            document.getElementById(item).value = "";
            clearError(item);
        }
    }

    if (anyChecked) {
        inputsBox.classList.remove("hidden");
    } else {
        inputsBox.classList.add("hidden");
    }

    alertBox.classList.add("hidden");
    resultBox.classList.add("hidden");
}

function getNumber(item) {
    const input = document.getElementById(item);
    const error = document.getElementById(item + "Error");
    const text = input.value.trim().replace(/,/g, "");
    let message = "";

    if (text === "") {
        message = names[item] + " cannot be empty.";
    } else if (isNaN(text)) {
        message = names[item] + " must be a number, for example 250000.";
    } else if (Number(text) < 0) {
        message = names[item] + " cannot be negative.";
    } else if (Number(text) > 10000000000000) {
        message = names[item] + " is too large.";
    }

    if (message !== "") {
        error.textContent = message;
        input.classList.add("invalid");
        return -1;
    }

    clearError(item);
    return Number(text);
}