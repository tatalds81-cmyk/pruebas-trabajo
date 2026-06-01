const usuarios = [];

function agregarUsuario(usuario) {
    usuarios.push(usuario);
    return usuario;
}

function buscarUsuario(id) {
    return usuarios.find((usuario) => usuario.id === id);
}

function eliminarUsuario(id) {
    const indice = usuarios.findIndex((usuario) => usuario.id === id);

    if (indice === -1) {
        return false;
    }

    usuarios.splice(indice, 1);
    return true;
}

function limpiarUsuarios() {
    usuarios.length = 0;
}

module.exports = {
    agregarUsuario,
    buscarUsuario,
    eliminarUsuario,
    limpiarUsuarios
};
