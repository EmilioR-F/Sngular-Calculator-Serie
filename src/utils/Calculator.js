export default class Calculator {

  static triangular(n) {
    return (n * (n + 1)) / 2;
  }

  static primo(n) {
    if (n <= 0) throw new Error("El valor de n debe ser mayor que 0 en primo(n)");
    let count = 0;    // Cantidad de primos encontrados
    let num = 2;      // El número actual a probar

    while (true) {
      if (Calculator.isPrime(num)) {  // Si num es primo...
        count++;                      // ...sumamos uno a nuestro contador
        if (count === n) return num;  // Si ya llegamos al enésimo , lo regresamos
      }
      num++;  // Probamos el siguiente número
    }
  }

  static isPrime(num) {
    if (num < 2) return false; // 0 y 1 no son primos
    for (let i = 2; i <= Math.sqrt(num); i++) {
      if (num % i === 0) return false; // Si tiene divisores, no es primo
    }
    return true; // Si pasa todo eso, es primo
  }


  static fibonacci(n) {
    if (n <= 0) throw new Error("El valor de n debe ser mayor que 0 en fibonacci(n)");
    if (n <= 0) return 0;
    if (n === 1) return 0;
    if (n === 2) return 1;

    let a = 0, b = 1, c;
    for (let i = 3; i <= n; i++) {
      c = a + b;
      a = b;
      b = c;
    }
    return b;
  }

  static serie(n) {
    if (n <= 0) throw new Error("El valor de n debe ser mayor que 0 en serie(n)");
    return Calculator.triangular(n * 2) - Calculator.primo(n) - Calculator.fibonacci(n);
  }
}