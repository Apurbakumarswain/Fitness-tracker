// ===== AUTH SYSTEM =====
const authSection = document.getElementById("authSection");
const signUpBtn = document.getElementById("signUpBtn");
const loginBtn = document.getElementById("loginBtn");
const authUsername = document.getElementById("authUsername");
const authPassword = document.getElementById("authPassword");
const authMsg = document.getElementById("authMsg");

const welcomePopup = document.getElementById("welcomePopup");
const welcomeText = document.getElementById("welcomeText");

// Check if user is already logged in
const loggedInUser = localStorage.getItem("loggedInUser");
if (loggedInUser) {
  authSection.style.display = "none";
  showWelcome(loggedInUser);
} else {
  document.querySelector(".container").style.display = "none";
}

// ===== SIGN UP =====
signUpBtn.addEventListener("click", () => {
  const username = authUsername.value.trim();
  const password = authPassword.value.trim();
  if (!username || !password) {
    authMsg.innerText = "Please enter username and password!";
    return;
  }

  if (localStorage.getItem(`user_${username}`)) {
    authMsg.innerText = "Username already exists. Please log in.";
    return;
  }

  localStorage.setItem(`user_${username}`, password);
  authMsg.style.color = "green";
  authMsg.innerText = "Sign-up successful! You can now log in.";
  authUsername.value = "";
  authPassword.value = "";
});

// ===== LOGIN =====
loginBtn.addEventListener("click", () => {
  const username = authUsername.value.trim();
  const password = authPassword.value.trim();
  const storedPass = localStorage.getItem(`user_${username}`);

  if (!username || !password) {
    authMsg.innerText = "Please enter username and password!";
    return;
  }

  if (storedPass && storedPass === password) {
    localStorage.setItem("loggedInUser", username);
    authSection.style.display = "none";
    document.querySelector(".container").style.display = "flex";
    showWelcome(username);
  } else {
    authMsg.innerText = "Invalid credentials!";
  }
});

// ===== WELCOME POPUP =====
function showWelcome(username) {
  welcomeText.innerText = `Hi ${username}! Start your fitness journey today, here is your guide 🏋️`;
  welcomePopup.style.display = "flex";
  setTimeout(() => {
    welcomePopup.style.display = "none";
  }, 3000);
}


// ===== Greeting =====
const greet = document.getElementById("greeting");
const hour = new Date().getHours();
if (hour < 12) greet.innerText = "Good Morning 🌞";
else if (hour < 18) greet.innerText = "Good Afternoon ☀️";
else greet.innerText = "Good Evening 🌙";


// ===== Hamburger Menu =====
const hamburger = document.getElementById("hamburger");
const menuOptions = document.getElementById("menuOptions");

hamburger.addEventListener("click", () => {
  menuOptions.style.display = menuOptions.style.display === "flex" ? "none" : "flex";
});


// ===== Floating Sections =====
const sections = ["notepadSection", "alarmSection", "settingsSection"];

document.getElementById("openNotepad").addEventListener("click", () => openSection("notepadSection"));
document.getElementById("openAlarm").addEventListener("click", () => openSection("alarmSection"));
document.getElementById("openSettings").addEventListener("click", () => openSection("settingsSection"));

function openSection(sectionId) {
  sections.forEach(s => {
    const sec = document.getElementById(s);
    if (s === sectionId) sec.classList.add("show");
    else sec.classList.remove("show");
  });
}

function closeSection(sectionId) {
  document.getElementById(sectionId).classList.remove("show");
}


// ===== Chatbot =====
const sendBtn = document.getElementById("sendBtn");
const userInput = document.getElementById("userInput");
const chatbox = document.getElementById("chatbox");

async function sendMessage() {
  const message = userInput.value.trim();
  if (!message) return;

  // User message
  const userMsg = document.createElement("p");
  userMsg.classList.add("user-msg");
  userMsg.innerHTML = `<b>You:</b> ${message}`;
  chatbox.appendChild(userMsg);
  userInput.value = "";
  chatbox.scrollTop = chatbox.scrollHeight;

  // Bot typing indicator
  const typingMsg = document.createElement("p");
  typingMsg.classList.add("bot-msg");
  typingMsg.innerHTML = `<b>Bot:</b> <span class="typing-dots"><span>.</span><span>.</span><span>.</span></span>`;
  chatbox.appendChild(typingMsg);
  chatbox.scrollTop = chatbox.scrollHeight;

  // Simulate typing delay
  setTimeout(async () => {
    typingMsg.remove();
    try {
      const res = await fetch("/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message })
      });
      const data = await res.json();
      const botMsg = document.createElement("p");
      botMsg.classList.add("bot-msg");
      botMsg.innerHTML = `<b>Bot:</b> ${data.reply}`;
      chatbox.appendChild(botMsg);
    } catch (err) {
      const botMsg = document.createElement("p");
      botMsg.classList.add("bot-msg");
      botMsg.innerHTML = `<b>Bot:</b> Sorry, something went wrong!`;
      chatbox.appendChild(botMsg);
    }
    chatbox.scrollTop = chatbox.scrollHeight;
  }, 1000 + Math.random() * 1000);
}

// Send button click
sendBtn.addEventListener("click", sendMessage);

// Send message on Enter key
userInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    sendMessage();
    e.preventDefault();
  }
});


// ===== Notepad =====
const noteInput = document.getElementById("noteInput");
const saveNoteBtn = document.getElementById("saveNoteBtn");
const savedNotesDiv = document.getElementById("savedNotes");

let notes = JSON.parse(localStorage.getItem("notes")) || [];
displayNotes();

saveNoteBtn.addEventListener("click", () => {
  const text = noteInput.value.trim();
  if (!text) return alert("Please write something!");
  notes.push({ text, time: new Date().toLocaleString() });
  localStorage.setItem("notes", JSON.stringify(notes));
  noteInput.value = "";
  displayNotes();
});

function displayNotes() {
  savedNotesDiv.innerHTML = "";
  notes.forEach((note, index) => {
    const div = document.createElement("div");
    div.classList.add("note-item");
    div.innerHTML = `
      <p>${note.text}</p>
      <small>${note.time}</small>
      <button onclick="deleteNote(${index})"><i class="fa fa-trash"></i></button>
    `;
    savedNotesDiv.appendChild(div);
  });
}

function deleteNote(index) {
  notes.splice(index, 1);
  localStorage.setItem("notes", JSON.stringify(notes));
  displayNotes();
}


// ===== Alarm =====
const timeInput = document.getElementById("timeInput");
const taskSelect = document.getElementById("taskSelect");
const setAlarmBtn = document.getElementById("setAlarmBtn");

let alarms = JSON.parse(localStorage.getItem("alarms")) || [];
displayAlarms();

setAlarmBtn.addEventListener("click", () => {
  const time = timeInput.value;
  const task = taskSelect.value;
  if (!time) return alert("Please select a time!");
  alarms.push({ time, task });
  localStorage.setItem("alarms", JSON.stringify(alarms));
  displayAlarms();
});

function displayAlarms() {
  const alarmList = document.getElementById("alarmList");
  alarmList.innerHTML = "";
  alarms.forEach((alarm, index) => {
    const div = document.createElement("div");
    div.classList.add("alarm-item");
    div.innerHTML = `
      <div>
        <span>${alarm.time}</span>
        <small>${alarm.task}</small>
      </div>
      <button class="delete-btn" onclick="deleteAlarm(${index})">
        <i class="fa fa-trash"></i>
      </button>
    `;
    alarmList.appendChild(div);
  });
}

function deleteAlarm(index) {
  alarms.splice(index, 1);
  localStorage.setItem("alarms", JSON.stringify(alarms));
  displayAlarms();
}

setInterval(() => {
  const now = new Date();
  const hours = now.getHours().toString().padStart(2, "0");
  const minutes = now.getMinutes().toString().padStart(2, "0");
  const currentTime = `${hours}:${minutes}`;

  alarms.forEach(alarm => {
    if (alarm.time === currentTime) {
      showNotification(`⏰ ${alarm.task} Time!`);
      const alarmSound = localStorage.getItem("alarmSound") || "alarm1.mp3";
      new Audio(alarmSound).play();
    }
  });
}, 30000);

function showNotification(message) {
  if (Notification.permission === "granted") new Notification(message);
  else if (Notification.permission !== "denied")
    Notification.requestPermission().then(p => {
      if (p === "granted") new Notification(message);
      else alert(message);
    });
  else alert(message);
}


// ===== SETTINGS =====

// 🌗 THEME SWITCH
const themeSwitch = document.getElementById("themeSwitch");
const savedTheme = localStorage.getItem("theme") || "light";

// Apply saved theme on load
if (savedTheme === "dark") {
  document.body.classList.add("dark-mode");
}
themeSwitch.value = savedTheme;

// Listen for theme change
themeSwitch.addEventListener("change", () => {
  const theme = themeSwitch.value;
  if (theme === "dark") {
    document.body.classList.add("dark-mode");
  } else {
    document.body.classList.remove("dark-mode");
  }
  localStorage.setItem("theme", theme);
});


// 🔔 ALARM SOUND SELECTION
const alarmSoundSelect = document.getElementById("alarmSoundSelect");
const savedSound = localStorage.getItem("alarmSound") || "alarm1.mp3";
alarmSoundSelect.value = savedSound;

alarmSoundSelect.addEventListener("change", () => {
  localStorage.setItem("alarmSound", alarmSoundSelect.value);
});


// ⏰ TIME FORMAT SELECTION
const timeFormatSelect = document.getElementById("timeFormatSelect");
const savedFormat = localStorage.getItem("timeFormat") || "24";
timeFormatSelect.value = savedFormat;

timeFormatSelect.addEventListener("change", () => {
  localStorage.setItem("timeFormat", timeFormatSelect.value);
});


// 🧹 CLEAR ALL DATA
const clearDataBtn = document.getElementById("clearDataBtn");
clearDataBtn.addEventListener("click", () => {
  if (confirm("Are you sure you want to clear all notes, alarms, and settings?")) {
    localStorage.clear();
    notes = [];
    alarms = [];
    displayNotes();
    displayAlarms();
    alert("All data cleared!");
    document.body.classList.remove("dark-mode"); // reset theme
    themeSwitch.value = "light";
  }
});
