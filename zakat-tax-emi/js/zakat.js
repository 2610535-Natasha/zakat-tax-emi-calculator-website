const NISAB = CONFIG.nisab.value;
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
function showAlert(message) {
    alertBox.textContent = message;
    alertBox.classList.remove("hidden");
}

function calculate() {
    alertBox.classList.add("hidden");
    resultBox.classList.add("hidden");

    let ownedCount = 0;
    for (let i = 0; i < items.length; i++) {
        const item = items[i];
        if (item !== "debts" && document.getElementById(item + "Check").checked) {
            ownedCount++;
        }
    }
    if (ownedCount === 0) {
        showAlert("Please select at least one thing you own: cash, gold, silver or savings.");
        return;
    }

    let assets = 0;
    let debts = 0;
    let hasError = false;

    for (let i = 0; i < items.length; i++) {
        const item = items[i];
        if (document.getElementById(item + "Check").checked) {
            const value = getNumber(item);
            if (value === -1) {
                hasError = true;
            } else if (item === "debts") {
                debts = value;
            } else {
                assets = assets + value;
            }
        }
    }
    if (hasError) {
        showAlert("Please correct the highlighted fields.");
        return;
    }

    const wealth = assets - debts;
    let zakat = 0;
    let message = "";
    let messageType = "";

    if (debts > 0 && wealth <= 0) {
        message = "Your debts are equal to or more than your wealth, so no zakat is due.";
        messageType = "warn";
    } else if (wealth >= NISAB) {
        zakat = wealth * ZAKAT_RATE / 100;
        message = "Your wealth has reached the nisab, so zakat is due (" + ZAKAT_RATE + "% of your wealth).";
        messageType = "good";
    } else {
        message = "Your wealth is below the nisab by about " + formatRs(NISAB - wealth) + ", so zakat is not due.";
        messageType = "warn";
    }

    document.getElementById("zakatText").textContent = formatRs(zakat);
    document.getElementById("wealthText").textContent = formatRs(wealth);
    document.getElementById("nisabText").textContent = formatRs(NISAB);
    document.getElementById("wealthLabel").textContent = debts > 0 ? "Wealth after debts" : "Your wealth";

    const verdict = document.getElementById("verdict");
    verdict.textContent = message;
    verdict.className = "verdict " + messageType;

    resultBox.classList.remove("hidden");
    resultBox.scrollIntoView({ behavior: "smooth" });
}

function clearAll() {
    for (let i = 0; i < items.length; i++) {
        document.getElementById(items[i] + "Check").checked = false;
    }
    showHideBoxes();
}

for (let i = 0; i < items.length; i++) {
    const item = items[i];
    document.getElementById(item + "Check").addEventListener("change", showHideBoxes);
    document.getElementById(item).addEventListener("input", function () {
        clearError(item);
    });
    document.getElementById(item).addEventListener("blur", function () {
        addCommas(item);
    });
}

document.getElementById("zakatForm").addEventListener("submit", function (event) {
    event.preventDefault();
    calculate();
});

document.getElementById("clearBtn").addEventListener("click", clearAll);