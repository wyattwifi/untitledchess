

import {lexer} from "./lexer.js"
import {parse} from "./parseChessLang.js"
import {astToBytecode} from "./astToBytecode.js"
import {interpretChessLang} from "./interpreter.js"
import {desugarAST} from "./desugarAST.js"

// returns the array of the bytecode
export function compileChessCode( sourceCodeString){
	
	let tokens = lexer(sourceCodeString)
	let ast = parse(tokens)
	ast = desugarAST( ast)
	let bytecode = astToBytecode(ast)
	return bytecode
}


export function runChessCode( bytecode){
	interpretChessLang(bytecode)
}







