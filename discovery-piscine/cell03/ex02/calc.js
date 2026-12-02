const form = document.getElementById("calcForm");

// แจ้งเตือนทุก 30 วินาที (30,000 มิลลิวินาที)
setInterval(function () {
    alert("Please, use me...");
}, 30000);

// ฟังก์ชันเช็กว่าเป็นจำนวนเต็มบวกหรือศูนย์ (>= 0) เท่านั้น (ไม่รับทศนิยม ติดลบ ตัวอักษร หรือช่องว่าง)
function isPositiveInteger(value) {
    return /^\d+$/.test(value.trim());
}

form.addEventListener("submit", function (event) {
    event.preventDefault(); // ป้องกันไม่ให้หน้าเว็บรีเฟรชตอนกด Submit

    const leftVal = document.getElementById("leftNum").value;
    const rightVal = document.getElementById("rightNum").value;
    const op = document.getElementById("operator").value;

    // 1. ตรวจสอบความถูกต้องของตัวเลขทั้ง 2 ช่อง
    if (!isPositiveInteger(leftVal) || !isPositiveInteger(rightVal)) {
        alert("Error :(");
        return;
    }

    const num1 = parseInt(leftVal, 10);
    const num2 = parseInt(rightVal, 10);

    // 2. ตรวจสอบการหาร (/) หรือหารเอาเศษ (%) ด้วย 0
    if ((op === "/" || op === "%") && num2 === 0) {
        console.log("It's over 9000!");
        alert("It's over 9000!");
        return;
    }

    // 3. คำนวณผลลัพธ์
    let result;
    switch (op) {
        case "+":
            result = num1 + num2;
            break;
        case "-":
            result = num1 - num2;
            break;
        case "*":
            result = num1 * num2;
            break;
        case "/":
            result = num1 / num2;
            break;
        case "%":
            result = num1 % num2;
            break;
    }

    // แสดงผลทั้งใน Console และ Alert
    console.log(result);
    alert(result);
});
