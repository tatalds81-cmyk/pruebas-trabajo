function obtenerDatos() {
    return Promise.resolve("datos obtenidos");
}

describe("Pruebas con promesas", () => {
    test("debe obtener datos desde una promesa", async () => {
        await expect(obtenerDatos()).resolves.toBe("datos obtenidos");
    });
});
