const noteInput = document.getElementById("noteInput");
const addBtn = document.getElementById("addBtn");
const noteList = document.getElementById("noteList");

addBtn.addEventListener("click", () => {

    const text = noteInput.value.trim();

   
    if (text === "") {
        alert("No se pueden agregar recordatorios vacíos");
        return;
    }

   
    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = text;

    const completeBtn = document.createElement("button");
    completeBtn.textContent = "✅";

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "🗑️";

   
    completeBtn.addEventListener("click", () => {
        span.classList.add("completed");
        noteList.appendChild(li); 
    });

    
    deleteBtn.addEventListener("click", () => {
        li.remove();
    });

    li.appendChild(span);
    li.appendChild(completeBtn);
    li.appendChild(deleteBtn);

    noteList.appendChild(li);

    noteInput.value = "";
});