// --------------------- new variables --------------------- // start
// Game Loop variables

let lastTime = 0;
let animationId = 0;
const mouse = { x: 0, y: 0 };
let pickedSquare = false;
let placedSquare = false;
let isInsideGameArea = false;
let movingSquare = false;
// --------------------- ------------- --------------------- // end

// --------------------- old variables --------------------- // start
// Element variables

let x_position = null;
let y_position = null;
let gameArea = null;
let createCard = null;
let squareContainer = null;
let elementWorldInfo = null;
let cardWorldInfo = null;
let selectedList = [];
let pickedSquareElement = null;
let colorOfPickedSquare = null;

// Booleans

let movingCreateCard = false;

// Other

let mousePosition = null;
let counter = 0;
// --------------------- ------------- --------------------- // end

// --------------------- moveSquare() with the current code is not usefull, change it for the new logic --------------------- //
function moveSquare(event, grabbedElement) 
{
	event = event || window.event;
	let w = grabbedElement.width();
  	let h = grabbedElement.height();
	let squareDesc = null;

	elementPosition = {
		x: event.pageX,
		y: event.pageY
	}
	// Needs to be changed
	if (!isInsideGameArea && elementPosition.x < gameArea.width()) 
	{
		isInsideGameArea = true;
		gameArea.append(grabbedElement);
	}
	
	if (isInsideGameArea)
	{
		if (elementPosition.x > gameArea.width() - 25)
			elementPosition.x = gameArea.width() - 25;

		if (elementPosition.x < w - 15)
			elementPosition.x = w - 15;

		if (elementPosition.y > gameArea.height() - 20)
			elementPosition.y = gameArea.height() - 20;

		if (elementPosition.y < h - 10)
			elementPosition.y = h - 10;

		if (selectedList.length > 1) {
			selectedList.forEach(square => {
				if (square != grabbedElement) {
					squareDesc = square[0].getBoundingClientRect();
					if (((elementPosition.x + w - 10) > squareDesc.x && (elementPosition.x - w*0.5) < (squareDesc.x + squareDesc.width))
						 && ((elementPosition.y + h - 10) > squareDesc.y && (elementPosition.y - h*0.5) < (squareDesc.y + squareDesc.height))) {
						
						if ((elementPosition.x + w - 10) > squareDesc.x)
							console.log("On the left side")
						if ((elementPosition.x - w*0.5) < (squareDesc.x + squareDesc.width))
							console.log("On the right side")
						if ((elementPosition.y + h - 10) > squareDesc.y)
							console.log("On the top side")
						if ((elementPosition.y - h*0.5) < (squareDesc.y + squareDesc.height))
							console.log("On the bottom side")
						// if ((elementPosition.x + w - 10) > squareDesc.x)
						// 	elementPosition.x = squareDesc.x - 5;
						// if ((elementPosition.x - w*0.5) < (squareDesc.x + squareDesc.width))
						// 	elementPosition.x = squareDesc.x + squareDesc.width + 5;
						// if ((elementPosition.y + h - 10) > squareDesc.y)
						// 	elementPosition.y = squareDesc.y - 5;
						// if ((elementPosition.y - h*0.5) < (squareDesc.y + squareDesc.height))
						// 	elementPosition.y = squareDesc.y + squareDesc.height + 5;
					}
				}
			});
		}

		grabbedElement.offset({ top: elementPosition.y - elementWorldInfo.height, left: elementPosition.x - elementWorldInfo.width });

		x_position.text("x: " + event.pageX);
		y_position.text("y: " + event.pageY);
	}
}

// --------------------- moveCreateCard() with the current code is not usefull, change it for the new logic --------------------- //
function moveCreateCard(event, grabbedElement) 
{
	event = event || window.event;
	elementPosition = {
		x: event.pageX,
		y: event.pageY + 110
	}

	if (movingCreateCard) 
	{
		if (elementPosition.x > $('body').width() - 225)
			elementPosition.x = $('body').width() - 225;

		if (elementPosition.y > $('body').height() - 70)
			elementPosition.y = $('body').height() - 70;

		if (elementPosition.x < grabbedElement.width() - 248)
			elementPosition.x = grabbedElement.width() - 248;

		if (elementPosition.y < grabbedElement.height() - 120)
			elementPosition.y = grabbedElement.height() - 120;

		grabbedElement.offset({ top: elementPosition.y - cardWorldInfo.height, left: elementPosition.x-cardWorldInfo.width });
	}
}

// --------------------- createPickable() with the current code is not usefull, change it for the new logic --------------------- //
function createPickable(backgroundColor)
{
	let pickable = $("<div class='pickable-square'></div>");
	pickable.css('background', backgroundColor);
	pickable.on({
		'mousedown': function (event) {
			// isInsideGameArea = false;
			// createInstanceOfSquare($(this).css('background-color'));
			colorOfPickedSquare = $(this).css('background-color');
			movePickedSquare(event);
			console.log("Picked up")
			// showPickedSquare(event);
		}
	});

	squareContainer.append(pickable);
}

// --------------------- setupOptions() with the current code is not usefull, change it for the new logic --------------------- //
function setupOptions() 
{
	$("#reset").on({
		"click": function () {
			gameArea.empty();
			x_position.text("x: n/a");
			y_position.text("y: n/a");
		}
	});

	$("#add").on({
		"click": function () {
			createCard.css('display', 'block');
		}
	});

	cardWorldInfo = $(".card-header")[0].getBoundingClientRect();
	cardWorldInfo.height = cardWorldInfo.height * 0.5;
	cardWorldInfo.width = cardWorldInfo.width * 0.5;

	$(".card-header").on({
		'mousemove': function (event) {
			moveCreateCard(event, createCard);
		},
		'mouseleave': function (event) {
			movingCreateCard = false;
		},
		'mousedown': function (event) {
			movingCreateCard = true;
		},
		'mouseup': function (event) {
			movingCreateCard = false;
		}
	});

	$("#close-card").on('click', function (event) {
		event.stopPropagation();
		createCard.css('display', 'none');
	});

	$("#add-square").on('click', function (argument) {
		createPickable($('#colorpicker').val());
	});

}

// All of this above can be used but needs to be re-written. Change everything for the new logic bellow

// ------------------------------------------------------------------------------------------------------ //

// Below is the new game logic for my web game, regarding this code everything new will be made using it

function placeSquare() 
{
	let square = $("<div class='square' id='" + counter + "'></div>");
	square.css({
		'background': colorOfPickedSquare
	});
	square.offset({ top: mouse.y - elementWorldInfo.height - 30, left: mouse.x - elementWorldInfo.width - 30});
	counter++;
	gameArea.append(square);

	square.on({
		'mousedown': function (event) {
			movingSquare = true;
			selectedSquare = $(this);
		},
		'mouseup': function (event) {
			movingSquare = false;
			selectedSquare = null;
		}
	});

	// selectedList.push(square);
}

function showPickedSquare() {
	pickedSquareElement.css({
		'display': 'block',
		'outline': '4px solid ' + colorOfPickedSquare
	});
}

function hidePickedSquare() {
	pickedSquareElement.css({
		'display': 'none'
	});
	pickedSquare = false;
}

function movePickedSquare() 
{
	// -30 should be reapled with squareOffsetX and squareOffsetY which are equal to:
	//	squareOffsetX = square.Width/2
	//	squareOffsetY = square.Height/2

	pickedSquareElement.offset({ top: mouse.y - elementWorldInfo.height - 30, left: mouse.x - elementWorldInfo.width - 30 });
}

function moveSquare() 
{
	selectedSquare.offset({ top: mouse.y - elementWorldInfo.height - 30, left: mouse.x - elementWorldInfo.width - 30 });
}

function gameLoop(timestamp) 
{
	const deltaTime = timestamp - lastTime;
	lastTime = timestamp;

	update(deltaTime);
	render();

	animationId = requestAnimationFrame(gameLoop);
}

function stopLoop() 
{
	console.log("Loop stoped");
	cancelAnimationFrame(animationId);
}

function update(deltaTime) 
{
	// Update game logic

	if (pickedSquare) 
	{
		movePickedSquare();
	}

	if (movingSquare) 
	{
		moveSquare();
	}

	if (isInsideGameArea) 
	{
		hidePickedSquare();
		placeSquare();
		isInsideGameArea = false;
	}

}

function render() 
{
	// draw things here
}

window.onload = (event) => {
	x_position = $("#x-position");
	y_position = $("#y-position");

	gameArea = $(".game-area");
	squareContainer = $("#square-container");
	createCard = $("#create-card");
	pickedSquareElement = $("#placeholder");
	elementWorldInfo = pickedSquareElement[0].getBoundingClientRect();
	elementWorldInfo.height = elementWorldInfo.height * 0.5;
	elementWorldInfo.width = elementWorldInfo.width * 0.5;

	$(document).on("mousemove", function(e) {
		mouse.x = e.clientX;
		mouse.y = e.clientY;
	});

	gameArea.on({
		'mousedown': function() {
			isInsideGameArea = pickedSquare ? true : false;
		}
	});

	$(".pickable-square").on({
		'mousedown': function (event) {
			colorOfPickedSquare = $(this).css('background-color');
			showPickedSquare();
			pickedSquare = true;
		}
	});

	// Stoping the game loop
	$(document).on("keypress", function(e) {
		stopLoop();
	});

	requestAnimationFrame(gameLoop);

	// pickedSquareElement.on({
	// 	'mouseover': function (event) {
	// 		movePickedSquare(event);
	// 		console.log("Hello");
	// 	}
	// });

	// setupOptions();
}