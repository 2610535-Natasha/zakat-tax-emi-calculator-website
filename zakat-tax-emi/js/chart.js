// Get HTML Elements

const principalInput = document.getElementById("principal");
const interestInput = document.getElementById("interest");
const chartButton = document.getElementById("showChart");
const chartCanvas = document.getElementById("loanChart");

// Store Chart

let loanChart = null;

// Button Click Event

chartButton.addEventListener("click", function () {

    let principal = principalInput.value.trim();
    let interest = interestInput.value.trim();

    // Check Empty Values

     if (principal === "" || interest === "") {
        alert("Please enter both principal and interest amounts.");
        return;
    }

    // Check Numeric Values

    if (
        !Number.isFinite(Number(principal)) ||
        !Number.isFinite(Number(interest))
    ) {
        alert("Please enter valid numeric amounts.");
        return;
    }

    principal = Number(principal);
    interest = Number(interest);
     // Check Negative Values

    if (principal < 0 || interest < 0) {
        alert("Amounts cannot be negative.");
        return;
    }

    // Destroy Previous Chart

    if (loanChart !== null) {
        loanChart.destroy();
    }

    // Create Loan Chart
    

    loanChart = new Chart(chartCanvas, {

        type: "bar",

        data: {
            labels: ["Principal Amount", "Interest Amount"],

            datasets: [{
                label: "Loan Amount (Rs.)",

                data: [principal, interest],

                backgroundColor: [
                    "#800020",
                    "#E8D2B8"
                ],

                borderColor: [
                    "#5C0018",
                    "#C9AD91"
                ],

                borderWidth: 1
            }]
        },

        options: {
            responsive: true,

            plugins: {
                legend: {
                    display: true
                },

                title: {
                    display: true,
                    text: "Loan Principal and Interest"
                }
            },

            scales: {
                y: {
                    beginAtZero: true,

                    title: {
                        display: true,
                        text: "Amount in Rupees"
                    }
                }
            }
        }
    });

});