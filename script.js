function calculateEMI() {
    const loanAmount = parseFloat(document.getElementById("loanAmount").value);
    const interestRate = parseFloat(document.getElementById("interestRate").value);
    let tenure = parseInt(document.getElementById("tenure").value);
    const tenureType = document.getElementById("tenureType").value;

    if (tenureType === "years") {
        tenure = tenure * 12;
    }

    const monthlyRate = interestRate / 12 / 100;

    // EMI Formula
    const emi = loanAmount * monthlyRate * Math.pow(1 + monthlyRate, tenure) /
        (Math.pow(1 + monthlyRate, tenure) - 1);

    const totalPayment = emi * tenure;
    const totalInterest = totalPayment - loanAmount;

    document.getElementById("emi").innerText = "₹" + emi.toFixed(2);
    document.getElementById("totalPayment").innerText = "₹" + totalPayment.toFixed(2);
    document.getElementById("totalInterest").innerText = "₹" + totalInterest.toFixed(2);

    generateTable(loanAmount, tenure, monthlyRate, emi);
}

function generateTable(loanAmount, tenure, monthlyRate, emi) {
    const tableBody = document.querySelector("#amortizationTable tbody");
    tableBody.innerHTML = "";

    let balance = loanAmount;

    for (let i = 1; i <= tenure; i++) {
        const interest = balance * monthlyRate;
        const principal = emi - interest;
        balance -= principal;

        const row = `
            <tr>
                <td>${i}</td>
                <td>₹${emi.toFixed(2)}</td>
                <td>₹${principal.toFixed(2)}</td>
                <td>₹${interest.toFixed(2)}</td>
                <td>₹${balance.toFixed(2)}</td>
            </tr>
        `;
        tableBody.innerHTML += row;
    }
}
