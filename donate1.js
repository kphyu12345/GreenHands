const amountButtons = document.querySelectorAll(".amount-btn");
let selectedAmount = null;

let otherInput = document.createElement("input");
otherInput.type = "number";
otherInput.placeholder = "Enter amount (MMK)";
otherInput.classList.add("form-control", "mt-2");
otherInput.style.display = "none";
document.querySelector(".amount-buttons").appendChild(otherInput);

const amountImage = document.getElementById("amountImage");
const imageBox = document.getElementById("amountImageBox");

let progressBar = document.getElementById("progressBar");
let currentProgress = 45;

amountButtons.forEach(btn => {
    btn.addEventListener("click", function () {

        amountButtons.forEach(b => b.classList.remove("active"));
        this.classList.add("active");

        let value = this.innerText.trim();

        if (value === "Other") {
            otherInput.style.display = "block";
            selectedAmount = null;
            amountImage.src = "plant.jpg";
        } 
        else {
            otherInput.style.display = "none";
            selectedAmount = value;

            if (value === "25000 MMK") amountImage.src = "Bin.jpg";
            if (value === "55000 MMK") amountImage.src = "Toliet.jpg";
            if (value === "95000 MMK") amountImage.src = "seating.jpg";
            if (value === "100000 MMK") amountImage.src = "shelter.jpg";
            if (value === "150000 MMK") amountImage.src = "playground.jpg";
            if (value === "20000 MMK") amountImage.src = "pathway.jpg";
            if (value === "250000 MMK") amountImage.src = "seating with shelter.jpg";
            if (value === "Other") amountImage.src = "donate.jpg";
        }

        imageBox.style.display = "block";
        amountImage.style.display = "block";
    });
});

document.querySelector("form").addEventListener("submit", function(e) {
    e.preventDefault();

    if (otherInput.style.display === "block") {
        selectedAmount = otherInput.value + " MMK";
    }

    if (!selectedAmount) {
        alert("Please select a donation amount.");
        return;
    }

    let amountNumber = parseInt(selectedAmount.replace("MMK", "").trim());

    let addedPercentage = (amountNumber / 10000) * 2;

    currentProgress += addedPercentage;

    if (currentProgress > 100) currentProgress = 100;

    progressBar.innerText = Math.ceil(currentProgress) + "% Complete";
    progressBar.style.width = currentProgress + "%";

    alert("Thank you for donating " + selectedAmount);
});
