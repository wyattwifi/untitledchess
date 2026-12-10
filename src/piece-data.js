export const rawPieceData = [
{
	name: "White King",
	purchaseCostFunction: `havePlayerPay( playerID, 3)`,
	costUIString:"$3",
	simpleRule:"ACTION: Move 1 space vertically, horizontally, or diagonally. EFFECT: You have not lost. (By implication, your default state is having lost, this says otherwise. If this piece is no longer on the board, you don't have its effect.)",
	action: `
let choice = getUserChoice( userID, "Pick a move type",["Move orthogonally","Move diagonally"])
if choice:
	doLeaperMove( userID, myPieceID, 1, 0)
if !choice:
	doLeaperMove( userID, myPieceID, 1, 1)
	`,
	effects: [],
},
{
	name: "Black King",
	purchaseCostFunction: `havePlayerPay( playerID, 3)`,
	costUIString:"$3",
	simpleRule:"ACTION: Move 1 space vertically, horizontally, or diagonally. EFFECT: You have not lost.",
	action: `
let choice = getUserChoice( userID, "Pick a move type", ["Move orthogonally","Move diagonally"])
if choice:
	doLeaperMove( userID, myPieceID, 1, 0)
if !choice:
	doLeaperMove( userID, myPieceID, 1, 1)
`,
	effects: [],
},
{
	name: "Wazir",
	purchaseCostFunction: `havePlayerPay( playerID, 3)`,
	costUIString:"$3",
	simpleRule:"ACTION: Move 1 space vertically or horizontally.",
	action: `doLeaperMove( userID, myPieceID, 1, 0)`,
	effects: [],
},
{
	name: "Dababa",
	purchaseCostFunction: `havePlayerPay( playerID, 3)`,
	costUIString:"$3",
	simpleRule:"ACTION: Move 2 spaces vertically or horizontally, jumping over pieces.",
	action: `doLeaperMove( userID, myPieceID, 2, 0)`,
	effects: [],
},
{
	name: "03",
	purchaseCostFunction: `havePlayerPay( playerID, 3)`,
	costUIString:"$3",
	simpleRule:"ACTION: Move 3 spaces vertically or horizontally, jumping over pieces.",
	action: `doLeaperMove( userID, myPieceID, 3, 0)`,
	effects: [],
},
{
	name: "Dusk",
	purchaseCostFunction: `havePlayerPay( playerID, 3)`,
	costUIString:"$3",
	simpleRule:"ACTION: Move 4 spaces vertically or horizontally, jumping over pieces.",
	action: `doLeaperMove( userID, myPieceID, 4, 0)`,
	effects: [],
},
{
	name: "7",
	purchaseCostFunction: `havePlayerPay( playerID, 3)`,
	costUIString:"$3",
	simpleRule:"ACTION: Move 5 spaces vertically or horizontally, jumping over pieces.",
	action: `doLeaperMove( userID, myPieceID, 5, 0)`,
	effects: [],
},
{
	name: "Wheel",
	purchaseCostFunction: `havePlayerPay( playerID, 3)`,
	costUIString:"$3",
	simpleRule:"ACTION: Move 6 spaces vertically or horizontally, jumping over pieces.",
	action: `doLeaperMove( userID, myPieceID, 6, 0)`,
	effects: [],
},
{
	name: "Sliced Bread",
	purchaseCostFunction: `havePlayerPay( playerID, 3)`,
	costUIString:"$3",
	simpleRule:"ACTION: Move 7 spaces vertically or horizontally, jumping over pieces.",
	action: `doLeaperMove( userID, myPieceID, 7, 0)`,
	effects: [],
},
{
	name: "Knight",
	purchaseCostFunction: `havePlayerPay( playerID, 3)`,
	costUIString:"$3",
	simpleRule:"ACTION: Move 2 spaces vertically or horizontally and then 1 space in a direction perpendicular to that.",
	action: `doLeaperMove( userID, myPieceID, 2, 1)`,
	effects: [],
},
{
	name: "Flamingo",
	purchaseCostFunction: `havePlayerPay( playerID, 3)`,
	costUIString:"$3",
	simpleRule:"ACTION: Move 6 spaces vertically or horizontally and then 1 space in a direction perpendicular to that.",
	action: `doLeaperMove( userID, myPieceID, 6, 1)`,
	effects: [],
},
{
	name: "Queen",
	purchaseCostFunction: `havePlayerPay( playerID, 7)`,
	costUIString:"$7",
	simpleRule:"ACTION: Move any number of spaces vertically, horizontally, or diagonally.",
	action: `
let choice = getUserChoice( userID, "Pick a move type", ["Move orthogonally","Move diagonally"])
if choice:
	doRiderMove( userID, myPieceID, 1, 0)
if !choice:
	doRiderMove( userID, myPieceID, 1, 1)
`,
	effects: [],
},
{
	name: "Rook",
	purchaseCostFunction: `havePlayerPay( playerID, 5)`,
	costUIString:"$5",
	simpleRule:"ACTION: Move any number of spaces vertically or horizontally.",
	action: `doRiderMove( userID, myPieceID, 1, 0)`,
	effects: [],
},
{
	name: "Bishop",
	purchaseCostFunction: `havePlayerPay( playerID, 3)`,
	costUIString:"$3",
	simpleRule:"ACTION: Move any number of spaces diagonally.",
	action: `doRiderMove( userID, myPieceID, 1, 1)`,
	effects: [],
},
{
	name: "Disney Shadow",
	purchaseCostFunction: `havePlayerPay( playerID, 17)`,
	costUIString:"$17",
	simpleRule:"ACTION: Move like a Queen or Knight, then capture all oponent pieces adjacent to this.",
	action: `
let choice = getUserChoice( userID, "Pick a move type", ["Move Knightly","Move Queenly"])
if choice:
	doLeaperMove( userID, myPieceID, 2, 1)
if !choice:
	let choice2 = getUserChoice( userID, "Pick a move type", ["Move orthogonally","Move diagonally"])
	if choice2:
		doRiderMove( userID, myPieceID, 1, 0)
	if !choice2:
		doRiderMove( userID, myPieceID, 1, 1)
for loc in getAllAdjacentLocs(getPieceLocation(myPieceID)):
	#print(loc)
	captureAllPiecesAtLoc( loc)
`,
			effects: [],
},
{
	name: "Barbarian",
	purchaseCostFunction: `havePlayerPay( playerID, 3)`,
	costUIString:"$3",
	simpleRule:"ACTION: Move any odd number of squares vertically and then one horizontally.",
	action: `

#First, move any even number of spaces vertically

let choice = getUserChoice( userID, "Pick move up or down", ["Up","Down"])
let verticalDirection = "placeholder"
if choice:
	verticalDirection = 0 #North
if !choice:
	verticalDirection = 2 #south

let done = 0
let i = 0
for unused in range(100):
	if !done:
		done = getUserChoice( userID, "Continue moving?", ["Continue","or not"]) == 1
	if !done: # We need to have a 2nd condition here (even though it is exacly the same as the last condition) because the player could stop moving without moving at all yet, and done would have just been set. We need to do this because 0 is an even number
		movePieceInDirection( myPieceID, verticalDirection)
		i = i + 1


if mod( i, 2):
	throwError("Tried to move off of the board") # I know thats not really what happened but for now the branching sim stuff only responds well to that string being thrown

#Now, move 1 space horizontally


let horizontalDirection = getUserChoiceOfArray( userID, [ 1, 3], ["East","West"], "Pick move left or right")
movePieceInDirection( myPieceID, horizontalDirection)


`,
	effects: [],
},
{
	name: "Brick",
	purchaseCostFunction: `havePlayerPay( playerID, 2)`,
	costUIString:"$2",
	simpleRule:"ACTION: Move (without capturing) one space in any direction. EFFECT: When this pieces is captured, gain $2.",
	action: `
moveWithoutCapturing( state["pieces"][myPieceID], getUserChoiceOfArray( userID, getAllDirections(), getAllDirections(), "Pick a move direction"))
`,
effects: [
	{
		replacedFunction:"capturePiece",
		newFunction:"capturePieceBrickVariant",
	},],
	effectCode:`

def capturePieceBrickVariant( pieceID):
	if pieceID == THIS_PIECE_ID:
		givePlayerMoney( state["pieces"][THIS_PIECE_ID]["position"]["color"], 2)
	assignArray(state["pieces"][pieceID]["position"], "onBoard", 0)
`
},
{
	name: "Hypotenuse",
	purchaseCostFunction: `havePlayerPay( playerID, 6)`,
	costUIString:"$6",
	simpleRule:"ACTION: Gain $3.",
	action: `givePlayerMoney( userID, 3)`,
	effects: [],
},
{
	name: "Jabisky",
	purchaseCostFunction: `havePlayerPay( playerID, 5)`,
	costUIString:"$5",
	simpleRule:"ACTION: Jump over two spaces and then move one diagonally in the direction its heading. Gain $1.",
	action: `
#TODO for now I am simplifying it to just have it move as a leaper. The real version should end up in the same spot, but the last move should be along the diagonal and not visit the space in between
doLeaperMove( userID, myPieceID, 3, 1)
givePlayerMoney( userID, 1)`,
	effects: [],
},
{
	name: "Not Destiny",
	purchaseCostFunction: `havePlayerPay( playerID, 1)`,
	costUIString:"$1",
	simpleRule:"ACTION: Move up to two spaces perpendicularly.",
	action: `
let choice = getUserChoice( userID, "Pick a move type", ["Move 1","Move 2"])
if choice:
	doLeaperMove( userID, myPieceID, 1, 0)
if !choice:
	doLeaperMove( userID, myPieceID, 2, 0)
`,
			effects: [],
},
{
	name: "Phone",
	purchaseCostFunction: `havePlayerPay( playerID, 4)`,
	costUIString:"$4",
	simpleRule:"ACTION: Repeat 2 times: Move and capture like a piece next to this.",
	action: `
for i in range(2):
	let thisPieceLoc = state["pieces"][myPieceID]["position"]
	
	#first, we need to make sure that there is a piece to copy. If not, Phone cannot move
	if length(getAllAdjacentPieces(thisPieceLoc)) == 0:
		throwError("Tried to move off of the board")
	
	let pieceToCopy = getUserChoiceOfArray( userID, getAllAdjacentPieces(thisPieceLoc), getAllAdjacentPieces(thisPieceLoc), "Pick a piece to copy")
	
	pieceToCopy["actionFunction"]( userID, myPieceID)
`,
	effects: [],
},
{
	name: "Aardvark",
	purchaseCostFunction: `havePlayerPay( playerID, 2 + getNumOfPiecesPlayerHas(playerID))`,
	costUIString:"$2 + $1 for each piece you have",
	simpleRule:"ACTION: Move any number of spaces vertically, horizontally, or diagonally.",
	action: `
let choice = getUserChoice( userID, "Pick a move type", ["Move orthogonally","Move diagonally"])
if choice:
	doRiderMove( userID, myPieceID, 1, 0)
if !choice:
	doRiderMove( userID, myPieceID, 1, 1)
`,
	effects: [],
},
{
	name: "Catachresis",
	purchaseCostFunction: `havePlayerPay( playerID, 1)`,
	costUIString:"$1",
	simpleRule:"ACTION: Move 2 spaces perpendicularly or diagonally.",
	action: `
let choice = getUserChoice( userID, "Pick a move type", ["Move orthogonally","Move diagonally"])
if choice:
	doLeaperMove( userID, myPieceID, 2, 0)
if !choice:
	doLeaperMove( userID, myPieceID, 2, 2)
`,
	effects: [],
},
{
	name: "Really Stinky Socks",
	purchaseCostFunction: `havePlayerPay( playerID, 4)`,
	costUIString:"$4",
	simpleRule:"ACTION: Capture all aopponent pieces 2 or less squares away.",
	action: `
let adjacentLocations = getAllAdjacentLocs( state["pieces"][myPieceID]["position"])
let attackedLocations = [ state["pieces"][myPieceID]["position"] ]
for firsthandLoc in adjacentLocations:
	assignArray( attackedLocations, getLength(attackedLocations), firsthandLoc)
	for secondhandLoc in getAllAdjacentLocs( firsthandLoc):
		assignArray( attackedLocations, getLength(attackedLocations), secondhandLoc)

for loc in attackedLocations:
	for piece in getPiecesAtLoc(loc):
		if arePiecesOpposing( state["pieces"][piece], state["pieces"][myPieceID]):
			capturePiece( piece)
`,
	effects: [],
},
]