const moveRandom = document.querySelector("#move-random");

function moveRandomEl(elm) {

    elm.style.position = "absolute";

    const buttonWidth = elm.offsetWidth;
    const buttonHeight = elm.offsetHeight;

    const maxX = window.innerWidth - buttonWidth;
    const maxY = window.innerHeight - buttonHeight;

    const randomX = Math.floor(Math.random() * maxX);
    const randomY = Math.floor(Math.random() * maxY);

    elm.style.left = randomX + "px";
    elm.style.top = randomY + "px";
}

/* move when mouse comes near */

moveRandom.addEventListener("mouseenter", function(e){
    moveRandomEl(e.target);
});

/* also move if someone somehow clicks */

moveRandom.addEventListener("click", function(e){
    moveRandomEl(e.target);
});

document.addEventListener("visibilitychange", function () {
    if (document.hidden) {
        document.title = "Please come back 🥺";
    } else {
        document.title = "Can you forgive me?";
    }
});
