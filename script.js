const video = document.getElementById('video');
const canvas = document.createElement('canvas');
const snap = document.getElementById('snap');
const diagnoseBtn = document.getElementById('diagnose');
const result = document.getElementById('result');
const diagnosis = document.getElementById('diagnosis');
const photoPreview = document.getElementById('photoPreview');
let photoTaken = null;

// 1. Mostrar IP + QR
function showIP() {
    const ip = location.hostname;
    const port = location.port || (location.protocol === 'https:' ? 443 : 80);
    const url = `${location.protocol}//${ip}:${port}`;
    
    document.getElementById('ip').innerHTML = `
        Abre en tu móvil:<br>
        <b>${url}</b>
    `;

    new QRCode(document.getElementById("qrcode"), {
        text: url,
        width: 200,
        height: 200,
        colorDark: "#1b5e20",
        colorLight: "#ffffff"
    });
}

// 2. Iniciar cámara
async function startCamera() {
    try {
        const stream = await navigator.mediaDevices.getUserMedia({
            video: { facingMode: "environment" }
        });
        video.srcObject = stream;
        video.play();
    } catch (err) {
        alert("Activa la cámara para usar esta app");
    }
}

// 3. Tomar foto
snap.onclick = () => {
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    canvas.getContext('2d').drawImage(video, 0, 0);
    photoTaken = canvas.toDataURL('image/jpeg', 0.95);
    photoPreview.src = photoTaken;
    result.style.display = 'block';
    photoPreview.scrollIntoView({ behavior: 'smooth' });
};

// 4. Diagnosticar
diagnoseBtn.onclick = () => {
    if (!photoTaken) {
        alert("Primero toma una foto");
        return;
    }

    const sintomas = document.getElementById('symptoms').value.toLowerCase().trim();
    
    let problema = "Planta sana";
    let cura = "Sigue cuidándola con amor";

    if (sintomas.includes("amarill") || sintomas.includes("seca")) {
        problema = "Falta de agua o exceso de sol";
        cura = "Riega cada 2-3 días. Ponla en semisombra. Usa agua sin cloro.";
    }
    else if (sintomas.includes("mancha") || sintomas.includes("punto") || sintomas.includes("negro")) {
        problema = "Hongo (Phytophthora o Mildiu)";
        cura = "Corta hojas enfermas. Rocía con: 1 litro agua + 1 cucharada bicarbonato + 3 gotas jabón. Cada 3 días.";
    }
    else if (sintomas.includes("mosca") || sintomas.includes("blanca") || sintomas.includes("insecto")) {
        problema = "Mosca blanca o pulgones";
        cura = "Mezcla: 1 litro agua + 1 cucharada jabón potásico + 1 diente de ajo machacado. Rocía debajo de las hojas.";
    }
    else if (sintomas.includes("caen") || sintomas.includes("marchita")) {
        problema = "Exceso de riego (raíz podrida)";
        cura = "Deja secar la tierra 5 días. Trasplanta con tierra nueva y drenaje.";
    }
    else if (sintomas === "" || sintomas.length < 5) {
        problema = "No detecto problemas graves";
        cura = "Riego moderado, luz indirecta, abono cada 15 días.";
    }

    diagnosis.innerHTML = `
        <b>Problema:</b> ${problema}<br><br>
        <b>Cómo curarla:</b><br>
        <span style="color:#2e7d32;">${cura}</span><br><br>
        <b>Consejo extra:</b> Toca la tierra: si está seca 2 cm, riega.
    `;
    result.style.display = 'block';
    result.scrollIntoView({ behavior: 'smooth' });
};

// INICIAR
window.onload = () => {
    showIP();
    startCamera();
};