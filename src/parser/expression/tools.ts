import { Token, TokenType } from "../../type.ts";

export class ScopeHelper {
    roundBrackets: number;
    squareBrackets: number;
    curlyBrackets: number;

    constructor () {
        this.roundBrackets = 0
        this.squareBrackets = 0
        this.curlyBrackets  = 0
    }

    isValid() {
        if (this.roundBrackets !== 0) {
            return false
        }

        if (this.squareBrackets !== 0) {
            return false
        }

        if (this.curlyBrackets !== 0) {
            return false
        }

        return true
    }

    consume(token: Token) {
        if (token.type != TokenType.symbol) {
            return 0
        }

        switch (token.text) {
            case "(":
                this.roundBrackets += 1
                break
            case ")":
                this.roundBrackets -= 1
                break
            case "[":
                this.squareBrackets += 1
                break
            case "]":
                this.squareBrackets -= 1
                break
            case "{":
                this.curlyBrackets += 1
                break
            case "}":
                this.curlyBrackets -= 1
                break
        }
    }
}