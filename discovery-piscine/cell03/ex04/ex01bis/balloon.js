$(document).ready(function () {
    const colors = ["red", "green", "blue", "black"];
    let colorIndex = 0;
    let size = 200;

    function updateBalloon() {
        $("#balloon").css({
            width: size + "px",
            height: size + "px",
            backgroundColor: colors[colorIndex]
        });
    }

    $("#balloon").click(function () {
        size += 10;
        colorIndex = (colorIndex + 1) % colors.length;
        if (size > 420) {
            size = 200;
        }
        updateBalloon();
    });

    $("#balloon").mouseleave(function () {
        if (size > 200) {
            size -= 5;
            if (size < 200) size = 200;
        }
        colorIndex = (colorIndex - 1 + colors.length) % colors.length;
        updateBalloon();
    });
});
