// Consumidor existente: não alteres a interface de reservar.
import {reservar} from "./reservas.mjs";
export function finalizar(stock,encomenda){return reservar(stock,encomenda.linhas);}
