const ftList = document.getElementById("ft_list");
const newBtn = document.getElementById("newBtn");

// 1. บันทึกรายการทั้งหมดใน #ft_list ลงใน Cookie
function saveTodos() {
    const todos = [];
    const items = ftList.children;
    for (let i = 0; i < items.length; i++) {
        todos.push(items[i].textContent);
    }
    // แปลงเป็น JSON และเข้ารหัสด้วย encodeURIComponent เพื่อป้องกันปัญหากับอักขระพิเศษหรือเครื่องหมาย ;
    const jsonStr = encodeURIComponent(JSON.stringify(todos));
    document.cookie = `ft_todos=${jsonStr}; path=/; max-age=31536000`;
}

// 2. สร้าง <div> สำหรับ To-Do 1 รายการ และใส่ Event ลบเมื่อคลิก
function addTodoElement(text, addToTop = true) {
    const div = document.createElement("div");
    div.textContent = text;

    div.addEventListener("click", function () {
        if (confirm("Do you want to remove this TO DO?")) {
            div.remove(); // ลบออกจาก DOM ถาวร (ไม่ใช่แค่ซ่อน)
            saveTodos();  // อัปเดต Cookie ใหม่
        }
    });

    if (addToTop) {
        ftList.prepend(div); // เพิ่มรายการใหม่ไว้บนสุดของรายการ
    } else {
        ftList.append(div);  // ใช้ตอนโหลดจาก Cookie เพื่อคงลำดับเดิม
    }
}

// 3. โหลดรายการจาก Cookie เมื่อเปิดหน้าเว็บ
function loadTodos() {
    const cookies = document.cookie.split("; ");
    for (let i = 0; i < cookies.length; i++) {
        const parts = cookies[i].split("=");
        if (parts[0] === "ft_todos" && parts[1]) {
            try {
                const todos = JSON.parse(decodeURIComponent(parts[1]));
                for (let j = 0; j < todos.length; j++) {
                    addTodoElement(todos[j], false);
                }
            } catch (e) {
                console.error("Failed to parse cookie:", e);
            }
            break;
        }
    }
}

// 4. เมื่อกดปุ่ม New
newBtn.addEventListener("click", function () {
    const task = prompt("Enter a new TO DO:");
    if (task !== null && task.trim() !== "") {
        addTodoElement(task.trim(), true);
        saveTodos();
    }
});

// เริ่มโหลดข้อมูลเก่าจาก Cookie ทันทีที่เปิดหน้าเว็บ
loadTodos();
