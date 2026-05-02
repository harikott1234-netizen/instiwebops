const taskInput = document.getElementById("taskInput");
const listContainer = document.getElementById("list-container")
const completedList = document.getElementById("completed-list")
function addTask(){
    if(taskInput.value  === ''){
        alert("You must type something");
    }else{
        let li = document.createElement("li");
        li.textContent = taskInput.value.trim();
        listContainer.appendChild(li);
        let button = document.createElement('button');
        button.textContent = "Done";
        li.appendChild(button);
    }
    taskInput.value = "";
}
listContainer.addEventListener('click', function(e){
    if(e.target.tagName === "BUTTON"){
        let li = e.target.parentElement
        completedList.appendChild(li);
        e.target.remove();      
    }
})
function clearAll(){
    completedList.textContent = '';
}