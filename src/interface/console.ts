import console from "node:console";

class Console {
    constructor () {}

    log (...data: any[]) {
        console.log(...data)
    }
}

export default new Console()