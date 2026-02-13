function saveReminder(){

let task = document.getElementById("task").value;
let location = document.getElementById("locationName").value;
let time = document.getElementById("time").value;
let priority = document.getElementById("priority").value;

let reminder = {task, location, time, priority};

let reminders = JSON.parse(localStorage.getItem("reminders")) || [];
reminders.push(reminder);

localStorage.setItem("reminders", JSON.stringify(reminders));

displayReminders();
}

function displayReminders(){
let reminders = JSON.parse(localStorage.getItem("reminders")) || [];
let list = document.getElementById("list");
list.innerHTML="";

reminders.forEach(r=>{
    list.innerHTML += `<li>${r.task} - ${r.location} (${r.priority})</li>`;
});
}

displayReminders();
