const precoUnitario = 12.00;
const quantidade = 5;
const desconto = 8.00;

const subtotal = precoUnitario * quantidade;
const valorFinal = subtotal - desconto;

console.log(`Subtotal: R$ ${subtotal.toFixed(2)}`);
console.log(`Valor final: R$ ${valorFinal.toFixed(2)}`);