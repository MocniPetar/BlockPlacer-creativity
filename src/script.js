
// Element variables
let x_position = null;
let y_position = null;
let gameArea = null;
let createCard = null;
let squareContainer = null;
let elementWorldInfo = null;
let cardWorldInfo = null;
let selectedList = [];

// Booleans
let movingSquare = false;
let movingCreateCard = false;
let isInsideGameArea = false;

// Other
let mousePosition = null;
let counter = 0;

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

	if (movingSquare) 
	{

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
		}

		grabbedElement.offset({ top: elementPosition.y - elementWorldInfo.height, left: elementPosition.x - elementWorldInfo.width });

		x_position.text("x: " + event.pageX);
		y_position.text("y: " + event.pageY);
	}
}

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

function createInstanceOfSquare(backgroundColor) 
{
	let square = $("<div class='square' id='" + counter + "'></div>");
	square.css({
		'background': backgroundColor
	});
	counter++;
	movingSquare = true;
	square[0].focus();
	moveSquare(null, square);
	$("body").append(square);

	square.on({
		'mousemove': function (event) {
			moveSquare(event, square);
		},
		'mouseleave': function (event) {
			movingSquare = false;
		},
		'mousedown': function (event) {
			event.stopPropagation();
			movingSquare = true;
		},
		'mouseup': function (event) {
			movingSquare = false;
		}
	});

	selectedList.push(square);
}

function createPickable(backgroundColor)
{
	let pickable = $("<div class='pickable-square'></div>");
	pickable.css('background', backgroundColor);
	pickable.on({
		'mousedown': function (event) {
			isInsideGameArea = false;
			createInstanceOfSquare($(this).css('background-color'));
		}
	});

	squareContainer.append(pickable);
}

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

window.onload = (event) => {
	x_position = $("#x-position");
	y_position = $("#y-position");

	gameArea = $("main");
	squareContainer = $("#square-container");
	createCard = $("#create-card");
	elementWorldInfo = $(".pickable-square")[0].getBoundingClientRect();
	elementWorldInfo.height = elementWorldInfo.height * 0.5;
	elementWorldInfo.width = elementWorldInfo.width * 0.5;

	$(".pickable-square").on({
		'mousedown': function (event) {
			isInsideGameArea = false;
			createInstanceOfSquare($(this).css('background-color'));
		}
	});

	setupOptions();

	// // Generate the options for taking and placing
	// for(let i = 0; i < 10; i++) {
	// 	createPickable();
	// }
}