const inputEle=document.getElementById("input");
const addBtn=document.getElementById("addBtn");
const taskContainer=document.querySelector(".taskContainer")
const deleteAllBtn=document.getElementById("deleteAllBtn")
const themeToggle=document.getElementById("themeToggle")

themeToggle.addEventListener("click",function(){
    document.body.classList.toggle("dark-mode")
    if(document.body.classList.contains("dark-mode")){
        themeToggle.innerHTML="☀️"
    }else{
        themeToggle.innerHTML="🌙"
    }
})

inputEle.addEventListener("keydown",function(e){
    if(e.key==="Enter"){
        addBtn.click()
    }
})

addBtn.addEventListener("click",function(){
    const task=inputEle.value
    inputEle.value="";
    if(task===""){
    alert("please enter your todo")
    return;
}

    const taskBox=document.createElement("div")
taskBox.classList.add("task");
taskBox.innerHTML=`<p>${task}</p><svg  class="dltBtn" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M17 6H22V8H20V21C20 21.5523 19.5523 22 19 22H5C4.44772 22 4 21.5523 4 21V8H2V6H7V3C7 2.44772 7.44772 2 8 2H16C16.5523 2 17 2.44772 17 3V6ZM18 8H6V20H18V8ZM9 11H11V17H9V11ZM13 11H15V17H13V11ZM9 4V6H15V4H9Z"></path></svg>`
const deleteBtn=taskBox.querySelector(".dltBtn");
deleteBtn.addEventListener("click",function(){
    taskContainer.removeChild(taskBox)
})
  taskContainer.appendChild(taskBox)
  taskBox.addEventListener("click",function(){
    taskBox.classList.toggle("completed")
  })
  
      
deleteAllBtn.addEventListener("click",function(){
    taskContainer.innerHTML=""
})


})
    