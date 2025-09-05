const form = document.querySelector("form")
const input = document.querySelector("input")
const shoppingList = document.getElementById("shoppingList")
const list = document.getElementById("list");
const guests = document.querySelector("ul")


form.onsubmit = (event) => {   
    event.preventDefault()

    const name = input.value.trim()
    if (name === "") return

    const li = document.createElement("li");
      li.classList.add("newList")

      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.classList.add("checkList")


      const span = document.createElement("span");
      span.textContent = name;

      const deleteBtn = document.createElement("button");

      deleteBtn.classList.add("delete-btn")
    
      
        deleteBtn.addEventListener("click", () => {
        list.removeChild(li);
        showToast(`O item "${name}" foi removido`);
      });

      span.addEventListener("click", () => {
        checkbox.checked = !checkbox.checked;
        span.classList.toggle("checked", checkbox.checked);
      });
      
      li.appendChild(checkbox);
      li.appendChild(span);
      li.appendChild(deleteBtn);
      list.appendChild(li);

      
      input.value = "";
      input.focus();  

    function showToast(message) {
        const toast = document.getElementById("toast");
        toast.textContent = message;
        toast.classList.add("show");

        
        setTimeout(() => {
            toast.classList.remove("show");
        }, 3000);
    }
}






