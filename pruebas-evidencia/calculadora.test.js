const { sumar, restar, multiplicar, dividir } = require("./calculadora");

describe("Calculadora", () => {
    test("debe sumar dos numeros", () => {
        expect(sumar(2, 3)).toBe(5);
    });

    test("debe restar dos numeros", () => {
        expect(restar(10, 4)).toBe(6);
    });

    test("debe multiplicar dos numeros", () => {
        expect(multiplicar(5, 3)).toBe(15);
    });

    test("debe dividir dos numeros", () => {
        expect(dividir(10, 2)).toBe(5);
    });

    test("debe lanzar error al dividir por cero", () => {
        expect(() => dividir(10, 0)).toThrow("No se puede dividir por cero");
    });
});
