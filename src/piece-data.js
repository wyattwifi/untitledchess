export const rawPieceData = [
{
	name: "White King",
	purchaseCostFunction: `have_player_pay( player_id, 3)`,
	costUIString:"$3",
	simpleRule:"ACTION: Move 1 space vertically, horizontally, or diagonally. EFFECT: You have not lost. (By implication, your default state is having lost, this says otherwise. If this piece is no longer on the board, you don't have its effect.)",
	action: `
let choice = get_user_choice( player_id, "Pick a move type",["Move orthogonally","Move diagonally"])
if choice:
	do_leaper_move( player_id, this_piece, 1, 0)
if !choice:
	do_leaper_move( player_id, this_piece, 1, 1)
	`,
	effects: [],
},
{
	name: "Black King",
	purchaseCostFunction: `have_player_pay( player_id, 3)`,
	costUIString:"$3",
	simpleRule:"ACTION: Move 1 space vertically, horizontally, or diagonally. EFFECT: You have not lost.",
	action: `
let choice = get_user_choice( player_id, "Pick a move type", ["Move orthogonally","Move diagonally"])
if choice:
	do_leaper_move( player_id, this_piece, 1, 0)
if !choice:
	do_leaper_move( player_id, this_piece, 1, 1)
`,
	effects: [],
},
{
	name: "Wazir",
	purchaseCostFunction: `have_player_pay( player_id, 3)`,
	costUIString:"$3",
	simpleRule:"ACTION: Move 1 space vertically or horizontally.",
	action: `do_leaper_move( player_id, this_piece, 1, 0)`,
	effects: [],
},
{
	name: "Dababa",
	purchaseCostFunction: `have_player_pay( player_id, 3)`,
	costUIString:"$3",
	simpleRule:"ACTION: Move 2 spaces vertically or horizontally, jumping over pieces.",
	action: `do_leaper_move( player_id, this_piece, 2, 0)`,
	effects: [],
},
{
	name: "03",
	purchaseCostFunction: `have_player_pay( player_id, 3)`,
	costUIString:"$3",
	simpleRule:"ACTION: Move 3 spaces vertically or horizontally, jumping over pieces.",
	action: `do_leaper_move( player_id, this_piece, 3, 0)`,
	effects: [],
},
{
	name: "Dusk",
	purchaseCostFunction: `have_player_pay( player_id, 3)`,
	costUIString:"$3",
	simpleRule:"ACTION: Move 4 spaces vertically or horizontally, jumping over pieces.",
	action: `do_leaper_move( player_id, this_piece, 4, 0)`,
	effects: [],
},
{
	name: "7",
	purchaseCostFunction: `have_player_pay( player_id, 3)`,
	costUIString:"$3",
	simpleRule:"ACTION: Move 5 spaces vertically or horizontally, jumping over pieces.",
	action: `do_leaper_move( player_id, this_piece, 5, 0)`,
	effects: [],
},
{
	name: "Wheel",
	purchaseCostFunction: `have_player_pay( player_id, 3)`,
	costUIString:"$3",
	simpleRule:"ACTION: Move 6 spaces vertically or horizontally, jumping over pieces.",
	action: `do_leaper_move( player_id, this_piece, 6, 0)`,
	effects: [],
},
{
	name: "Sliced Bread",
	purchaseCostFunction: `have_player_pay( player_id, 3)`,
	costUIString:"$3",
	simpleRule:"ACTION: Move 7 spaces vertically or horizontally, jumping over pieces.",
	action: `do_leaper_move( player_id, this_piece, 7, 0)`,
	effects: [],
},
{
	name: "Knight",
	purchaseCostFunction: `have_player_pay( player_id, 3)`,
	costUIString:"$3",
	simpleRule:"ACTION: Move 2 spaces vertically or horizontally and then 1 space in a direction perpendicular to that.",
	action: `do_leaper_move( player_id, this_piece, 2, 1)`,
	effects: [],
},
{
	name: "Flamingo",
	purchaseCostFunction: `have_player_pay( player_id, 3)`,
	costUIString:"$3",
	simpleRule:"ACTION: Move 6 spaces vertically or horizontally and then 1 space in a direction perpendicular to that.",
	action: `do_leaper_move( player_id, this_piece, 6, 1)`,
	effects: [],
},
{
	name: "Queen",
	purchaseCostFunction: `have_player_pay( player_id, 7)`,
	costUIString:"$7",
	simpleRule:"ACTION: Move any number of spaces vertically, horizontally, or diagonally.",
	action: `
let choice = get_user_choice( player_id, "Pick a move type", ["Move orthogonally","Move diagonally"])
if choice:
	do_rider_move( player_id, this_piece, 1, 0)
if !choice:
	do_rider_move( player_id, this_piece, 1, 1)
`,
	effects: [],
},
{
	name: "Rook",
	purchaseCostFunction: `have_player_pay( player_id, 5)`,
	costUIString:"$5",
	simpleRule:"ACTION: Move any number of spaces vertically or horizontally.",
	action: `do_rider_move( player_id, this_piece, 1, 0)`,
	effects: [],
},
{
	name: "Bishop",
	purchaseCostFunction: `have_player_pay( player_id, 3)`,
	costUIString:"$3",
	simpleRule:"ACTION: Move any number of spaces diagonally.",
	action: `do_rider_move( player_id, this_piece, 1, 1)`,
	effects: [],
},
{
	name: "Disney Shadow",
	purchaseCostFunction: `have_player_pay( player_id, 17)`,
	costUIString:"$17",
	simpleRule:"ACTION: Move like a Queen or Knight, then capture all oponent pieces adjacent to this.",
	action: `
let choice = get_user_choice( player_id, "Pick a move type", ["Move Knightly","Move Queenly"])
if choice:
	do_leaper_move( player_id, this_piece, 2, 1)
if !choice:
	let choice2 = get_user_choice( player_id, "Pick a move type", ["Move orthogonally","Move diagonally"])
	if choice2:
		do_rider_move( player_id, this_piece, 1, 0)
	if !choice2:
		do_rider_move( player_id, this_piece, 1, 1)
for loc in get_all_adjacent_locs(get_piece_location(this_piece)):
	capture_all_Pieces_at_loc( loc)
`,
			effects: [],
},
{
	name: "Barbarian",
	purchaseCostFunction: `have_player_pay( player_id, 3)`,
	costUIString:"$3",
	simpleRule:"ACTION: Move any odd number of squares vertically and then one horizontally.",
	action: `

#First, move any even number of spaces vertically

let choice = get_user_choice( player_id, "Pick move up or down", ["Up","Down"])
let vertical_direction = "placeholder"
if choice:
	vertical_direction = 0 #North
if !choice:
	vertical_direction = 2 #south

let done = 0
let i = 0
for unused in range(100):
	if !done:
		done = get_user_choice( player_id, "Continue moving?", ["Continue","or not"]) == 1
	if !done: # We need to have a 2nd condition here (even though it is exacly the same as the last condition) because the player could stop moving without moving at all yet, and done would have just been set. We need to do this because 0 is an even number
		move_piece_in_direction( this_piece, vertical_direction)
		i = i + 1


if mod( i, 2):
	throw_error("Tried to move off of the board") # I know thats not really what happened but for now the branching sim stuff only responds well to that string being thrown

#Now, move 1 space horizontally


let horizontal_direction = get_user_choiceOfArray( player_id, [ 1, 3], ["East","West"], "Pick move left or right")
move_piece_in_direction( this_piece, horizontal_direction)


`,
	effects: [],
},
{
	name: "Brick",
	purchaseCostFunction: `have_player_pay( player_id, 2)`,
	costUIString:"$2",
	simpleRule:"ACTION: Move (without capturing) one space in any direction. EFFECT: When this pieces is captured, gain $2.",
	action: `
move_without_capturing( this_piece, get_user_choiceOfArray( player_id, get_all_directions(), get_all_directions(), "Pick a move direction"))
`,
effects: [
	{
		replacedFunction:"capture_piece",
		newFunction:"capture_piece_brick_variant",
	},],
	effectCode:`

def capture_piece_brick_variant( piece_iD):
	if piece_iD == THIS_PIECE_ID:
		give_player_money( state["pieces"][THIS_PIECE_ID]["position"]["color"], 2)
	assign_array(state["pieces"][piece_iD]["position"], "onBoard", 0)
`
},
{
	name: "Hypotenuse",
	purchaseCostFunction: `have_player_pay( player_id, 6)`,
	costUIString:"$6",
	simpleRule:"ACTION: Gain $3.",
	action: `give_player_money( user_iD, 3)`,
	effects: [],
},
{
	name: "Jabisky",
	purchaseCostFunction: `have_player_pay( player_id, 5)`,
	costUIString:"$5",
	simpleRule:"ACTION: Jump over two spaces and then move one diagonally in the direction its heading. Gain $1.",
	action: `
#TODO for now I am simplifying it to just have it move as a leaper. The real version should end up in the same spot, but the last move should be along the diagonal and not visit the space in between
do_leaper_move( user_iD, this_piece, 3, 1)
give_player_money( player_id, 1)`,
	effects: [],
},
{
	name: "Not Destiny",
	purchaseCostFunction: `have_player_pay( player_id, 1)`,
	costUIString:"$1",
	simpleRule:"ACTION: Move up to two spaces perpendicularly.",
	action: `
let choice = get_user_choice( player_id, "Pick a move type", ["Move 1","Move 2"])
if choice:
	do_leaper_move( player_id, this_piece, 1, 0)
if !choice:
	do_leaper_move( player_id, this_piece, 2, 0)
`,
			effects: [],
},
{
	name: "Phone",
	purchaseCostFunction: `have_player_pay( player_id, 4)`,
	costUIString:"$4",
	simpleRule:"ACTION: Repeat 2 times: Move and capture like a piece next to this.",
	action: `
for i in range(2):
	let this_piece_loc = this_piece["position"]
	
	#first, we need to make sure that there is a piece to copy. If not, Phone cannot move
	if get_length(get_all_adjacent_pieces(this_piece_loc)) == 0:
		throw_error("Tried to move off of the board")
	
	let piece_to_copy = get_user_choice_of_array( user_iD, get_all_adjacent_pieces(this_piece_loc), get_all_adjacent_pieces(this_piece_loc), "Pick a piece to copy")
	
	piece_to_copy["actionFunction"]( player_id, this_piece)
`,
	effects: [],
},
{
	name: "Aardvark",
	purchaseCostFunction: `have_player_pay( player_id, 2 + getNumOfPiecesPlayerHas(player_id))`,
	costUIString:"$2 + $1 for each piece you have",
	simpleRule:"ACTION: Move any number of spaces vertically, horizontally, or diagonally.",
	action: `
let choice = get_user_choice( player_id, "Pick a move type", ["Move orthogonally","Move diagonally"])
if choice:
	do_rider_move( player_id, this_piece, 1, 0)
if !choice:
	do_rider_move( player_id, this_piece, 1, 1)
`,
	effects: [],
},
{
	name: "Catachresis",
	purchaseCostFunction: `have_player_pay( player_id, 1)`,
	costUIString:"$1",
	simpleRule:"ACTION: Move 2 spaces perpendicularly or diagonally.",
	action: `
let choice = get_user_choice( player_id, "Pick a move type", ["Move orthogonally","Move diagonally"])
if choice:
	do_leaper_move( player_id, this_piece, 2, 0)
if !choice:
	do_leaper_move( player_id, this_piece, 2, 2)
`,
	effects: [],
},
{
	name: "Really Stinky Socks",
	purchaseCostFunction: `have_player_pay( player_id, 4)`,
	costUIString:"$4",
	simpleRule:"ACTION: Capture all aopponent pieces 2 or less squares away.",
	action: `
let adjacent_locations = get_all_adjacent_locs( this_piece["position"])
let attacked_locations = [ this_piece["position"] ]
for firsthand_loc in adjacent_locations:
	assign_array( attacked_locations, get_length(attacked_locations), firsthand_loc)
	for secondhand_loc in get_all_adjacent_locs( firsthand_loc):
		assign_array( attacked_locations, get_length(attacked_locations), secondhand_loc)

for loc in attacked_locations:
	for piece in get_pieces_at_loc(loc):
		if are_pieces_opposing( piece, this_piece):
			capture_piece( piece)
`,
	effects: [],
},
]