
// =====================================
// ASSIGNMENT SECTION
// =====================================

function addAssignment() {
    const subject = document.getElementById("subject").value.trim();
    const assignmentName = document.getElementById("assignmentName").value.trim();
    const deadline = document.getElementById("deadline").value;

    if (!subject || !assignmentName || !deadline) {
        alert("Please fill in all the details!");
        return;
    }

    const assignments = JSON.parse(localStorage.getItem("assignments") || "[]");

    assignments.push({
        subject: subject,
        name: assignmentName,
        deadline: deadline
    });

    localStorage.setItem("assignments", JSON.stringify(assignments));

    document.getElementById("subject").value = "";
    document.getElementById("assignmentName").value = "";
    document.getElementById("deadline").value = "";

    loadAssignments();
}

function loadAssignments() {
    const assignments = JSON.parse(localStorage.getItem("assignments") || "[]");
    const list = document.getElementById("assignmentList");

    list.innerHTML = "";

    assignments.forEach((assignment, index) => {
        const item = document.createElement("div");
        item.classList.add("assignment-item");

        const content = document.createElement("div");

        const heading = document.createElement("h3");
        heading.textContent = assignment.subject;

        const name = document.createElement("p");
        name.textContent = assignment.name;

        const deadline = document.createElement("p");
        deadline.textContent = "Deadline: " + assignment.deadline;

        content.appendChild(heading);
        content.appendChild(name);
        content.appendChild(deadline);

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";

        deleteButton.onclick = function () {
            deleteAssignment(index);
        };

        item.appendChild(content);
        item.appendChild(deleteButton);

        list.appendChild(item);
    });
}

function deleteAssignment(index) {
    const assignments = JSON.parse(localStorage.getItem("assignments") || "[]");

    assignments.splice(index, 1);

    localStorage.setItem("assignments", JSON.stringify(assignments));

    loadAssignments();
}


// =====================================
// STUDY PLANNER
// =====================================

function addStudyPlan() {
    const subject = document.getElementById("studySubject").value.trim();
    const time = document.getElementById("studyTime").value;
    const day = document.getElementById("studyDay").value;

    if (!subject || !time || !day) {
        alert("Please fill in all the details!");
        return;
    }

    const plans = JSON.parse(localStorage.getItem("studyPlans") || "[]");

    plans.push({
        subject: subject,
        details: `${day} | ${time}`
    });

    localStorage.setItem("studyPlans", JSON.stringify(plans));

    document.getElementById("studySubject").value = "";
    document.getElementById("studyTime").value = "";
    document.getElementById("studyDay").value = "";

    loadStudyPlans();
}

function loadStudyPlans() {
    const plans = JSON.parse(localStorage.getItem("studyPlans") || "[]");
    const list = document.getElementById("studyPlanList");

    list.innerHTML = "";

    plans.forEach((plan, index) => {
        const item = document.createElement("div");
        item.classList.add("study-plan-item");

        const content = document.createElement("div");

        const heading = document.createElement("h3");
        heading.textContent = plan.subject;

        const details = document.createElement("p");
        details.textContent = plan.details;

        content.appendChild(heading);
        content.appendChild(details);

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";

        deleteButton.onclick = function () {
            deleteStudyPlan(index);
        };

        item.appendChild(content);
        item.appendChild(deleteButton);
        list.appendChild(item);
    });
}

function deleteStudyPlan(index) {
    const plans = JSON.parse(localStorage.getItem("studyPlans") || "[]");

    plans.splice(index, 1);

    localStorage.setItem("studyPlans", JSON.stringify(plans));

    loadStudyPlans();
}


// =====================================
// EXAM COUNTDOWN
// =====================================

function addExam() {
    const examName = document.getElementById("examName").value.trim();
    const examDate = document.getElementById("examDate").value;

    if (!examName || !examDate) {
        alert("Please enter exam name and date!");
        return;
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const selectedDate = new Date(examDate + "T00:00:00");

    if (selectedDate < today) {
        alert("Please select a future exam date!");
        return;
    }

    const exams = JSON.parse(localStorage.getItem("exams") || "[]");

    exams.push({
        name: examName,
        date: examDate
    });

    localStorage.setItem("exams", JSON.stringify(exams));

    document.getElementById("examName").value = "";
    document.getElementById("examDate").value = "";

    displayExams();
}

function displayExams() {
    const exams = JSON.parse(localStorage.getItem("exams") || "[]");
    const list = document.getElementById("examList");

    list.innerHTML = "";

    exams.forEach((exam, index) => {
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const selectedDate = new Date(exam.date + "T00:00:00");

        const daysLeft = Math.ceil(
            (selectedDate - today) / (1000 * 60 * 60 * 24)
        );

        const item = document.createElement("div");
        item.classList.add("exam-item");

        const content = document.createElement("div");

        const heading = document.createElement("h3");
        heading.textContent = exam.name;

        const date = document.createElement("p");
        date.textContent = exam.date;

        const status = document.createElement("strong");

        status.textContent = daysLeft < 0
            ? "Exam date passed"
            : daysLeft === 0
            ? "Exam is today!"
            : daysLeft + " days left!";

        content.appendChild(heading);
        content.appendChild(date);
        content.appendChild(status);

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";

        deleteButton.onclick = function () {
            deleteExam(index);
        };

        item.appendChild(content);
        item.appendChild(deleteButton);

        list.appendChild(item);
    });
}

function deleteExam(index) {
    const exams = JSON.parse(localStorage.getItem("exams") || "[]");

    exams.splice(index, 1);

    localStorage.setItem("exams", JSON.stringify(exams));

    displayExams();
}


// =====================================
// MY PROGRESS
// =====================================

function addProgressTask() {
    const taskName = document.getElementById("taskName").value.trim();

    if (!taskName) {
        alert("Please enter a task!");
        return;
    }

    const tasks = JSON.parse(localStorage.getItem("progressTasks") || "[]");

    tasks.push({
        name: taskName,
        completed: false
    });

    localStorage.setItem("progressTasks", JSON.stringify(tasks));

    document.getElementById("taskName").value = "";

    loadProgressTasks();
}

function loadProgressTasks() {
    const tasks = JSON.parse(localStorage.getItem("progressTasks") || "[]");
    const list = document.getElementById("progressTaskList");

    list.innerHTML = "";

    tasks.forEach((task, index) => {
        const item = document.createElement("div");
        item.classList.add("progress-task");

        const label = document.createElement("label");

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed === true;

        checkbox.onchange = function () {
            updateProgress(index, checkbox.checked);
        };

        const span = document.createElement("span");
        span.textContent = task.name;

        label.appendChild(checkbox);
        label.appendChild(span);

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";

        deleteButton.onclick = function () {
            deleteProgressTask(index);
        };

        item.appendChild(label);
        item.appendChild(deleteButton);

        list.appendChild(item);
    });

    calculateProgress();
}

function updateProgress(index, checked) {
    const tasks = JSON.parse(localStorage.getItem("progressTasks") || "[]");

    if (!tasks[index]) return;

    tasks[index].completed = checked;

    localStorage.setItem("progressTasks", JSON.stringify(tasks));

    calculateProgress();
}

function deleteProgressTask(index) {
    const tasks = JSON.parse(localStorage.getItem("progressTasks") || "[]");

    tasks.splice(index, 1);

    localStorage.setItem("progressTasks", JSON.stringify(tasks));

    loadProgressTasks();
}

function calculateProgress() {
    const tasks = JSON.parse(localStorage.getItem("progressTasks") || "[]");

    const totalTasks = tasks.length;

    const completedTasks = tasks.filter(
        task => task.completed === true
    ).length;

    const percentage = totalTasks === 0
        ? 0
        : Math.round((completedTasks / totalTasks) * 100);

    document.getElementById("progressPercent").textContent =
        percentage + "%";

    document.getElementById("progressFill").style.width =
        percentage + "%";

    document.getElementById("progressText").textContent =
        completedTasks + " out of " + totalTasks + " tasks completed";
}


// =====================================
// FOCUS TIMER
// =====================================

let timer;
let timeLeft = 25 * 60;
let currentMode = "focus";
let isRunning = false;

function updateTimerDisplay() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;

    document.getElementById("timerDisplay").textContent =
        String(minutes).padStart(2, "0") + ":" +
        String(seconds).padStart(2, "0");
}

function setTimerMode(mode) {
    pauseTimer();

    currentMode = mode;

    if (mode === "focus") {
        timeLeft = 25 * 60;

        document.getElementById("timerMessage").textContent =
            "Ready to focus?";
    } else {
        timeLeft = 5 * 60;

        document.getElementById("timerMessage").textContent =
            "Time to relax!";
    }

    updateTimerDisplay();
}

function startTimer() {
    if (isRunning) return;

    isRunning = true;

    document.getElementById("timerMessage").textContent =
        "Stay focused!";

    timer = setInterval(() => {
        if (timeLeft > 0) {
            timeLeft--;
            updateTimerDisplay();
        } else {
            pauseTimer();

            document.getElementById("timerMessage").textContent =
                currentMode === "focus"
                ? "Focus session completed! Take a break."
                : "Break completed! Ready to focus?";

            alert("Timer completed!");
        }
    }, 1000);
}

function pauseTimer() {
    clearInterval(timer);
    isRunning = false;
}

function resetTimer() {
    pauseTimer();

    timeLeft = currentMode === "focus"
        ? 25 * 60
        : 5 * 60;

    updateTimerDisplay();

    document.getElementById("timerMessage").textContent =
        "Timer reset. Ready?";
}


// =====================================
// INITIALIZE WEBSITE
// =====================================

updateTimerDisplay();
loadAssignments();
loadStudyPlans();
displayExams();
loadProgressTasks();
