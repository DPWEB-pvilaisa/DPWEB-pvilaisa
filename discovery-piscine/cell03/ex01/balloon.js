const balloon = document.getElementById("balloon");
const colors = ["red", "green", "blue"];
let colorIndex = 0;
let size = 200;

function updateBalloon() {
    balloon.style.width = size + "px";
    balloon.style.height = size + "px";
    balloon.style.backgroundColor = colors[colorIndex];
}

// เมื่อคลิกที่ลูกโป่ง
balloon.addEventListener("click", function () {
    size += 10;
    colorIndex = (colorIndex + 1) % colors.length; // red -> green -> blue -> red

    // หากขนาดมากกว่า 420px ให้ระเบิดกลับเป็นขนาดเริ่มต้น (200px)
    if (size > 420) {
        size = 200;
    }
    updateBalloon();
});

// เมื่อเลื่อนเมาส์ออกจากลูกโป่ง (mouseleave)
balloon.addEventListener("mouseleave", function () {
    if (size > 200) {
        size -= 5;
        if (size < 200) {
            size = 200;
        }
    }
    // เปลี่ยนสีย้อนกลับ: red -> blue -> green -> red
    colorIndex = (colorIndex - 1 + colors.length) % colors.length;
    updateBalloon();
});
