const SQUARE_COUNT = 10;
const TIMER_SPEED = 2;
const SPEED = .5;
const MAX_X = 500 - 56;
const MAX_Y = 400 - 56;

function randomColor() {
    let r = Math.floor(Math.random() * 256);
    let g = Math.floor(Math.random() * 256);
    let b = Math.floor(Math.random() * 256);
    return `rgb(${r}, ${g}, ${b})`;
}

const firstSquare = document.querySelector("#square");

firstSquare.style.left = "225px"; //width/2 - boxwidth/2
firstSquare.style.top = "175px";

firstSquare.addEventListener("click", () => {
    alert("OMG YOU CLICKED ME");
});

let box = document.querySelector("#box");
for (let i = 0; i < SQUARE_COUNT; i++) {
    let square = document.createElement("img");
    square.src = "laughing_man.jpg";
    square.alt = "Catch the laughing man";
    square.className = "square";
    square.style.left = "225px";
    square.style.top = "175px";
    box.appendChild(square);
}

Array.from(box.children).forEach(
    (element) => {
        let dx = SPEED *(Math.random()*2-1);
        let dy = SPEED *(Math.random()*2-1);
        let x = parseInt(element.style.left);
        let y = parseInt(element.style.top);
        setInterval(() => {
            x = x + dx;
            y = y + dy;

            if (x <= 0 || x >= MAX_X) {
                dx = -dx;
                element.style.borderColor = randomColor();
            }
            if (y <= 0 || y >= MAX_Y) {
                dy = -dy;
                element.style.borderColor = randomColor();
            }

            element.style.left = x + "px";
            element.style.top = y + "px";
        }, TIMER_SPEED);


    }
)

box.addEventListener("mouseover", (e) => {
    if (e.target.id === "square") {
        e.target.style.backgroundColor = randomColor();
    } else if (e.target.tagName === "IMG") {
        e.target.src = "orochimaru_50x50.jpg";
    }
});

box.addEventListener("mouseout", (e) => {
    if (e.target.tagName === "IMG") {
        e.target.src = "laughing_man.jpg";
    }
});
