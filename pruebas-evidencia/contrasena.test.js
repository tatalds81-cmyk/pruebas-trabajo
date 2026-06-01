const {
    validarLongitud,
    validarMayuscula,
    validarNumero,
    validarContrasena
} = require("./contrasena");

describe("Validaciones de contrasena", () => {
    test("debe validar longitud minima", () => {
        expect(validarLongitud("Abc12345")).toBe(true);
        expect(validarLongitud("Abc123")).toBe(false);
    });

    test("debe validar uso de mayusculas", () => {
        expect(validarMayuscula("Password1")).toBe(true);
        expect(validarMayuscula("password1")).toBe(false);
    });

    test("debe validar uso de numeros", () => {
        expect(validarNumero("Password1")).toBe(true);
        expect(validarNumero("Password")).toBe(false);
    });

    test("debe validar una contrasena completa", () => {
        expect(validarContrasena("Password1")).toBe(true);
        expect(validarContrasena("password")).toBe(false);
    });
});
