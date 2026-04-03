function checkCode() {
    const input = document.getElementById('accessCode').value;
    if (input === "FREE2026") {
        document.getElementById('loginPage').style.display = 'none';
        document.getElementById('appPage').style.display = 'block';
    } else { alert("❌ Code incorrect !"); }
}

function generer() {
    const model = document.getElementById('phoneModel').value;
    const dataBox = document.getElementById('data');
    let configs = {
        "max": "🔵 Général: 98 | 🔴 Point Rouge: 92 | 🏹 x2: 100",
        "pro": "🔵 Général: 100 | 🔴 Point Rouge: 95 | 🏹 x2: 98",
        "small": "🔵 Général: 95 | 🔴 Point Rouge: 100 | 🏹 x2: 100"
    };
    dataBox.innerHTML = configs[model];
    document.getElementById('resultBox').style.display = 'block';
}

function openGame() {
    alert("⚡ Optimisation terminée !");
    window.location.href = "freefire://"; 
}