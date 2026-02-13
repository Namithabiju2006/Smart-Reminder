
// Load alarm sound
let alarmSound = new Audio("c:\Users\acer2\Downloads\Alarm clock sound.mp3");

// Check reminders every 1 minute
setInterval(() => {

    let reminders = JSON.parse(localStorage.getItem("reminders")) || [];
    let now = new Date().toISOString().slice(0,16);

    reminders.forEach(r => {

        if (r.time === now) {

            // Show notification
            showNotification("Reminder", r.task);

            // 🔴 Play alarm ONLY for High priority
            if (r.priority === "High") {
                alarmSound.play();
            }

        }

    });

}, 60000);



reminders.forEach(r => {

    if (r.time === now) {

        showNotification("Reminder", r.task);

    }

});

}, 60000);
