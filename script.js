// Base de données des réglages Headshot 2026
const sensitiveData = {
    // IPHONES
    "iphone15": { sensi: "100/95/98/92", dpi: "Standard", bouton: "42%", technique: "Swipe Rapide" },
    "iphone14": { sensi: "99/92/95/90", dpi: "Standard", bouton: "45%", technique: "Swipe Rapide" },
    "iphone13": { sensi: "98/92/95/90", dpi: "Standard", bouton: "44%", technique: "Swipe Sec" },
    "iphone12": { sensi: "100/88/92/85", dpi: "Standard", bouton: "47%", technique: "Swipe Moyen" },
    "iphone11": { sensi: "95/90/90/80", dpi: "Standard", bouton: "50%", technique: "Swipe Long" },
    "iphone_xr": { sensi: "100/95/100/90", dpi: "Standard", bouton: "48%", technique: "Swipe Sec" },

    // ANDROID - SAMSUNG
    "samsung_s23": { sensi: "100/98/100/95", dpi: "610", bouton: "45%", technique: "Swipe Sec" },
    "samsung_s22": { sensi: "98/95/95/90", dpi: "580", bouton: "46%", technique: "Swipe Moyen" },
    "samsung_a54": { sensi: "100/100/98/92", dpi: "520", bouton: "52%", technique: "Swipe Long" },
    "samsung_a32": { sensi: "100/92/95/85", dpi: "480", bouton: "55%", technique: "Swipe Très Long" },

    // ANDROID - XIAOMI / REDMI
    "redmi_note12": { sensi: "100/95/92/90", dpi: "550", bouton: "49%", technique: "Swipe Sec" },
    "xiaomi_13": { sensi: "98/92/95/88", dpi: "600", bouton: "44%", technique: "Swipe Rapide" },
    "poco_x5": { sensi: "100/100/100/95", dpi: "620", bouton: "47%", technique: "Swipe Sec" },

    // ANDROID - INFINIX / TECNO
    "infinix_hot": { sensi: "100/98/95/90", dpi: "500", bouton: "50%", technique: "Swipe Long" },
    "tecno_spark": { sensi: "95/100/92/85", dpi: "450", bouton: "53%", technique: "Swipe Très Long" }
};

// Fonction pour vérifier le code VIP
function checkCode() {
    const code = document.getElementById('accessCode').value;
    if(code === "FREE2026") {
        document.getElementById('loginPage').style.display = 'none';
        document.getElementById('appPage').style.display = 'block';
    } else {
        alert("❌ Code incorrect !");
    }
}

// Fonction pour afficher les réglages selon le téléphone choisi
function generer() {
    const model = document.getElementById('phoneModel').value;
    const data = sensitiveData[model];
    const dataDiv = document.getElementById('data');
    
    // On affiche la boîte de résultat
    document.getElementById('resultBox').style.display = 'block';
    
    // On écrit les données dans le HTML
    dataDiv.innerHTML = `
        <div style="background: #222; padding: 15px; border-radius: 8px; border: 1px solid #ff0000; margin-bottom: 10px;">
            <p style="margin: 5px 0;">🎯 <b>Sensi :</b> <span style="color: #00ff00;">${data.sensi}</span></p>
            <p style="margin: 5px 0;">📱 <b>DPI :</b> <span style="color: #00ff00;">${data.dpi}</span></p>
            <p style="margin: 5px 0;">🔘 <b>Bouton :</b> <span style="color: #00ff00;">${data.bouton}</span></p>
            <p style="margin: 5px 0; font-size: 0.9em;">🔥 <b>Méthode :</b> ${data.technique}</p>
        </div>
    `;
}

// Fonction de lancement
function openGame() {
    alert("Optimisation terminée ! Lancez Free Fire et réglez votre DPI comme indiqué.");
}
