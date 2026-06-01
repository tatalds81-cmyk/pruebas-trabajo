const {
    agregarUsuario,
    buscarUsuario,
    eliminarUsuario,
    limpiarUsuarios
} = require("./usuarios");

describe("Gestor de usuarios", () => {
    beforeEach(() => {
        limpiarUsuarios();
    });

    test("debe agregar un usuario", () => {
        const usuario = { id: 1, nombre: "Cesar" };

        expect(agregarUsuario(usuario)).toEqual(usuario);
        expect(buscarUsuario(1)).toEqual(usuario);
    });

    test("debe buscar un usuario", () => {
        const usuario = { id: 2, nombre: "Laura" };

        agregarUsuario(usuario);

        expect(buscarUsuario(2)).toEqual(usuario);
    });

    test("debe eliminar un usuario", () => {
        agregarUsuario({ id: 3, nombre: "Andres" });

        expect(eliminarUsuario(3)).toBe(true);
        expect(buscarUsuario(3)).toBeUndefined();
    });

    test("debe retornar falso si el usuario no existe", () => {
        expect(eliminarUsuario(99)).toBe(false);
    });
});
