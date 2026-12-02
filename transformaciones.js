// Figura en forma de L
const puntos = [
    { nombre: "A", x: 0, y: 0 },
    { nombre: "B", x: 2, y: 0 },
    { nombre: "C", x: 2, y: 1 },
    { nombre: "D", x: 1, y: 1 },
    { nombre: "E", x: 1, y: 3 },
    { nombre: "F", x: 0, y: 3 }
];

function multiplicar(matriz, x, y)
{
    let nx = matriz[0][0] * x + matriz[0][1] * y;
    let ny = matriz[1][0] * x + matriz[1][1] * y;

    // Redondear a 2 decimales
    nx = Math.round(nx * 100) / 100;
    ny = Math.round(ny * 100) / 100;

    return { x: nx, y: ny };
}

function multiplicarMatrices(A, B)
{
    return [
        [
            A[0][0] * B[0][0] + A[0][1] * B[1][0],
            A[0][0] * B[0][1] + A[0][1] * B[1][1]
        ],
        [
            A[1][0] * B[0][0] + A[1][1] * B[1][0],
            A[1][0] * B[0][1] + A[1][1] * B[1][1]
        ]
    ];
}

function dibujar(nuevosPuntos)
{
    const canvas = document.getElementById("canvas");
    const ctx = canvas.getContext("2d");
    const centro = 240;
    const escala = 34;

    ctx.clearRect(0, 0, 480, 480);

    // Cuadricula
    ctx.strokeStyle = "#e5e5e5";
    ctx.lineWidth = 1;
    for (let i = 0; i <= 480; i += escala)
    {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i, 480);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(0, i);
        ctx.lineTo(480, i);
        ctx.stroke();
    }

    // Ejes X y Y
    ctx.strokeStyle = "#000";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(0, centro);
    ctx.lineTo(480, centro);
    ctx.moveTo(centro, 0);
    ctx.lineTo(centro, 480);
    ctx.stroke();

    // Numeros en los ejes
    ctx.fillStyle = "#333";
    ctx.font = "11px Arial";
    for (let i = -6; i <= 6; i++)
    {
        if (i !== 0)
        {
            ctx.fillText(i, centro + (i * escala) - 3, centro + 12);
            ctx.fillText(i, centro + 5, centro - (i * escala) + 3);
        }
    }

    // Dibujar figura original (azul)
    trazar(ctx, puntos, "blue", "rgba(0, 0, 255, 0.1)", centro, escala);

    // Dibujar figura transformada (rojo)
    trazar(ctx, nuevosPuntos, "red", "rgba(255, 0, 0, 0.15)", centro, escala);
}

function trazar(ctx, lista, color, relleno, centro, escala)
{
    ctx.beginPath();
    for (let i = 0; i < lista.length; i++)
    {
        let px = centro + lista[i].x * escala;
        let py = centro - lista[i].y * escala;

        if (i === 0)
        {
            ctx.moveTo(px, py);
        }
        else
        {
            ctx.lineTo(px, py);
        }
    }
    ctx.closePath();
    ctx.fillStyle = relleno;
    ctx.fill();
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    ctx.stroke();

    // Puntos y letras
    ctx.fillStyle = color;
    for (let i = 0; i < lista.length; i++)
    {
        let px = centro + lista[i].x * escala;
        let py = centro - lista[i].y * escala;
        ctx.fillRect(px - 2, py - 2, 4, 4);
        ctx.fillText(lista[i].nombre, px + 4, py - 4);
    }
}

function calcular()
{
    const op = document.getElementById("opcion").value;
    const cajaMatriz = document.getElementById("matrizTxt");
    const tabla = document.getElementById("tablaPuntos");

    let matriz = [[1, 0], [0, 1]];
    const R90 = [[0, -1], [1, 0]];
    const Fx = [[1, 0], [0, -1]];

    if (op === "identidad")
    {
        matriz = [[1, 0], [0, 1]];
        cajaMatriz.textContent = "[ 1   0 ]\n[ 0   1 ]";
    }
    else if (op === "rot90")
    {
        matriz = R90;
        cajaMatriz.textContent = "[ 0  -1 ]\n[ 1   0 ]";
    }
    else if (op === "rot45")
    {
        let rad = Math.PI / 4;
        matriz = [[Math.cos(rad), -Math.sin(rad)], [Math.sin(rad), Math.cos(rad)]];
        cajaMatriz.textContent = "[ 0.71  -0.71 ]\n[ 0.71   0.71 ]";
    }
    else if (op === "refX")
    {
        matriz = Fx;
        cajaMatriz.textContent = "[ 1   0 ]\n[ 0  -1 ]";
    }
    else if (op === "refY")
    {
        matriz = [[-1, 0], [0, 1]];
        cajaMatriz.textContent = "[ -1  0 ]\n[  0  1 ]";
    }
    else if (op === "dilatacion")
    {
        matriz = [[2, 0], [0, 2]];
        cajaMatriz.textContent = "[ 2   0 ]\n[ 0   2 ]";
    }
    else if (op === "contraccion")
    {
        matriz = [[0.5, 0], [0, 0.5]];
        cajaMatriz.textContent = "[ 0.5   0  ]\n[  0   0.5 ]";
    }
    else if (op === "cero")
    {
        matriz = [[0, 0], [0, 0]];
        cajaMatriz.textContent = "[ 0   0 ]\n[ 0   0 ]";
    }
    else if (op === "proyX")
    {
        matriz = [[1, 0], [0, 0]];
        cajaMatriz.textContent = "[ 1   0 ]\n[ 0   0 ]";
    }
    else if (op === "comp1")
    {
        matriz = multiplicarMatrices(Fx, R90);
        cajaMatriz.textContent = "[ 0  -1 ]\n[-1   0 ]\n(Fx * R90)";
    }
    else if (op === "comp2")
    {
        matriz = multiplicarMatrices(R90, Fx);
        cajaMatriz.textContent = "[ 0   1 ]\n[ 1   0 ]\n(R90 * Fx)";
    }
    else if (op === "traslacion")
    {
        matriz = null;
        cajaMatriz.textContent = "T(x,y) = (x + 2, y)\nNo tiene matriz 2x2 (no lineal)";
    }

    let resultados = [];
    tabla.innerHTML = "";

    for (let i = 0; i < puntos.length; i++)
    {
        let p = puntos[i];
        let res;

        if (op === "traslacion")
        {
            res = { x: p.x + 2, y: p.y };
        }
        else
        {
            res = multiplicar(matriz, p.x, p.y);
        }

        resultados.push({
            nombre: p.nombre + "'",
            x: res.x,
            y: res.y
        });

        tabla.innerHTML += "<tr>" +
            "<td>" + p.nombre + "</td>" +
            "<td>(" + p.x + ", " + p.y + ")</td>" +
            "<td>(" + res.x + ", " + res.y + ")</td>" +
            "</tr>";
    }

    dibujar(resultados);
}

calcular();