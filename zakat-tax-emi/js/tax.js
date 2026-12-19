// Tax slabs come from js/config.js (CONFIG.tax.slabs)
const taxConfig = {
    slabs: CONFIG.tax.slabs.map(function (s) {
        return { limit: s.to === null ? Infinity : s.to, rate: s.rate };
    })
};

// Get HTML Elements

const incomeInput = document.getElementById("income");
const calculateButton = document.getElementById("calculateTax");
const taxResult = document.getElementById("taxResult");

// Tax Calculation Function

function calculateIncomeTax(income) {

    let tax = 0;
    let previousLimit = 0;

    for (let slab of taxConfig.slabs) {

        if (income > previousLimit) {

            let taxableAmount =
                Math.min(income, slab.limit) - previousLimit;

            tax += taxableAmount * slab.rate;
        
          }

        if (income <= slab.limit) {
            break;
        }

        previousLimit = slab.limit;
    }

    return tax;
}

// Button Click Event

calculateButton.addEventListener("click", function () {

    let income = incomeInput.value.trim();

    // Check Empty Input

    if (income === "") {
        taxResult.innerHTML = "Please enter your yearly income.";
        return;
    }

    // Check Non-Numeric Input

    if (!Number.isFinite(Number(income))) {
        taxResult.innerHTML = "Please enter a valid numeric income.";
        return;
    }
     

    income = Number(income);

    // Check Negative Income

    if (income < 0) {
        taxResult.innerHTML = "Income cannot be negative.";
        return;
    }

    // Calculate Tax

    let tax = calculateIncomeTax(income);

    let remainingIncome = income - tax;

    // Display Result

    taxResult.innerHTML =
        "Yearly Income: Rs. " + income.toLocaleString("en-PK") +
        "<br>Income Tax: Rs. " + tax.toLocaleString("en-PK", {
            maximumFractionDigits: 2
        }) +
        "<br>Remaining Income: Rs. " +
        remainingIncome.toLocaleString("en-PK", {
            maximumFractionDigits: 2
        });
    });
