
// 🔊 LOAD ALARM SOUND
// ===============================

// Make sure alarm.mp3 is inside project folder
let alarmSound = new Audio("alarm.mp3");
alarmSound.volume = 1;
alarmSound.loop = false;


// ===============================
// ⏰ CHECK REMINDERS EVERY MINUTE
// ===============================

setInterval(() => {

    let reminders = JSON.parse(localStorage.getItem("reminders")) || [];

    // Current time format same as datetime input
    let now = new Date().toISOString().slice(0,16);

    reminders.forEach(r => {

        // If time matches
        if (r.time === now) {

            // 🔔 Show notification
            showNotification("Reminder", r.text);

            // 🔴 Play alarm only for High priority
            if (r.priority === "High") {
                alarmSound.play();
            }

        }

    });

}, 60000);

