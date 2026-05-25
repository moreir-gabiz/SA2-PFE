const caixa = document.querySelector("#caixa-magica");

let largura = 300;
let altura = 300;

document.addEventListener("keydown", function(event) {

    // Mostra a última tecla apertada
    caixa.innerText = event.key;

    // R = vermelho
    if (event.key === "r" || event.key === "R") {
        caixa.style.backgroundColor = "red";
    }

    // B = azul
    if (event.key === "b" || event.key === "B") {
        caixa.style.backgroundColor = "blue";
    }

    // G = verde
    if (event.key === "g" || event.key === "G") {
        caixa.style.backgroundColor = "green";
    }

    // Enter = aumenta
    if (event.key === "Enter") {

        largura += 50;
        altura += 50;

        caixa.style.width = largura + "px";
        caixa.style.height = altura + "px";
    }

    // Backspace = apaga o texto
    if (event.key === "Backspace") {
        caixa.innerText = "";
    }

});