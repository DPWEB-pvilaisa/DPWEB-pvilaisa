$(document).ready(function () {
    function saveTodos() {
        const todos = [];
        $("#ft_list div").each(function () {
            todos.push($(this).text());
        });
        const jsonStr = encodeURIComponent(JSON.stringify(todos));
        document.cookie = `ft_todos=${jsonStr}; path=/; max-age=31536000`;
    }

    function addTodoElement(text, addToTop = true) {
        const $div = $("<div></div>").text(text);

        $div.click(function () {
            if (confirm("Do you want to remove this TO DO?")) {
                $(this).remove();
                saveTodos();
            }
        });

        if (addToTop) {
            $("#ft_list").prepend($div);
        } else {
            $("#ft_list").append($div);
        }
    }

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

    $("#newBtn").click(function () {
        const task = prompt("Enter a new TO DO:");
        if (task !== null && task.trim() !== "") {
            addTodoElement(task.trim(), true);
            saveTodos();
        }
    });

    loadTodos();
});
