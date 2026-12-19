window.amortisationData = [];

const form = document.getElementById("emiForm");
form.addEventListener("submit", function(event) {

    event.preventDefault();
    let loan = Number(document.getElementById("loanAmount").value);
    let rate = Number(document.getElementById("interestRate").value);
    let months = Number(document.getElementById("loanMonths").value);
    let message = document.getElementById("emiMessage");
    let table = document.getElementById("emiTableBody");
    message.textContent = "";
    table.innerHTML = "";

    if (
        document.getElementById("loanAmount").value === "" ||
        document.getElementById("interestRate").value === "" ||
        document.getElementById("loanMonths").value === ""
    ) {
        message.textContent = "Please fill all the fields.";
        return;
    }
    if (!Number.isFinite(loan) ||
        !Number.isFinite(rate) ||
        !Number.isFinite(months)) {
        message.textContent = "Please enter valid numbers.";
        return;
    }
    if (loan <= 0 || rate < 0 || months <= 0) {
        message.textContent = "Please enter correct values.";
        return;
    }
    if (!Number.isInteger(months)) {
        message.textContent = "Please enter months in whole numbers.";
        return;
    }
    let monthlyRate = rate / 12 / 100;
    let emi;

    if (monthlyRate === 0) {
        emi = loan / months;
    } else {
        emi = loan * monthlyRate *
        Math.pow(1 + monthlyRate, months) /
        (Math.pow(1 + monthlyRate, months) - 1);
    }

    let balance = loan;
    let interestTotal = 0;
    window.amortisationData = [];

    for (let i = 1; i <= months; i++) {
        let interest = balance * monthlyRate;
        let principal = emi - interest;

        if (i === months) {
            principal = balance;
        }
        let payment = principal + interest;
        balance = Math.max(0, balance - principal);
        interestTotal = interestTotal + interest;

        window.amortisationData.push({
            month: i,
            payment: payment,
            principal: principal,
            interest: interest,
            balance: balance
        });
        let row = document.createElement("tr");
        row.innerHTML = `
            <td>${i}</td>
            <td>${payment.toFixed(2)}</td>
            <td>${principal.toFixed(2)}</td>
            <td>${interest.toFixed(2)}</td>
            <td>${balance.toFixed(2)}</td>
        `;

        table.appendChild(row);
    }

    let totalPayment = loan + interestTotal;
    document.getElementById("monthlyEMI").textContent =
        "PKR " + emi.toFixed(2);

    document.getElementById("totalPayment").textContent =
        "PKR " + totalPayment.toFixed(2);

    document.getElementById("totalInterest").textContent =
        "PKR " + interestTotal.toFixed(2);

    message.textContent = "Your EMI has been calculated successfully!";

});

document.getElementById("downloadCSV").addEventListener("click", function() {

    if (window.amortisationData.length === 0) {
        alert("Please calculate EMI first.");
        return;
    }

    let csv = "Month,Monthly Payment,Principal,Interest,Remaining Balance\n";

    window.amortisationData.forEach(function(item) {
        csv += item.month + "," +
            item.payment.toFixed(2) + "," +
            item.principal.toFixed(2) + "," +
            item.interest.toFixed(2) + "," +
            item.balance.toFixed(2) + "\n";
    });

    let file = new Blob([csv], { type: "text/csv" });
    let link = document.createElement("a");

    link.href = URL.createObjectURL(file);
    link.download = "EMI_Table.csv";
    link.click();

    URL.revokeObjectURL(link.href);
});
