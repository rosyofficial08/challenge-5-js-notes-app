const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const startBtn = document.getElementById("startBtn");
const stopBtn = document.getElementById("stopBtn");
const taskList = document.getElementById("taskList");

let recognition;

const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

if (SpeechRecognition) {
  recognition = new SpeechRecognition();  
  recognition.lang = "en-US";
  recognition.continuous = true;

  recognition.onresult = (event) => {
    const speechText = event.results[event.results.length - 1][0].transcript;
    input.value = speechText;
  };

  recognition.onerror = (event) => {
    console.error(event.error);
  };
}

// Add Task
function addTask() {
  const text = input.value.trim();
  if (text === "") return;

  const li = document.createElement("li");

  const span = document.createElement("span");
  span.textContent = text;

  const del = document.createElement("span");
  del.textContent = "❌";
  del.classList.add("delete");

  del.addEventListener("click", () => li.remove());

  li.appendChild(span);
  li.appendChild(del);
  taskList.appendChild(li);

  input.value = "";
}

// Events
addBtn.addEventListener("click", addTask);

startBtn.addEventListener("click", () => {
  if (recognition) {
    recognition.start();
    
  }
  else alert("Speech recognition not supported");
});

stopBtn.addEventListener("click", () => {
  if (recognition) recognition.stop();
});