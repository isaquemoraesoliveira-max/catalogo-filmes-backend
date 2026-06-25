function selectionSort(lista, comparar) {
const resultado = [...lista];
for (let i = 0; i < resultado.length - 1; i++) {
let indiceEscolhido = i;
for (let j = i + 1; j < resultado.length; j++) {
if (comparar(resultado[j], resultado[indiceEscolhido]) < 0) {
indiceEscolhido = j;
}
}
[resultado[i], resultado[indiceEscolhido]] = [resultado[indiceEscolhido], resultado[i]];
}
return resultado;
}
function insertionSort(lista, comparar) {
const resultado = [...lista];
for (let i = 1; i < resultado.length; i++) {
const atual = resultado[i];
let j = i - 1;
while (j >= 0 && comparar(resultado[j], atual) > 0) {
resultado[j + 1] = resultado[j];
j--;
}
resultado[j + 1] = atual;
}
return resultado;
}
function buscaLinear(lista, id) {
for (const item of lista) {
if (item.id === id) {
return item;
}
}
return null;
}
function buscaBinariaPorId(lista, id) {
const ordenada = selectionSort(lista, (a, b) => a.id.localeCompare(b.id));
let inicio = 0;
let fim = ordenada.length - 1;
while (inicio <= fim) {
const meio = Math.floor((inicio + fim) / 2);
const filmeDoMeio = ordenada[meio];
if (filmeDoMeio.id === id) {
return filmeDoMeio;
}
if (filmeDoMeio.id < id) {
inicio = meio + 1;
} else {
fim = meio - 1;
}
}
return null;
}
module.exports = {
selectionSort,
insertionSort,
buscaLinear,
buscaBinariaPorId
};