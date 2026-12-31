const openbtn = document.getElementById("openbtn");

const closedenvelope = document.getElementById("closedenvelope");
const openedenvelope = document.getElementById("openedenvelope");

openbtn.addEventListener("click", function() {

    closedenvelope.style.opacity = "0";

    setTimeout(function() {

        closedenvelope.style.display = "none";

        openedenvelope.style.display = "block";

        requestAnimationFrame(function() {
            openedenvelope.style.opacity = "1";
        });

    }, 600);

});

const tearbtn = document.getElementById("tearbtn");
const tearletter = document.getElementById("tearletter");

tearbtn.addEventListener("click", function() {

    closedenvelope.style.opacity = "0";

    setTimeout(function() {

        closedenvelope.style.display = "none";

        tearletter.style.display = "block";

        requestAnimationFrame(function() {
            tearletter.style.opacity = "1";
        });

    }, 600);

});

const mysong = document.getElementById("mysong");
const playbtn = document.getElementById("playbtn");

playbtn.addEventListener("click", function() {

    if (mysong.paused) {
        mysong.play();
        playbtn.textContent = "⏸ Pause my song";
    } else {
        mysong.pause();
        playbtn.textContent = "▶ Play my song";
    }

});

const tryagainbtn = document.getElementById("tryagainbtn");

tryagainbtn.addEventListener("click", function() {

    tearletter.style.display = "none";
    tearletter.style.opacity = "0";

    closedenvelope.style.display = "block";
    closedenvelope.style.opacity = "1";

});