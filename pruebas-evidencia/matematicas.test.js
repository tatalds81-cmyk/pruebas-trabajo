const { sumar, dividir } = require("./matematicas");

describe("Pruebas de operaciones matematicas", () => {
    test("debe sumar dos numeros", () => {
        expect(sumar(2, 3)).toBe(5);
        expect(sumar(1, 2)).toBeGreaterThan(2);
    });

    test("debe dividir dos numeros", () => {
        expect(dividir(10, 2)).toBe(5);
    });

    test("debe lanzar un error al dividir por cero", () => {
        expect(() => dividir(10, 0)).toThrow("No se puede dividir por cero");
    });
});
