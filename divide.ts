/* function divide(a: number, b: number) {
    if (b === 0) {
        throw new Error("Division by zero");
    }

    return a / b;
} */

import { ok, err, Result } from "neverthrow";

function safeDivide(a: number, b: number): Result<number, Error> {
    if (b === 0) {
        return err(new Error("Division by zero"));
    }

    return ok(a / b);
}

const result = safeDivide(2, 0);

if (result.isErr()) {
    console.log("Error:", result.error);
} else {
    console.log("Result:", result.value);
}
