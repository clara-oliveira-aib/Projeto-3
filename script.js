//1. Criação do Array com 4 jogos ([])
let jogos = ["Minecraft", "FIFA", "GTA V", "Valorant"];
console.log("Lista inicial:", jogos);
document.getElementById("lista-inicial").textContent = jogos.join(" • ");

// 2. Acesso e alteração pelo índice (começa em 0)
console.log("Primeiro jogo (índice 0):", jogos[0]);
jogos[1] = "Rocket League";
console.log("Após alterar o índice 1:", jogos);

// 3. Métodos .pop() e .push()
jogos.pop(); // Remove o último elemento
console.log("Depois do .pop():", jogos);

jogos.push("Fortnite"); // Adiciona no fim
console.log("Depois do .push():", jogos);
document.getElementById("lista-intermedia").textContent = jogos.join(" • ");

// 4. Pedir novo elemento e verificar se já existe na lista
let novoJogo = prompt("Escreve o nome de um novo jogo:");

if (novoJogo == "" || novoJogo == null) {
    alert("Não escreveste nenhum jogo!");
} else if (jogos.includes(novoJogo)) {
    alert("Esse jogo já está na lista!");
} else {
    jogos.push(novoJogo);
}

// 5. Mostrar lista final e total (.length)
console.log("Lista final:", jogos);
console.log("Total de itens:", jogos.length);

document.getElementById("lista-final").textContent = jogos.join(" • ");
document.getElementById("total-jogos").textContent = jogos.length;
