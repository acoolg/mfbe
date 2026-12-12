import console from "../../interface/console.ts";
import { Token, TokenType, logType } from "../../type.ts";
import { logg, token } from "../../util.ts";
import { expresion, expressionType, psudoTreeRepresenter, representer, treeFunctionCall, treeNumber, treeOperator, treeParentheses } from "./type.ts";
import { ScopeHelper } from "./tools.ts";
import { error } from "../../interface/error.ts";

export default function (TokenList: Token[]) {
    TokenList.push(A())
    return parse(TokenList, 0)
}

function parse(sequence: Token[], bind: number) {
    console.log(sequence)
    const left = parseRepresenter(sequence)
    let leftHandSide = left[0]

    next(left[1])

    while (now().type != TokenType.A) {
        if (now().type == TokenType.A) {
            break
        }
        
        const operation = now()

        if (operation.type == TokenType.A && now().type == TokenType.A) break

        const thisBinding = bindings(operation)

        if (thisBinding < bind) {
            break
        }

        next(1)

        if (now().type == TokenType.A) {
            break
        }

        const rightHandSide = parse(sequence, thisBinding + 0.1)

        leftHandSide = parseOperator(operation, leftHandSide, rightHandSide)
    }

    return leftHandSide

    function next(peice) {
        for (let i = 0; i < peice; i++) {
            sequence.shift()
        }
    }

    function peek() {
        return sequence[1]
    }

    function now() {
        return sequence[0]
    }
}

// function bindParentheses(tokens: Token[]) {
//     for (const token in tokens) {
//         if 
//     }
// }

function bindings(token: Token) {
    const operator = token.text

    switch (operator) {
        case "+":
            return 1
        case "-":
            return 1
        case "*":
            return 2
        case "/":
            return 2
        case "=":
            return 4
    }

    return 0
}

function A(): Token {
    return {
        type: TokenType.A,
        text: "EOF",
        position: {
            line: 0,
            pointer: 0
        }
    }
}

function parseOperator(operation: Token, left: representer, right: representer): treeOperator {
    return {
        type: expressionType.operator,
        operation: operation.text,
        left: left,
        right: right
    }
}

function parseRepresenter(token: Token[]): psudoTreeRepresenter {
    if (token[0].type == TokenType.number) {
        return [parseNumber(token[0]), 1]
    }

    if (token[0].type == TokenType.identifier && token[1].text == "(") {
        return parseFunctionCall(token)
    } else if (token[0].type == TokenType.identifier) {
        return [{
            type: expressionType.variableCall,
            name: token[0].text
        }, 1]
    } else if (token[1].type == TokenType.symbol && token[0].text == "(") {
        return parseParentheses(token)
    }

    error("the parser broke badly, this issue is caused by the compiler itself" + token[0].text + token[0].position.pointer)
}

function parseParentheses(token: Token[]): psudoTreeRepresenter {
    let index = 1
    const tokenList: Token[] = []
    const scope = new ScopeHelper()

    while (true) {
        if (scope.isValid() && token[index].text == ")") {
            break
        }

        tokenList.push(token[index])

        scope.consume(token[index])

        index += 1
    }

    const result: treeParentheses = {
        type: expressionType.Parentheses,
        expression: parse(tokenList, 0)
    }

    return [result, index]
}

function parseFunctionCall(tokens: Token[]): psudoTreeRepresenter {
    let index = 2
    let indexIndex = 0
    const tokenList: Token[][] = [[]]
    const scope = new ScopeHelper()

    while (true) {
        if (scope.isValid() && tokens[index].text == ")") {
            break
        }
        if (scope.isValid() && tokens[index].text == ",") {
            tokenList.push([])
            indexIndex += 1
        } else {
            tokenList[indexIndex].push(tokens[index])
        }
        scope.consume(tokens[index])
        index++
    }

    for (let i = 0; i < tokenList.length; i++) {
        tokenList[i].push(A())
    }

    const result: treeFunctionCall = {
        type: expressionType.functionCall,
        function: tokens[0].text,
        param: tokenList.map(e => parse(e, 0))
    }

    return [result, index]
}

function parseNumber(token: Token): treeNumber {
    if (token.type != TokenType.number) {
        errorWrongType(token)
    }

    return {
        type: expressionType.number,
        value: Number(token.text)
    }
}

function errorWrongType(reality: Token) {
    error(`unexpected type of ${reality.type} at ${reality.position.line}:${reality.position.pointer}, it is usually a issue of me sorry and send me a issue on github with this error and the code you're trying to compile`)
}