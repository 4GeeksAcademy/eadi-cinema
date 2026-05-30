// src/cinema.test.ts
// Pruebas y ejemplos de uso para la lógica de la sala de cine
import {
  inicializarSala,
  mostrarSala,
  reservarAsiento,
  contarAsientos,
  buscarAsientosContiguos
} from './cinema';

function separador() {
  console.log('\n' + '-'.repeat(40) + '\n');
}

// Escenario 1: Sala vacía
console.log('Escenario 1: Sala vacía');
let sala = inicializarSala();
mostrarSala(sala);
console.log(contarAsientos(sala));
separador();

// Escenario 2: Sala parcialmente ocupada
console.log('Escenario 2: Sala parcialmente ocupada');
reservarAsiento(sala, 0, 0);
reservarAsiento(sala, 2, 5);
reservarAsiento(sala, 7, 9);
mostrarSala(sala);
console.log(contarAsientos(sala));
separador();

// Escenario 3: Intentar reservar un asiento ocupado
console.log('Escenario 3: Intentar reservar un asiento ocupado');
const exito = reservarAsiento(sala, 0, 0);
console.log(exito ? 'Reserva confirmada' : 'El asiento ya está ocupado');
mostrarSala(sala);
separador();

// Escenario 4: Buscar asientos contiguos
console.log('Escenario 4: Buscar asientos contiguos');
const contiguos = buscarAsientosContiguos(sala);
if (contiguos) {
  console.log('Asientos contiguos encontrados:', contiguos);
} else {
  console.log('No hay asientos contiguos disponibles');
}
separador();

// Escenario 5: Sala casi llena
console.log('Escenario 5: Sala casi llena');
for (let i = 0; i < 8; i++) {
  for (let j = 0; j < 10; j++) {
    if (sala[i][j] === 0 && !(i === 7 && j === 8)) {
      reservarAsiento(sala, i, j);
    }
  }
}
mostrarSala(sala);
console.log(contarAsientos(sala));
separador();

// Escenario 6: Sala completamente llena
console.log('Escenario 6: Sala completamente llena');
reservarAsiento(sala, 7, 8);
mostrarSala(sala);
console.log(contarAsientos(sala));
separador();

// Escenario 7: Buscar asientos contiguos en sala llena
console.log('Escenario 7: Buscar asientos contiguos en sala llena');
const contiguosLleno = buscarAsientosContiguos(sala);
if (contiguosLleno) {
  console.log('Asientos contiguos encontrados:', contiguosLleno);
} else {
  console.log('No hay asientos contiguos disponibles');
}
