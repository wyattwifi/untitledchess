


import {
	putMethodsAndPropertiesInProperPlace,
	desugarStaticMembers,
	giveClassesIDs,
	handleObjectConstructors,
	addSelfToMethodCalls,
	handleClassMembers
} from "./desugar-classes.js"

import {
	desugarFunctionsIntoVariables,
	pointVariablesToSymbols,
} from "./desugar-misc.js"

import {
	desugarDeclarationAssignments,
	desugarForLoops,
} from "./desugar-general-statements.js"



export function desugarAST( ast){
	
	putMethodsAndPropertiesInProperPlace(ast)
	
	
	desugarStaticMembers(ast)
	giveClassesIDs(ast)
	handleObjectConstructors(ast)
	handleClassMembers(ast)
	ast = addSelfToMethodCalls(ast)
	
	desugarFunctionsIntoVariables(ast) //WARNING this also includes generated functions of methods, but that is good enough for now
	desugarForLoops(ast) // we need to do this before desugaring declarationAssignments because this adds new declarationAssignments
	desugarDeclarationAssignments(ast)
	pointVariablesToSymbols(ast)
	return ast
}







