




import {InternalCompilerError, doForEachStatementArray, doForEachStatement, getScopeFromScopeIdentifier, compilerWarn, doForEachExpression, doForThisScopeArrayAndAllScopeArraysUnderIt, getFunctionThisIsIn, getStatementsInNode, getNodeFromNodeIdentifier} from "../compiler-utils.js"
import {importedFunctionDeclarations} from "../type-stuff.js"

import {getNewUniqueIdentifier} from "../astToBytecode.js"


// a declaration is of the form {name:string, type:type}









// the AST has lots of references to symbols
// each symbol stores the type, and maybe some other stuff
export function pointVariablesToSymbols(ast){
	
	// first we do it for parameters
	

	
	// first, turn the parameters to symbols
	// this is handled earlier now
// 	doForEachStatement(ast, (statement) => {
// 		
// 		if( statement.type == "functionDefinition"){
// 			statement.paramSymbols = []
// 			for( let i = 0; i < statement.params.length; i++){
// 				// statement.paramSymbols[i] = {name:statement.params[i], type:null}
// 			}
// 		}
// 	})
	
	// now, turn the vardecs to symbols
	// this is handled when the declarations are declared
// 	doForEachStatement(ast, (statement) => {
// 		
// 		if( statement.type == "declaration"){
// 			statement.symbol = {name:statement.name, type:null}
// 		}
// 	})
	
	
	// now, go through all the vars and link them to the appropriate symbol
	//TODO doesnt deal with classes
	doForEachExpression(ast, (expression, nodeIdentifier) => {
		
		if( expression.op == "variable"){
			// it is a variable. Find the parameter symbol or 
			expression.birthplace = getDeclarationForName( expression.contents, nodeIdentifier)
			expression.contents = undefined // we are done with that now
		}
	})
	
	// NOTE by itself, this could get a declaration that occurs after a variable is used, but that should have been verified away by this point
	function getDeclarationForName( name, nodeIdentifier){
		
		// first, see if it is a variable holding an imported function:
		for( let fun of importedFunctionDeclarations){
			// console.log(fun.name, name)
			if( fun.name == name){
				return fun
			}
		}
		
		
		
		// now, check to see if it is a parameter for the scope this is in
		let myFundef = getFunctionThisIsIn( nodeIdentifier, ast)
		if( myFundef != null){
			for( let paramDec of myFundef.paramDeclarations){
				if( paramDec.name == name){
					return paramDec
				}
			}
		}
		
		
		// now, see if it is defined as a variable in this scope, or defined as a class in this scope
		
		let nodeIdentifierOfMyParent = structuredClone(nodeIdentifier)
		nodeIdentifierOfMyParent.pop() // to make it actually live up to its name
		let arrayOfStatementsIAmIn = getStatementsInNode( nodeIdentifierOfMyParent, ast)
		
		
		
		for( let statement of arrayOfStatementsIAmIn){
			if( statement.type == "declaration" && statement.name == name){
				return statement// we found it!
			}
			// if( statement.type == "classDefinition" && statement.name == name){
			// 	return statement// we found it!
			// } this (object constructors) should be desugared into a normal variable at this point
		}
		
		// it was not in this scope. Try the scope one lower, if we can
		if( nodeIdentifier.length == 0){
			throw "err cant find symbol"
		}
		
		let newNodeIdentifier = structuredClone(nodeIdentifier)
		newNodeIdentifier.pop()
		return getDeclarationForName( name, newNodeIdentifier)
	}
	
}


// basically this makes the name of each function be a variable pointer to that function. That way when it comes to types we do not need to worry about functions as their own thing, they are just a type of variable
export function desugarFunctionsIntoVariables( ast){
	
	
	doForEachStatement(ast, (statement, nodeIdentifier, fnToReplaceNode) => {
		
		if( statement.type == "functionDefinition"){
			// it is a function definition. We need to do the thing for it
			// replace the node with its variable declaration and then the original node itself
			let declarationStatement = {type:"declarationAssignment", lVal:statement.name, rVal: {op:"createPointerToFunction", functionNode:statement}}
			fnToReplaceNode( nodeIdentifier, [declarationStatement, statement])
			console.log(statement)
			
		}
	})
	
}





/*
// this makes it so that no single statement includes 2 functioncalls. That lets us not have to worry about side effects as much
export function separateFunctionCalls(ast){
	
	// Extract function calls from an expression, putting the
	// resulting declarationAssignments into beforeStatements.
	function extractCalls(expression, beforeStatements){
		
		if(expression == null || typeof expression != "object"){
			return expression
		}
		
		// Recursively process the expressions inside this expression.
		// These are the expression fields used by your current AST.
		switch(expression.op){
			
			case "functionCall":{
				
				// Process the arguments first, matching your current
				// bytecode compiler's argument evaluation order.
				expression.args = expression.args.map(arg =>
				extractCalls(arg, beforeStatements)
				)
				
				expression.theFunction = extractCalls(
					expression.theFunction,
					beforeStatements
				)
				
				// Move this function call into its own statement.
				let tempName = getNewUniqueIdentifier()
				
				beforeStatements.push({
					type: "declarationAssignment",
					lVal: tempName,
					rVal: expression,
				})
				
				// Replace the original expression with a variable.
				return {
					op: "variable",
					contents: tempName,
				}
			}
			
			case "arrayAccess":
				expression.array = extractCalls(expression.array, beforeStatements)
				expression.index = extractCalls(expression.index, beforeStatements)
				break
				
			case "memberAccess":
				expression.object = extractCalls(expression.object, beforeStatements)
				break
				
			case "PLUS":
			case "MINUS":
			case "ASTERISK":
			case "SLASH":
			case "TESTEQUAL":
			case "TESTGREATERTHAN":
			case "TESTLESSTHAN":
			case "TESTGREATERTHANOREQUALTO":
			case "TESTLESSTHANOREQUALTO":
			case "OR":
			case "AND":
				expression.left = extractCalls(expression.left, beforeStatements)
				expression.right = extractCalls(expression.right, beforeStatements)
				break
				
			case "UNARYMINUS":
			case "NOT":
				expression.operand = extractCalls(expression.operand, beforeStatements)
				break
				
			case "arrayDeclaration":
				expression.elements = expression.elements.map(element =>
				extractCalls(element, beforeStatements)
				)
				break
		}
		
		return expression
	}
	
	
	// Process an array of statements.
	function processStatements(statements){
		
		let result = []
		
		for(let statement of statements){
			
			let beforeStatements = []
			
			switch(statement.type){
				
				case "declarationAssignment":
				case "assignment":
					statement.rVal = extractCalls(statement.rVal, beforeStatements)
					
					// Also process calls in the assignment target.
					if(statement.lVal && typeof statement.lVal == "object"){
						statement.lVal = extractCalls(statement.lVal, beforeStatements)
					}
					break
					
				case "returnStatement":
					statement.value = extractCalls(statement.value, beforeStatements)
					break
					
				case "standaloneFuncall":
					// Keep the outermost call as the standalone call.
					// Only extract calls nested inside it.
					if(statement.expression.op == "functionCall"){
						let call = statement.expression
						
						call.args = call.args.map(arg =>
						extractCalls(arg, beforeStatements)
						)
						
						call.theFunction = extractCalls(
							call.theFunction,
							beforeStatements
						)
					} else {
						statement.expression = extractCalls(
							statement.expression,
							beforeStatements
						)
					}
					break
					
				case "if":
					statement.condition = extractCalls(
						statement.condition,
						beforeStatements
					)
					
					statement.contents = processStatements(statement.contents)
					break
					
				case "while":
					// A while condition is evaluated on every iteration.
					// Hoisting its calls outside the loop would change behavior.
					// Handle this separately once your loop transformation
					// supports inserting statements before each condition check.
					break
			}
			
			result.push(...beforeStatements)
			result.push(statement)
		}
		
		return result
	}
	
	
	// Process the top-level statements.
	let result = processStatements(ast)
	
	// Also process statements inside functions and classes.
	// Depending on your AST traversal conventions, you may want
	// to handle these at the point where their statement arrays
	// are encountered instead.
	return result
}
*/




