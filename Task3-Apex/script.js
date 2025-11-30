/* ======================================================
   TASK 2A: QUIZ LOGIC
   ====================================================== */
var questions = [
    { question: "Which is used for styling?", options: ["HTML", "CSS", "Python"], answer: 1 },
    { question: "JavaScript runs in?", options: ["Browser", "Notepad", "MS Paint"], answer: 0 }
];

var index = 0;
var score = 0;

function loadQuiz() {
    if (index >= questions.length) {
        document.getElementById("quiz").innerHTML = "";
        document.getElementById("quiz-result").innerHTML =
            "Quiz Complete! Score: " + score + "/" + questions.length;
        return;
    }

    var q = questions[index];
    var content = `<h3>${q.question}</h3>`;

    for (var i = 0; i < q.options.length; i++) {
        content += `<button onclick="checkAnswer(${i})">${q.options[i]}</button>`;
    }

    document.getElementById("quiz").innerHTML = content;
}

function checkAnswer(selected) {
    if (selected === questions[index].answer) {
        score++;
    }
    index++;
    loadQuiz();
}

loadQuiz();

/* ======================================================
   TASK 2B: IMAGE CAROUSEL
   ====================================================== */
var slideIndex = 0;

function showSlide() {
    document.getElementById("slideBox").style.transform =
        "translateX(" + (-slideIndex * 400) + "px)";
}

function next() {
    slideIndex = (slideIndex + 1) % 3;
    showSlide();
}

function prev() {
    slideIndex = (slideIndex - 1 + 3) % 3;
    showSlide();
}

/* ======================================================
   TASK 3: WEATHER API
   ====================================================== */
function getWeather() {
    var city = document.getElementById("city").value;
    var apiKey = "YOUR_API_KEY"; // Replace with your OpenWeatherMap key

    fetch("https://api.openweathermap.org/data/2.5/weather?q=" 
        + city + "&appid=" + apiKey + "&units=metric")

    .then(res => res.json())
    .then(data => {
        document.getElementById("weather-output").innerHTML =
            "Temperature: " + data.main.temp + "°C<br>" +
            "Condition: " + data.weather[0].description;
    })
    .catch(() => {
        document.getElementById("weather-output").innerHTML =
            "City not found or error fetching data!";
    });
}
