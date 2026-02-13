// Ask permission when page loads
if ("Notification" in window) {
    if (Notification.permission !== "granted") {
        Notification.requestPermission();
    }
}
function saveReminder(){

    let text = document.getElementById("task").value;
    let location = document.getElementById("locationName").value;
    let time = document.getElementById("time").value;
    let priority = document.getElementById("priority").value;

    if(text === "") {
        alert("Enter reminder text!");
        return;
    }

    let reminders = JSON.parse(localStorage.getItem("reminders")) || [];

    let reminder = {
        id: Date.now(),
        text,
        location,
        time,
        priority
    };

    reminders.push(reminder);

    localStorage.setItem("reminders", JSON.stringify(reminders));

    displayReminders();

    document.getElementById("task").value="";
}
function displayReminders(){

    let container = document.getElementById("savedReminders");
    container.innerHTML = "";

    let reminders = JSON.parse(localStorage.getItem("reminders")) || [];

    reminders.forEach(r => {

        let card = document.createElement("div");
        card.className = "reminderCard";

        // Priority color
        let color = "#2563EB";
        if(r.priority==="High") color="#EF4444";
        if(r.priority==="Medium") color="#F59E0B";
        if(r.priority==="Low") color="#10B981";

        card.style.borderLeftColor = color;

        card.innerHTML = `
            <div class="reminderTitle">${r.text}</div>
            <div class="reminderLocation">📍 ${r.location || "No location"}</div>
            <div class="reminderTime">⏰ ${r.time || "No time set"}</div>
            <button class="deleteBtn" onclick="deleteReminder(${r.id})">Delete</button>
        `;

        container.appendChild(card);
    });
}
function deleteReminder(id){

    let reminders = JSON.parse(localStorage.getItem("reminders")) || [];

    reminders = reminders.filter(r => r.id !== id);

    localStorage.setItem("reminders", JSON.stringify(reminders));

    displayReminders();
}
window.onload = displayReminders;

