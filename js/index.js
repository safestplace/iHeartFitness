//==========================
//BMI calculator on java script
//==========================
function calcBMI() {
    let weight = parseFloat(document.getElementById("weight").value);
    let height = parseFloat(document.getElementById("height").value);
    let weightUnit = document.getElementById("weight-unit").value;
    let heightUnit = document.getElementById("height-unit").value;

    if (!weight || !height || height <= 0) {
        alert("Please enter valid weight and height.");
        return;
    }

    // Convert weight to kg if lb
    if (weightUnit === "lb") {
        weight = weight * 0.453592;
    }

    // Convert height to meters if cm
    if (heightUnit === "cm") {
        height = height / 100;
    }

    let bmi = weight / (height * height);

    document.getElementById("bmi-output").textContent = bmi.toFixed(1);

    if (bmi > 29.9) {
        alert("You are obese. It's advisable to seek guidance from a healthcare professional for a comprehensive health plan.");
    }
}
//==========================    
// Signup function
//==========================
function signup() {
    let email = document.getElementById("email").value;
    let password = document.getElementById("psw").value;
    let repeatPassword = document.getElementById("psw-repeat").value;
    let name = document.getElementById("name").value;

    if (!email || !password || !repeatPassword || !name) {
        alert("Please fill in all fields.");
        return;
    }
    if (password !== repeatPassword) {
        alert("Passwords do not match.");
        return;
    }
    localStorage.setItem("email", email);
    localStorage.setItem("password", password);
    localStorage.setItem("name", name);
    alert("Registration successful! Please log in.");
    window.location.href = "login.html";
}
//==========================
// Login function
//==========================
function login() {
    let email = document.getElementById("mail").value;
    let password = document.getElementById("pw").value;
    let storedEmail = localStorage.getItem("email");
    let storedPassword = localStorage.getItem("password");
    if (email === storedEmail && password === storedPassword) {
        alert("Login successful!");
        window.location.href = "accountpage.html";
    }
    else {
        alert("Invalid email or password.");
        return;
    }
}
// ==========================
// Account Page Load Function
// ==========================
function loadAccountPage() {
    let storedName = localStorage.getItem("name");
    document.getElementById("welcomeMessage").innerText = "Welcome, " + storedName + "!";

}
// ==========================
//tracker function
// ==========================
