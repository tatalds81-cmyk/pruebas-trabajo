const { celsiusAFahrenheit, fahrenheitACelsius } = require("./temperatura");

describe("Conversor de temperatura", () => {
    test("debe convertir Celsius a Fahrenheit", () => {
        expect(celsiusAFahrenheit(0)).toBe(32);
        expect(celsiusAFahrenheit(100)).toBe(212);
    });

    test("debe convertir Fahrenheit a Celsius", () => {
        expect(fahrenheitACelsius(32)).toBe(0);
        expect(fahrenheitACelsius(212)).toBe(100);
    });
});
