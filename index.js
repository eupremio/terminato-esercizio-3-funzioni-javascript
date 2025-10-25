function contaCifre(numero) {
  if (numero <= 9) {
    return `1 cifra`;
  } else if (numero <= 99) {
    return `2 cifre`;
  } else if (numero <= 999) {
    return `3 cifre `;
  } else if (numero <= 9999) {
    return `4 cifre`;
  } else {
    return `numero troppo grande`;
  }
}
console.log(contaCifre(10000));
