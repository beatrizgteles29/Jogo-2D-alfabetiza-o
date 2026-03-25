let player = document.getElementById("player");
let jogo = document.getElementById("jogo");

let posX = 370;

let pontos = 0;
let vidas = 3;
let rodando = false;

// SONS
let somMoeda = new Audio("audio/moeda.mp3");
let somHit = new Audio("audio/hit.mp3");

function iniciarJogo() {
    document.getElementById("menu").style.display = "none";
    rodando = true;
}

// MOVIMENTO
document.addEventListener("keydown", (e) => {

    if (!rodando) return;

    if (e.key === "d" && posX > 0) {
        posX -= 30;
    }

    if (e.key === "a" && posX < 740) {
        posX += 30;
    }

    player.style.left = posX + "px";
});

// VOGAIS
function criarVogal() {

    if (!rodando) return;

    let vogais = ["A", "E", "I", "O", "U"];

    let item = document.createElement("div");
    item.classList.add("item");
    item.innerText = vogais[Math.floor(Math.random() * 5)];

    item.style.left = Math.random() * 760 + "px";
    item.style.top = "0px";

    jogo.appendChild(item);

    let queda = setInterval(() => {

        let top = parseInt(item.style.top);
        item.style.top = top + 5 + "px";

        verificarColisao(item, "vogal", queda);

        if (top > 480) {
            item.remove();
            clearInterval(queda);
        }

    }, 30);
}

// MOEDA
function criarMoeda() {

    if (!rodando) return;

    let moeda = document.createElement("img");
    moeda.src = "img/moeda.png";
    moeda.classList.add("moeda");

    moeda.style.left = Math.random() * 760 + "px";
    moeda.style.top = "0px";

    jogo.appendChild(moeda);

    let queda = setInterval(() => {

        let top = parseInt(moeda.style.top);
        moeda.style.top = top + 6 + "px";

        verificarColisao(moeda, "moeda", queda);

        if (top > 480) {
            moeda.remove();
            clearInterval(queda);
        }

    }, 30);
}

// OBSTÁCULO
function criarObstaculo() {

    if (!rodando) return;

    let obs = document.createElement("div");
    obs.classList.add("obstaculo");

    obs.style.left = Math.random() * 760 + "px";
    obs.style.top = "0px";

    jogo.appendChild(obs);

    let queda = setInterval(() => {

        let top = parseInt(obs.style.top);
        obs.style.top = top + 7 + "px";

        verificarColisao(obs, "obstaculo", queda);

        if (top > 480) {
            obs.remove();
            clearInterval(queda);
        }

    }, 30);
}

// COLISÃO
function verificarColisao(obj, tipo, intervalo) {

    let playerRect = player.getBoundingClientRect();
    let objRect = obj.getBoundingClientRect();

    if (
        playerRect.left < objRect.right &&
        playerRect.right > objRect.left &&
        playerRect.top < objRect.bottom &&
        playerRect.bottom > objRect.top
    ) {

        if (tipo === "vogal") {
            pontos += 10;
        }

        if (tipo === "moeda") {
            pontos += 20;
            somMoeda.play();
        }

        if (tipo === "obstaculo") {
            vidas--;
            somHit.play();
        }

        atualizarInfo();
        obj.remove();
        clearInterval(intervalo);

        if (vidas <= 0) {
            alert("Game Over!");
            location.reload();
        }

        if (pontos >= 150) {
            alert("Você venceu!");
            location.reload();
        }
    }
}

function atualizarInfo() {
    document.getElementById("pontos").innerText = pontos;
    document.getElementById("vidas").innerText = vidas;
}

// LOOP
setInterval(criarVogal, 1200);
setInterval(criarMoeda, 2000);
setInterval(criarObstaculo, 1800);