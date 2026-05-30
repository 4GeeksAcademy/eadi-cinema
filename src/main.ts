import "./style.css";
import {
  buscarAsientosContiguos,
  contarAsientos,
  inicializarSala,
  reservarAsiento
} from "./cinema";

const seatMap = document.querySelector<HTMLDivElement>("#seat-map");
const ocupadosEl = document.querySelector<HTMLParagraphElement>("#ocupados");
const libresEl = document.querySelector<HTMLParagraphElement>("#libres");
const mensajeEl = document.querySelector<HTMLDivElement>("#mensaje");
const buscarContiguosBtn = document.querySelector<HTMLButtonElement>("#buscar-contiguos");

if (!seatMap || !ocupadosEl || !libresEl || !mensajeEl || !buscarContiguosBtn) {
  throw new Error("Faltan elementos requeridos en el HTML.");
}

const seatMapEl = seatMap;
const ocupadosNode = ocupadosEl;
const libresNode = libresEl;
const mensajeNode = mensajeEl;
const buscarContiguosBtnEl = buscarContiguosBtn;

// Estado de la sala (arreglo bidimensional)
let sala = inicializarSala();

// Renderiza el mapa de asientos
function renderSala() {
  seatMapEl.innerHTML = "";

  const tabla = document.createElement("div");
  tabla.className = "mx-auto w-full max-w-4xl space-y-2";

  const header = document.createElement("div");
  header.className = "grid w-full grid-cols-11 gap-2";
  header.innerHTML =
    "<span class='h-9 w-full'></span>" +
    Array.from(
      { length: 10 },
      (_, i) =>
        `<span class='grid h-9 w-full place-items-center rounded-md border border-slate-700 bg-slate-800/80 text-xs font-semibold text-slate-200'>${i}</span>`
    ).join("");
  tabla.appendChild(header);

  sala.forEach((fila, i) => {
    const row = document.createElement("div");
    row.className = "grid w-full grid-cols-11 gap-2";

    const label = document.createElement("span");
    label.textContent = i.toString();
    label.className = "grid h-9 w-full place-items-center rounded-md border border-slate-700 bg-slate-800/80 text-xs font-semibold text-cyan-100";
    row.appendChild(label);

    fila.forEach((asiento, j) => {
      const btn = document.createElement("button");
      btn.className = `h-9 w-full rounded-md border text-xs font-black transition duration-200 ${
        asiento === 1
          ? "cursor-not-allowed border-rose-300/20 bg-rose-500 text-white"
          : "cursor-pointer border-emerald-300/30 bg-emerald-500 text-emerald-950 hover:-translate-y-0.5 hover:bg-emerald-400"
      }`;
      btn.textContent = asiento === 1 ? "X" : "L";
      btn.title = `Fila ${i}, Columna ${j}`;
      btn.setAttribute("aria-disabled", asiento === 1 ? "true" : "false");
      btn.onclick = () => reservar(i, j);
      row.appendChild(btn);
    });

    tabla.appendChild(row);
  });

  seatMapEl.appendChild(tabla);
  actualizarContadores();
}

function actualizarContadores() {
  const { ocupados, libres } = contarAsientos(sala);
  ocupadosNode.textContent = String(ocupados);
  libresNode.textContent = String(libres);
}

function mostrarMensaje(texto: string, exito = true) {
  mensajeNode.textContent = texto;
  mensajeNode.className = `min-h-12 rounded-2xl border p-3 text-sm ${
    exito
      ? "border-emerald-300/30 bg-emerald-400/10 text-emerald-100"
      : "border-rose-300/30 bg-rose-400/10 text-rose-100"
  }`;
}

function reservar(fila: number, columna: number) {
  const ok = reservarAsiento(sala, fila, columna);
  if (ok) {
    mostrarMensaje(`Reserva confirmada: fila ${fila}, columna ${columna}.`);
  } else {
    mostrarMensaje(`El asiento fila ${fila}, columna ${columna} ya esta ocupado.`, false);
  }
  renderSala();
}

buscarContiguosBtnEl.addEventListener("click", () => {
  const resultado = buscarAsientosContiguos(sala);
  if (!resultado) {
    mostrarMensaje("No hay dos asientos contiguos libres en este momento.", false);
    return;
  }

  const [a, b] = resultado;
  mostrarMensaje(
    `Asientos contiguos disponibles en fila ${a[0]}: columnas ${a[1]} y ${b[1]}.`
  );
});

renderSala();
mostrarMensaje("Selecciona un asiento libre para realizar tu reserva.");
