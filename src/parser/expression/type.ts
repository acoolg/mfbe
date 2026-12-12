import { Token } from "../../type.ts";

export enum expressionType {
    number = "number",
    functionCall = "functionCall",
    operator = "operator",
    variableCall = "variableCall",
    Parentheses = "Parentheses"
}

export type expresion = treeFunctionCall | treeNumber | treeOperator | treeVariableCall | treeParentheses

export type representer = treeFunctionCall | treeNumber | treeVariableCall | treeParentheses

export interface treeFunctionCall {
    type: expressionType.functionCall,
    function: string,
    param: expresion[]
}

export interface treeNumber {
    type: expressionType.number,
    value: number
}

export interface treeOperator {
    type: expressionType.operator,
    operation: string,
    left: representer,
    right: representer
}

export interface treeVariableCall {
    type: expressionType.variableCall,
    name: string
}

export interface treeParentheses {
    type: expressionType.Parentheses,
    expression: expresion
}

export type psudoTreeRepresenter = [representer, number]