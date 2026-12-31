    
const canvas = document.getElementById("flor");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const cx = canvas.width / 2;
const cy = canvas.height / 2 - 50;

// Colores del tulipán
const colores = [
    "#b30047",
    "#e91e63",
    "#ff4081",
    "#ff6699",
    "#ff85ad",
    "#ff4081"
];

// ==========================
// TALLO
// ==========================

function dibujarTallo() {

    ctx.beginPath();
    ctx.moveTo(cx, cy + 25);

    ctx.quadraticCurveTo(
        cx + 10,
        cy + 150,
        cx,
        cy + 280
    );

    ctx.lineWidth = 9;
    ctx.lineCap = "round";
    ctx.strokeStyle = "#228b22";
    ctx.stroke();

    // Hojas
    dibujarHoja(cx - 12, cy + 130, -0.8);
    dibujarHoja(cx + 10, cy + 190, 0.7);
}

// ==========================
// HOJAS DEL TULIPÁN
// ==========================

function dibujarHoja(x, y, rotacion) {

    ctx.save();

    ctx.translate(x, y);
    ctx.rotate(rotacion);

    ctx.beginPath();

    ctx.moveTo(0, 0);

    ctx.bezierCurveTo(
        -35, -15,
        -35, 55,
        0, 110
    );

    ctx.bezierCurveTo(
        20, 55,
        15, 15,
        0, 0
    );

    ctx.fillStyle = "#228b22";
    ctx.fill();

    // Nervadura
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(5, 50, 0, 105);

    ctx.strokeStyle = "#145a32";
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.restore();
}

// ==========================
// PÉTALOS DEL TULIPÁN
// ==========================

function dibujarPetalo(x, y, rotacion, color, escala = 1) {

    ctx.save();

    ctx.translate(cx + x, cy + y);
    ctx.rotate(rotacion);
    ctx.scale(escala, escala);

    // Degradado para dar volumen
    const gradiente = ctx.createLinearGradient(
        -40, -100,
        40, 40
    );

    gradiente.addColorStop(0, "#ffb3cc");
    gradiente.addColorStop(0.4, color);
    gradiente.addColorStop(1, "#a80040");

    ctx.beginPath();

    // Base del pétalo
    ctx.moveTo(0, 40);

    // Lado izquierdo
    ctx.bezierCurveTo(
        -45, 15,
        -50, -65,
        -20, -105
    );

    // Punta superior
    ctx.bezierCurveTo(
        -8, -120,
        8, -120,
        20, -105
    );

    // Lado derecho
    ctx.bezierCurveTo(
        50, -65,
        45, 15,
        0, 40
    );

    ctx.closePath();

    ctx.fillStyle = gradiente;
    ctx.fill();

    // Borde suave del pétalo
    ctx.strokeStyle = "rgba(150, 0, 50, 0.25)";
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Nervadura central
    ctx.beginPath();
    ctx.moveTo(0, 25);
    ctx.quadraticCurveTo(-5, -40, 0, -95);

    ctx.strokeStyle = "rgba(255, 220, 230, 0.35)";
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.restore();
}

// ==========================
// PÉTALOS DEL TULIPÁN
// ==========================

const petalos = [

    // Pétalos traseros
    {
        x: -38,
        y: 0,
        rotacion: -0.30,
        color: "#d81b60",
        escala: 0.95
    },

    {
        x: 38,
        y: 0,
        rotacion: 0.30,
        color: "#d81b60",
        escala: 0.95
    },

    // Pétalos centrales
    {
        x: -18,
        y: 0,
        rotacion: -0.12,
        color: "#ff4081",
        escala: 1.05
    },

    {
        x: 18,
        y: 0,
        rotacion: 0.12,
        color: "#ff6699",
        escala: 1.05
    },

    // Pétalo frontal
    {
        x: 0,
        y: 12,
        rotacion: 0,
        color: "#ff85ad",
        escala: 1.08
    }
];

// ==========================
// ANIMACIÓN
// ==========================

let petaloActual = 0;
let talloDibujado = false;

function animar() {

    // Dibujar el tallo una sola vez
    if (!talloDibujado) {

        dibujarTallo();

        talloDibujado = true;
    }

    // Dibujar los pétalos progresivamente
    if (petaloActual < petalos.length) {

        const p = petalos[petaloActual];

        dibujarPetalo(
            p.x,
            p.y,
            p.rotacion,
            p.color,
            p.escala
        );

        petaloActual++;

        // Velocidad de aparición
        setTimeout(() => {
            requestAnimationFrame(animar);
        }, 350);

    }

}

animar();
