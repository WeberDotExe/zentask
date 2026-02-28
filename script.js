function openCardFeature(){
var allelem = document.querySelectorAll(".elem");
var fullelem = document.querySelectorAll(".fullelem");
var backbtn = document.querySelectorAll(".back");

// Force hide ALL fullpages on every load — prevents stale display state
fullelem.forEach((panel) => {
    panel.style.display = "none";
});

allelem.forEach((elem) => {
    elem.addEventListener("click", () => {
        fullelem[elem.id].style.display = "block";
    });
});

backbtn.forEach((btn) => {
    btn.addEventListener("click", () => {
        fullelem[btn.id].style.display = "none";
    });
});
}
openCardFeature();

function todoListFeature(){
    let currentTask = []
if(localStorage.getItem("currentTask")){
    currentTask = JSON.parse(localStorage.getItem("currentTask"));
}else{
    console.log("task list is empty");
}


function renderTasks() {
    let alltask = document.querySelector(".alltask");
let sum = '';
currentTask.forEach((elem,idx) => {
    sum += `  <div class="task">
                        
                        <h5> ${elem.title}<span class=${elem.important}>imp</span>
                        
                         <details class="details">
                            <summary class="read-more">Read more</summary>
                            <p>${elem.details}</p>
                        </details></h5>
                        <button class=${idx}>Mark as Completed</button>
                    </div>`
    
})

alltask.innerHTML = sum;
localStorage.setItem("currentTask", JSON.stringify(currentTask));

var markCompletedButtons = document.querySelectorAll(".alltask .task button");

markCompletedButtons.forEach((button) =>{
    button.addEventListener("click", () => {
        currentTask.splice(button.className, 1);
        renderTasks();
    })
} )

}
renderTasks();

let form = document.querySelector(".addtask form");
let taskInput = document.getElementById("task-input");
let taskDetails = document.querySelector(".addtask textarea");
let importantCheckbox = document.getElementById("important");
let details = document.querySelector(".details");

form.addEventListener("submit", function(event) {
    event.preventDefault();
    if (taskInput.value.trim() === '') {
       alert("Please enter a task title.");
        return;
    }
    currentTask.push({
        title: taskInput.value,
        details: taskDetails.value,
        important: importantCheckbox.checked
    })
    renderTasks();
    taskInput.value = '';
    taskDetails.value = '';
    importantCheckbox.checked = false;
});

}
todoListFeature();   

function dailyplannerFeature(){
var dayPlanner = document.querySelector(".day-planner");
var dayPlanData = JSON.parse(localStorage.getItem("dayPlanData")) || {};
var hours = Array.from({length:18},(_,idx)=>`${6+idx}:00 - ${7+idx}:00`);

var wholeDaySum = '';
hours.forEach((elem,idx) => {
    var inputValue = dayPlanData[idx] || '';
  wholeDaySum += `
  <div class="day-planner-time">
    <p>${elem}</p>
    <input id="${idx}" type="text" placeholder="..." value="${inputValue}">
  </div>
`;

})

dayPlanner.innerHTML = wholeDaySum;

var dayPlanInputs = document.querySelectorAll(".day-planner-time input");
dayPlanInputs.forEach((elem) => {
    elem.addEventListener("input", () => {
        dayPlanData[elem.id] = elem.value;
        localStorage.setItem("dayPlanData", JSON.stringify(dayPlanData));        
    }
    )})
}
dailyplannerFeature();

function motivationFeature(){
    
const quotes = [
  {
    text: "Discipline is the bridge between goals and accomplishment, built daily through consistent focused effort.",
    author: "Jim Rohn"
  },
  {
    text: "You do not rise to the level of your goals, you fall to the level of your systems.",
    author: "James Clear"
  },
  {
    text: "Success is the sum of small efforts repeated day in and day out with intention.",
    author: "Robert Collier"
  },
  {
    text: "The future depends on what you do today, not on what you plan tomorrow.",
    author: "Mahatma Gandhi"
  },
  {
    text: "Action is the foundational key to all success, no matter how intelligent the plan may be.",
    author: "Pablo Picasso"
  },
  {
    text: "Focus on being productive instead of busy, because activity without direction produces no real progress.",
    author: "Tim Ferriss"
  },
  {
    text: "The secret of getting ahead is getting started before you feel ready or confident.",
    author: "Mark Twain"
  },
  {
    text: "We are what we repeatedly do; excellence, therefore, is not an act but a habit.",
    author: "Aristotle"
  },
  {
    text: "Success usually comes to those who are too busy working to be looking for it.",
    author: "Henry David Thoreau"
  },
  {
    text: "Do not wait; the time will never be just right to begin meaningful work.",
    author: "Napoleon Hill"
  },
  {
    text: "It does not matter how slowly you go, as long as you do not stop.",
    author: "Confucius"
  },
  {
    text: "Your life does not get better by chance, it gets better by disciplined change.",
    author: "Jim Rohn"
  },
  {
    text: "Start where you are, use what you have, do what you can consistently.",
    author: "Arthur Ashe"
  },
  {
    text: "The way to get started is to quit talking and begin doing the work.",
    author: "Walt Disney"
  },
  {
    text: "Productivity is never an accident; it is always the result of commitment and planning.",
    author: "Paul J. Meyer"
  }
];


function showRandomQuote() {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  const quote = quotes[randomIndex];

  document.querySelector(".motivation-2 h3").textContent = quote.text;
  document.querySelector(".motivation-3 h3").textContent = quote.author;
}

window.addEventListener("load", showRandomQuote);

}
motivationFeature();

function pomodoroFeature() {
  const timer = document.querySelector(".pomo-timer h1");
  const startBtn = document.querySelector(".pomo-timer .start-timer");
  const pauseBtn = document.querySelector(".pomo-timer .pause-timer");
  const resetBtn = document.querySelector(".pomo-timer .reset-timer");
  const sessionText = document.querySelector(".session");

  const WORK_DURATION = 25 * 60;
  const BREAK_DURATION = 5 * 60;

  let totalSeconds = WORK_DURATION;
  let timerInterval = null;
  let isRunning = false;
  let isWorkSession = true;

  function updateTimer() {
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    timer.textContent =
      `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
  }

  function switchSession() {
    isWorkSession = !isWorkSession;
    totalSeconds = isWorkSession ? WORK_DURATION : BREAK_DURATION;

    sessionText.textContent = isWorkSession
      ? "Work Session"
      : "Break Time";

    sessionText.style.backgroundColor = isWorkSession
      ? "var(--accent-success)"
      : "var(--accent-primary)";
  }

  function startTimer() {
    if (isRunning) return;

    isRunning = true;

    timerInterval = setInterval(() => {
      if (totalSeconds > 0) {
        totalSeconds--;
        updateTimer();
      } else {
        clearInterval(timerInterval);
        isRunning = false;
        switchSession();
        updateTimer();
        startTimer();
      }
    }, 1000);
  }

  function pauseTimer() {
    clearInterval(timerInterval);
    isRunning = false;
  }

  function resetTimer() {
    clearInterval(timerInterval);
    isRunning = false;
    isWorkSession = true;
    totalSeconds = WORK_DURATION;
    sessionText.textContent = "Work Session";
    sessionText.style.backgroundColor = "var(--accent-success)";
    updateTimer();
  }

  updateTimer();

  startBtn.addEventListener("click", startTimer);
  pauseBtn.addEventListener("click", pauseTimer);
  resetBtn.addEventListener("click", resetTimer);
}
pomodoroFeature();

function dailyGoalsFeature() {
  const goalInputs = document.querySelectorAll(".goal-item input[type='text']");
  const goalChecks = document.querySelectorAll(".goal-item input[type='checkbox']");
  const intentBox = document.querySelector(".goals-right textarea");

  const today = new Date().toDateString();
  const stored = JSON.parse(localStorage.getItem("dailyGoalsData"));

  let dailyGoalsData = {
    date: today,
    goals: ["", "", ""],
    checked: [false, false, false],
    intent: ""
  };

  if (stored && stored.date === today) {
    dailyGoalsData = stored;
  } else {
    localStorage.setItem("dailyGoalsData", JSON.stringify(dailyGoalsData));
  }

  goalInputs.forEach((input, idx) => {
    input.value = dailyGoalsData.goals[idx];
    input.addEventListener("input", () => {
      dailyGoalsData.goals[idx] = input.value;
      save();
    });
  });

  goalChecks.forEach((check, idx) => {
  const goalItem = check.closest(".goal-item");

  if (dailyGoalsData.checked[idx]) {
    goalItem.classList.add("completed");
  }

  check.checked = dailyGoalsData.checked[idx];

  check.addEventListener("change", () => {
    dailyGoalsData.checked[idx] = check.checked;

    if (check.checked) {
      goalItem.classList.add("completed");
    } else {
      goalItem.classList.remove("completed");
    }

    save();
  });
});

  intentBox.value = dailyGoalsData.intent;
  intentBox.addEventListener("input", () => {
    dailyGoalsData.intent = intentBox.value;
    save();
  });

  function save() {
    localStorage.setItem("dailyGoalsData", JSON.stringify(dailyGoalsData));
  }
}
dailyGoalsFeature();

function themeToggleFeature() {
  const themes = ["calm", "modern-light", "neon-dark"];
let currentThemeIndex = 0;

const themeBtn = document.querySelector(".theme");

const savedTheme = localStorage.getItem("zentask-theme");

if (savedTheme) {
  document.documentElement.setAttribute("data-theme", savedTheme);
  currentThemeIndex = themes.indexOf(savedTheme);
}

themeBtn.addEventListener("click", () => {
  currentThemeIndex = (currentThemeIndex + 1) % themes.length;
  const theme = themes[currentThemeIndex];
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("zentask-theme", theme);
});
}
themeToggleFeature();

function weatherFeature() {
  
var apikey = "77627f0d92a74ae3b0f100132262702"
var city = 'auto:ip'
var data = null
var headerDate = document.querySelector(".header1 h1");
var headerTarikh = document.querySelector(".header1 h2");
var temp = document.querySelector(".header2 h2");
var condition = document.querySelector(".header2 h4");
var heat = document.querySelector(".heat");
var humidity = document.querySelector(".humidity");
var wind = document.querySelector(".wind");
var cities = document.querySelector(".header2 h4");
async function apicall(){
  var response = await fetch(`http://api.weatherapi.com/v1/current.json?key=${apikey}&q=${city}`); 
  data = await response.json();
  console.log(data);
  temp.textContent = `${data.current.temp_c}°C`;
  condition.textContent = data.current.condition.text;
  heat.textContent = `Heat Index: ${data.current.feelslike_c}°C`;
  humidity.textContent = `Humidity: ${data.current.humidity}%`;
  wind.textContent = `Wind: ${data.current.wind_kph} km/h`;
  cities.textContent = data.location.name;
}
apicall();


function timeDate(){
  const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

  var date = new Date();
  const seconds = date.getSeconds();

  headerTarikh.textContent = `${date.getDate()} ${date.toLocaleString('default', { month: 'long' })} ${date.getFullYear()}`;

  headerDate.textContent = `${days[date.getDay()]}, ${date.getHours().toString().padStart(2, '0')}:${date.getMinutes().toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')} ${date.getHours() >= 12 ? 'pm' : 'am'}`;
}

setInterval(timeDate, 1000);
}
weatherFeature();