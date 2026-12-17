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