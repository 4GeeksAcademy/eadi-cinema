// Array.from crea 8 filas y dentro de cada una un array de 10 columnas, todas inicializadas a 0 (libres).
export function inicializarSala(): number[][] {
  return Array.from({ length: 8 }, () => Array(10).fill(0));
}

//
export function mostrarSala(sala: number[][]): void {
  let header = '    ' + Array.from({ length: 10 }, (_, i) => i).join('  ');
  console.log(header);
  sala.forEach((fila, i) => {
    let row = fila
      .map(asiento => (asiento === 1 ? 'X' : 'L'))
      .join('  ');
    console.log(`${i} | ${row}`);
  });
}

/**
 * Reserva un asiento si está disponible.
 * Devuelve true si la reserva fue exitosa, false si ya estaba ocupado.
 */
export function reservarAsiento(sala: number[][], fila: number, columna: number): boolean {
  if (sala[fila][columna] === 1) {
    return false;
  }
  sala[fila][columna] = 1;
  return true;
}

/**
 * Cuenta asientos ocupados y libres.
 * Devuelve un objeto con ambos conteos.
 */
export function contarAsientos(sala: number[][]): { ocupados: number; libres: number } {
  let ocupados = 0;
  let libres = 0;
  sala.forEach(fila => {
    fila.forEach(asiento => {
      if (asiento === 1) ocupados++;
      else libres++;
    });
  });
  return { ocupados, libres };
}

/**
 * Busca dos asientos libres contiguos en la misma fila.
 * Devuelve las posiciones si existen, si no, null.
 */
export function buscarAsientosContiguos(sala: number[][]): [number, number][] | null {
  for (let i = 0; i < sala.length; i++) {
    for (let j = 0; j < sala[i].length - 1; j++) {
      if (sala[i][j] === 0 && sala[i][j + 1] === 0) {
        return [ [i, j], [i, j + 1] ];
      }
    }
  }
  return null;
}
