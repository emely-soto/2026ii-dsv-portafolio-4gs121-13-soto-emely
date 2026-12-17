/* plan.js — Estado del plan: patrón módulo y Singleton.
   Práctica 4 · Paso 2. */

const codigos = [];   // privado: los códigos elegidos, sin repetir
const oyentes = [];   // funciones a las que se avisa cuando el plan cambia

function avisar() {
    oyentes.forEach((funcion) => funcion());
}

export function agregar(codigo) {
    if (codigos.includes(codigo)) return false;
    codigos.push(codigo);
    avisar();
    return true;
}

export function quitar(codigo) {
    const i = codigos.indexOf(codigo);
    if (i === -1) return;
    codigos.splice(i, 1);
    avisar();
}

export function contiene(codigo) {
    return codigos.includes(codigo);
}

export function listar() {
    return [...codigos];
}

export function alCambiar(funcion) {
    oyentes.push(funcion);
}