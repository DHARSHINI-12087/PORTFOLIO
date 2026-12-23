/* 1. SEARCH CAREERS */

function searchCareer() {
    var search = document.getElementById("search").value.toLowerCase();
    var filter = document.getElementById("filter").value;
    var cards = document.getElementsByClassName("card");

    for (var i = 0; i < 6; i++) {
        var name = cards[i].getElementsByTagName("h3")[0].innerText.toLowerCase();
        var category = cards[i].getAttribute("data-category");

        if (name.includes(search) && (filter == "all" || filter == category)) {
            cards[i].style.display = "block";
        } else {
            cards[i].style.display = "none";
        }
    }
}

/* 2. CAREER DETAILS */

var careers = {
    data: ["Data Scientist", "Python", "Statistics", "SQL", "Data Analysis", "Machine Learning"],
    ai: ["AI Engineer", "Python", "Mathematics", "Machine Learning", "Deep Learning", "AI Projects"],
    web: ["Web Developer", "HTML", "CSS", "JavaScript", "React", "Web Projects"],
    design: ["UI/UX Designer", "Design Basics", "Figma", "Wireframing", "Prototyping", "Portfolio"],
    cyber: ["Cybersecurity Analyst", "Networking", "Linux", "Security Basics", "Network Security", "Projects"],
    business: ["Business Analyst", "Excel", "SQL", "Business Basics", "Data Visualization", "Case Studies"]
};

/* 3. LEARNING LINKS */

var links = {
    "Python": "https://www.w3schools.com/python/",
    "Statistics": "https://www.khanacademy.org/math/statistics-probability",
    "SQL": "https://www.w3schools.com/sql/",
    "Data Analysis": "https://www.kaggle.com/learn",
    "Machine Learning": "https://www.kaggle.com/learn/intro-to-machine-learning",
    "Mathematics": "https://www.khanacademy.org/math",
    "Deep Learning": "https://www.tensorflow.org/tutorials",
    "AI Projects": "https://www.kaggle.com/learn",
    "HTML": "https://www.w3schools.com/html/",
    "CSS": "https://www.w3schools.com/css/",
    "JavaScript": "https://www.w3schools.com/js/",
    "React": "https://react.dev/learn",
    "Web Projects": "https://www.freecodecamp.org/learn/",
    "Design Basics": "https://www.interaction-design.org/literature",
    "Figma": "https://help.figma.com/",
    "Wireframing": "https://www.figma.com/resource-library/",
    "Prototyping": "https://help.figma.com/",
    "Portfolio": "https://www.behance.net/",
    "Networking": "https://www.netacad.com/",
    "Linux": "https://linuxjourney.com/",
    "Security Basics": "https://www.netacad.com/",
    "Network Security": "https://www.netacad.com/",
    "Projects": "https://www.freecodecamp.org/learn/",
    "Excel": "https://support.microsoft.com/excel",
    "Business Basics": "https://www.khanacademy.org/economics-finance-domain",
    "Data Visualization": "https://www.kaggle.com/learn/data-visualization",
    "Case Studies": "https://www.kaggle.com/learn"
};

/* 4. PRACTICE QUESTIONS */

var practice = {
    "Python": ["Which keyword defines a function?", "def", "function"],
    "Statistics": ["Mean of 2, 4, 6?", "4", "6"],
    "SQL": ["Which command retrieves data?", "SELECT", "DELETE"],
    "Mathematics": ["What is 5 x 4?", "20", "25"],
    "HTML": ["Which tag creates a paragraph?", "<p>", "<h1>"],
    "CSS": ["Which property changes text colour?", "color", "font-size"],
    "JavaScript": ["Which keyword declares a variable?", "var", "print"],
    "Excel": ["Which symbol starts a formula?", "=", "#"],
    "Networking": ["Which device connects networks?", "Router", "Printer"],
    "Linux": ["Which command lists files?", "ls", "cd"],
    "Figma": ["Figma is used for?", "UI Design", "Database"]
};

/* 5. DISPLAY ROADMAP */

var currentCareer = "data";

function showRoadmap(career) {
    currentCareer = career;

    var skills = careers[career];
    var box = document.getElementById("roadmapSteps");

    document.getElementById("roadmapTitle").innerText = skills[0] + " Roadmap";
    document.getElementById("selectedCareer").innerText = skills[0];

    box.innerHTML = "";

    for (var i = 1; i < skills.length; i++) {
        var skill = skills[i];

        box.innerHTML +=
            '<div class="roadmap-step">' +
            '<h3>' + i + '. ' + skill + '</h3>' +
            '<button onclick="learnSkill(' + i + ')">📚 Learn</button>' +
            '<button onclick="practiceSkill(' + i + ')">✏️ Practice</button>' +
            '<label> Mark Complete ' +
            '<input type="checkbox" id="skill' + i + '" onchange="updateProgress()">' +
            '</label></div>';
    }

    for (var i = 1; i < skills.length; i++) {
        if (localStorage.getItem(career + "_" + i) == "true") {
            document.getElementById("skill" + i).checked = true;
        }
    }

    updateProgress();
    document.getElementById("roadmap").scrollIntoView();
}

/* 6. OPEN LEARNING MATERIAL */

function learnSkill(number) {
    var skill = careers[currentCareer][number];
    window.open(links[skill], "_blank");
}

/* 7. PRACTICE A SKILL */

function practiceSkill(number) {
    var skill = careers[currentCareer][number];

    if (practice[skill]) {
        var question = practice[skill];

        var answer = prompt(
            question[0] + "\n\n" +
            "A. " + question[1] + "\n" +
            "B. " + question[2] + "\n\nEnter A or B:"
        );

        if (answer == null) {
            return;
        }

        if (answer.trim().toUpperCase() == "A") {
            alert("Correct answer!");
        } else {
            alert("Try again after learning.");
        }
    } else {
        alert("Practice task: Write a short summary or create a small project about " + skill + ".");
    }
}

/* 8. PROGRESS TRACKER */

function updateProgress() {
    var count = 0;

    for (var i = 1; i <= 5; i++) {
        var checkbox = document.getElementById("skill" + i);

        if (checkbox.checked) {
            count++;
        }

        localStorage.setItem(currentCareer + "_" + i, checkbox.checked);
    }

    var percentage = count * 20;

    document.getElementById("progressText").innerText = percentage + "%";
    document.getElementById("progressBar").value = percentage;
    document.getElementById("completedSkills").innerText = count;
    document.getElementById("dashboardProgress").innerText = percentage + "%";
}

/* 9. CAREER QUIZ */

var questions = [
    "Which activity interests you?",
    "What would you enjoy working on?",
    "Which skill would you like to learn?"
];

var options = [
    ["Analyzing data", "Building AI", "Creating websites", "Designing apps", "Protecting systems", "Solving business problems"],
    ["Finding patterns", "Developing smart tools", "Building web pages", "Creating designs", "Improving security", "Making business decisions"],
    ["Python and SQL", "Machine Learning", "HTML and CSS", "Figma", "Networking", "Excel"]
];

var answers = ["data", "ai", "web", "design", "cyber", "business"];
var scores = [0, 0, 0, 0, 0, 0];
var questionNumber = 0;

function startQuiz() {
    scores = [0, 0, 0, 0, 0, 0];
    questionNumber = 0;
    showQuestion();
}

function showQuestion() {
    var box = document.getElementById("quizBox");
    box.innerHTML = "";

    if (questionNumber < 3) {
        box.innerHTML = "<h3>" + questions[questionNumber] + "</h3>";

        for (var i = 0; i < 6; i++) {
            box.innerHTML +=
                '<button class="quiz-option" onclick="chooseAnswer(' + i + ')">' +
                options[questionNumber][i] + '</button>';
        }
    } else {
        showResult();
    }
}

function chooseAnswer(number) {
    scores[number]++;
    questionNumber++;
    showQuestion();
}

/* 10. QUIZ RESULT */

function showResult() {
    var highest = 0;

    for (var i = 1; i < 6; i++) {
        if (scores[i] > scores[highest]) {
            highest = i;
        }
    }

    var career = answers[highest];
    var box = document.getElementById("quizBox");

    box.innerHTML =
        "<h2>🎉 Your Suggested Career</h2>" +
        "<h3>" + careers[career][0] + "</h3>" +
        "<p>This suggestion is based on your interests.</p>" +
        '<button onclick="showRoadmap(\'' + career + '\')">View Roadmap</button>' +
        '<button onclick="startQuiz()">Retake Quiz</button>';
}

/* 11. START WEBSITE */

showRoadmap("data");