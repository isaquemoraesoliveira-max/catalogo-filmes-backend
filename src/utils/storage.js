const fs = require("fs");
const path = require("path");

const DATA_PATH = path.join(__dirname,"..","..", "data", "filmes.json");

function carregarFilmes() {
    if (!fs.existsSync(DATA_PATH)) {
        return [];
}

const dados = fs.readFileSync(DATA_PATH, "utf-8");

if (!dados.trim()) {
    return [];
}

return JSON.parse(dados);
}

function salvarFilmes(filmes) {
    fs.writeFileSync(DATA_PATH, JSON.stringify(filmes, null, 2), "utf-8");
}
module.exports = {
    carregarFilmes,
    salvarFilmes
};