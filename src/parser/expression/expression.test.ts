import { assertEquals } from "jsr:@std/assert";
import lexer from "../../lexer/lexer.ts";
import expression from "./expression.ts"
import { expresion, expressionType } from "./type.ts";
import * as fs from "node:fs"

Deno.test({
    name: "expression presure test",
    fn() {
        function rnd(min, max) {
            return Math.floor(Math.random() * (max - min)) + min;
        }
        function doOperator(operator: expresion) {
            console.log("hey", operator)
            if (operator.type == expressionType.number) {
                return operator.value
            }

            if (operator.type == "operator") {
                const left = doOperator(operator.left)
                const right = doOperator(operator.right)

                switch (operator.operation) {
                    case "+":
                        return left + right
                    case "-":
                        return left - right
                    case "*":
                        return left * right
                    case "/":
                        return left / right
                }
            }
        }

        for (let i = 0; i < 1000; i++) {
            const a = []

            for (let i = 0; i < 20; i++) {
                a.push(["+", "-", "*", "/"][rnd(0, 4)])
                a.push(rnd(1, 11))
            }

            a.shift()

            const answer = eval(a.join(" "))

            const ab = expression(lexer(a.join(" ")))

            assertEquals(doOperator(ab), answer)
        }

    },
});

Deno.test({
    name: "parser expression function call simple",
    fn() {
        const ab = expression(lexer("2 + 30 - b(ace + 1 / 26, hello)"))
        assertEquals(ab, {
            type: "operator",
            operation: "-",
            left: {
                type: "operator",
                operation: "+",
                left: { type: "number", value: 2 },
                right: { type: "number", value: 30 }
            },
            right: {
                type: "functionCall",
                function: "b",
                param: [
                    {
                        type: "operator",
                        operation: "+",
                        left: { type: "variableCall", name: "ace" },
                        right: {
                            type: "operator",
                            operation: "/",
                            left: { type: "number", value: 1 },
                            right: { type: "number", value: 26 }
                        }
                    },
                    { type: "variableCall", name: "hello" }
                ]
            }
        })
    }
});