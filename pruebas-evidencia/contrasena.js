function validarLongitud(contrasena) {
    return contrasena.length >= 8;
}

function validarMayuscula(contrasena) {
    return /[A-Z]/.test(contrasena);
}

function validarNumero(contrasena) {
    return /\d/.test(contrasena);
}

function validarContrasena(contrasena) {
    return validarLongitud(contrasena)
        && validarMayuscula(contrasena)
        && validarNumero(contrasena);
}

module.exports = {
    validarLongitud,
    validarMayuscula,
    validarNumero,
    validarContrasena
};
