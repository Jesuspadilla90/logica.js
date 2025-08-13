// Ejercicio 1: Promedio de tres notas
const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

//    rl.question('Ingrese la primera nota: ', (nota1) => {
//          rl.question('Ingrese la segunda nota: ', (nota2) => {
//    rl.question('Ingrese la tercera nota: ', (nota3) => {

//            const n1 = parseFloat(nota1);
//             const n2 = parseFloat(nota2);
//          const n3 = parseFloat(nota3);

//            if (isNaN(n1) || isNaN(n2) || isNaN(n3)) {
//           console.log("Error: Debe ingresar solo números (pueden ser decimales).");
//        } else {
//            const promedio = (n1 + n2 + n3) / 3;
//           console.log(`El promedio de las tres notas es: ${promedio.toFixed(2)}`);
//           }

//          rl.close();
//          });
//        });
//      });

// Ejercicio 2: Conversión de kilómetros a millas


const FACTOR_CONVERSION = 0.621371;

//   rl.question('Ingrese la cantidad en kilómetros: ', (km) => {
//      const kilometros = parseFloat(km);

//      if (isNaN(kilometros)) {
//          console.log("Error: Debe ingresar un número válido.");
//      } else {
//      const millas = kilometros * FACTOR_CONVERSION;
//       console.log(`${kilometros} km equivalen a ${millas.toFixed(2)} millas.`);
//      }

//    rl.close();
//  });


// Ejercicio 3: Costo total de una compra


  rl.question('Ingrese el precio unitario del producto: ', (precio) => {
    rl.question('Ingrese la cantidad de productos comprados: ', (cantidad) => {

         const p = parseFloat(precio);
         const c = parseInt(cantidad);

         if (isNaN(p) || isNaN(c)) {
           console.log("Error: Debe ingresar un precio válido (decimal) y una cantidad válida (entero).");
         } else {
           const total = p * c;
              console.log(`El costo total de la compra es: $${total.toFixed(2)}`);
         }
         rl.close();
      });
   });