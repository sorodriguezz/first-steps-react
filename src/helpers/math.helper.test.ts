import { describe, expect, test } from "vitest";
import { add, divide, multiply, subtract } from "./math.helper";

describe("add", () => {
  test("should add two positives numbers", () => {
    const firstNumber = 1;
    const secondNumber = 4;
    const resultExpected = 5;

    const result = add(firstNumber, secondNumber);

    expect(result).toBe(resultExpected);
  });

  test("should add two negative numbers", () => {
    const firstNumber = -4;
    const secondNumber = -2;
    const resultExpected = -6;

    const result = add(firstNumber, secondNumber);

    expect(result).toBe(resultExpected);
  });
});

describe("subtract", () => {
  test("should subtract two positive numbers", () => {
    const firstNumber = 3;
    const secondNumber = 2;
    const resultExpected = 1;

    const result = subtract(firstNumber, secondNumber);

    expect(result).toBe(resultExpected);
  });

  test("should subtract two negative numbers", () => {
    const firstNumber = -3;
    const secondNumber = -2;
    const resultExpected = -1;

    const result = subtract(firstNumber, secondNumber);

    expect(result).toBe(resultExpected);
  });
});

describe("multiply", () => {
  test("should multiply by zero", () => {
    const firstNumber = 3;
    const secondNumber = 0;
    const resultExpected = 0;

    const result = multiply(firstNumber, secondNumber);

    expect(result).toBe(resultExpected);
  });

  test("should multiply two positive numbers", () => {
    const firstNumber = 3;
    const secondNumber = 2;
    const resultExpected = 6;

    const result = multiply(firstNumber, secondNumber);

    expect(result).toBe(resultExpected);
  });
});

describe("divide", () => {
  test("should divide two positive numbers", () => {
    const firstNumber = 6;
    const secondNumber = 2;
    const resultExpected = 3;

    const result = divide(firstNumber, secondNumber);

    expect(result).toBe(resultExpected);
  });
});
