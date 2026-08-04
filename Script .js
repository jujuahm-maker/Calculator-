const welcomeScreen = document.getElementById("welcome-screen");
const calculatorScreen = document.getElementById("calculator-screen");

setTimeout(() => {
    welcomeScreen.style.display = "none";
    calculatorScreen.style.display = "block";
}, 3000);