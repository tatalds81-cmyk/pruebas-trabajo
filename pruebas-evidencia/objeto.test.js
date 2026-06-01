function createUsuario() {
    return {
        nombre: "Cesar",
        edad: 30
    };
}

test("validar creacion de objetos de usuarios", () => {
    expect(createUsuario()).toEqual({
        nombre: "Cesar",
        edad: 30
    });
    expect(createUsuario()).not.toBeNull();
});
