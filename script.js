if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("service-worker.js")
    .then(() => console.log("Service Worker Registered"));
}
function saveData() {
    localStorage.setItem("name", document.getElementById("name").value);
    localStorage.setItem("dob", document.getElementById("dob").value);
    localStorage.setItem("issues", document.getElementById("issues").value);
    localStorage.setItem("goal", document.getElementById("goal").value);
}

function loadPlan() {
    let name = localStorage.getItem("name");
    let dob = localStorage.getItem("dob");
    let issues = localStorage.getItem("issues");
    let goal = localStorage.getItem("goal");

    document.getElementById("username").innerHTML = "Hello, " + name;

    let birthYear = new Date(dob).getFullYear();
    let currentYear = new Date().getFullYear();
    let age = currentYear - birthYear;

    document.getElementById("age").innerHTML = "Age: " + age;
    document.getElementById("health").innerHTML = "Health Issues: " + (issues || "None");
    document.getElementById("goalText").innerHTML = "Goal: " + goal;

    if (goal === "Weight Loss") {
        document.getElementById("diet").innerHTML = "Eat high-protein meals, avoid sugar, drink 3L water daily.";
        document.getElementById("exercise").innerHTML = "30 min walking + 15 min cardio daily.";
        document.getElementById("routine").innerHTML = "Sleep 7-8 hours, avoid junk food, track calories.";
    }

    if (goal === "Muscle Gain") {
        document.getElementById("diet").innerHTML = "High protein diet, eggs, milk, nuts, chicken, paneer.";
        document.getElementById("exercise").innerHTML = "Strength training 5 days a week.";
        document.getElementById("routine").innerHTML = "Sleep 8 hours, eat every 3 hours.";
    }

    if (goal === "Healthy Lifestyle") {
        document.getElementById("diet").innerHTML = "Balanced meals, fruits, vegetables, whole grains.";
        document.getElementById("exercise").innerHTML = "20 min walking + stretching.";
        document.getElementById("routine").innerHTML = "Drink water, sleep well, avoid stress.";
    }
}

if (window.location.pathname.includes("plan.html")) {
    loadPlan();
}

function calculateBMI() {
    let weight = document.getElementById("weight").value;
    let height = document.getElementById("height").value;

    if (weight === "" || height === "") {
        document.getElementById("bmiResult").innerHTML = "Please enter both weight and height.";
        return;
    }

    let h = height / 100; 
    let bmi = (weight / (h * h)).toFixed(1);

    let status = "";

    if (bmi < 18.5) status = "Underweight";
    else if (bmi < 24.9) status = "Normal";
    else if (bmi < 29.9) status = "Overweight";
    else status = "Obese";

    document.getElementById("bmiResult").innerHTML = 
        "Your BMI is " + bmi + " (" + status + ")";
}

function calculateWater() {
    let weight = document.getElementById("waterWeight").value;

    if (weight === "") {
        document.getElementById("waterResult").innerHTML = "Please enter your weight.";
        return;
    }

    // Formula: 1 kg = 35 ml water
    let water = weight * 0.035; 
    let liters = water.toFixed(2);

    document.getElementById("waterResult").innerHTML =
        "You should drink approximately " + liters + " liters of water daily.";
}

function calculateCalories() {
    let age = document.getElementById("calAge").value;
    let gender = document.getElementById("calGender").value;
    let weight = document.getElementById("calWeight").value;
    let height = document.getElementById("calHeight").value;
    let activity = document.getElementById("calActivity").value;

    if (!age || !weight || !height) {
        document.getElementById("calorieResult").innerHTML = "Please fill all fields.";
        return;
    }

    let bmr;

    // Mifflin-St Jeor Formula
    if (gender === "male") {
        bmr = 10 * weight + 6.25 * height - 5 * age + 5;
    } else {
        bmr = 10 * weight + 6.25 * height - 5 * age - 161;
    }

    let tdee = bmr * activity;

    document.getElementById("calorieResult").innerHTML =
        "Your daily calorie need is <b>" + Math.round(tdee) + " calories</b>.";
}

function generateConditionPlan() {
    let condition = document.getElementById("condition").value;

    if (condition === "") {
        document.getElementById("conditionResult").innerHTML = "Please select a condition.";
        return;
    }

    let plan = "";

    if (condition === "diabetes") {
        plan = `
        <b>Diet:</b> Low sugar, high fiber, whole grains, leafy vegetables.<br>
        <b>Exercise:</b> 30 min walk + light strength training.<br>
        <b>Routine:</b> Avoid sweets, eat on time, monitor sugar levels.
        `;
    }

    if (condition === "pcos") {
        plan = `
        <b>Diet:</b> High protein, low carbs, avoid dairy and sugar.<br>
        <b>Exercise:</b> Yoga + strength training 4 days/week.<br>
        <b>Routine:</b> Sleep 8 hours, reduce stress, avoid junk food.
        `;
    }

    if (condition === "weightgain") {
        plan = `
        <b>Diet:</b> High calorie foods, nuts, milk, peanut butter, banana shake.<br>
        <b>Exercise:</b> Strength training 5 days/week.<br>
        <b>Routine:</b> Eat every 3 hours, sleep well.
        `;
    }

    if (condition === "stress") {
        plan = `
        <b>Diet:</b> Herbal tea, fruits, magnesium-rich foods.<br>
        <b>Exercise:</b> Meditation + yoga + light walking.<br>
        <b>Routine:</b> Reduce screen time, deep breathing, proper sleep.
        `;
    }

    if (condition === "skinglow") {
        plan = `
        <b>Diet:</b> Vitamin C foods, fruits, water, green tea.<br>
        <b>Exercise:</b> Face yoga + light cardio.<br>
        <b>Routine:</b> Hydrate well, avoid oily food, sleep 8 hours.
        `;
    }

    if (condition === "heart") {
        plan = `
        <b>Diet:</b> Low salt, low oil, oats, fruits, vegetables.<br>
        <b>Exercise:</b> 20–30 min walk daily.<br>
        <b>Routine:</b> Avoid stress, avoid fried food, regular checkups.
        `;
    }

    if (condition === "immunity") {
        plan = `
        <b>Diet:</b> Citrus fruits, turmeric milk, nuts, vegetables.<br>
        <b>Exercise:</b> 20 min walk + stretching.<br>
        <b>Routine:</b> Drink water, avoid junk, sleep well.
        `;
    }

    document.getElementById("conditionResult").innerHTML = plan;
}

function toggleDarkMode() {
    document.body.classList.toggle("dark");
}

function downloadPDF() {
    let element = document.body; // pura page ko PDF banayega

    // html2pdf library use karenge
    html2pdf()
        .from(element)
        .save("HealthPlan.pdf");
}

document.getElementById("contactForm").addEventListener("submit", function(event){
    event.preventDefault(); // form reload hone se rokta hai

    document.getElementById("formStatus").innerText = "Thank you! Your message has been received.";
    
    // Future me yahan backend/email integration add kar sakte ho
});

document.getElementById("newsletterForm").addEventListener("submit", function(event){
    event.preventDefault(); // page reload se bachaata hai

    document.getElementById("newsletterStatus").innerText = "Thank you! You've been subscribed.";
    
    // Future me yahan backend/email list integration add kar sakti ho
});

document.getElementById("loginForm").addEventListener("submit", function(event){
    event.preventDefault();

    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    if(username === "user" && password === "1234"){
        document.getElementById("loginStatus").innerText = "Login successful! Welcome " + username;
    } else {
        document.getElementById("loginStatus").innerText = "Invalid username or password.";
    }
});

// Dummy user data (future me database se connect hoga)
let userData = {
    bmi: "22.5 (Normal)",
    water: "2.5 Liters",
    calories: "1800 kcal"
};

document.getElementById("bmiRecord").innerText = userData.bmi;
document.getElementById("waterRecord").innerText = userData.water;
document.getElementById("calorieRecord").innerText = userData.calories;
if(username === "user" && password === "1234"){
    document.getElementById("loginStatus").innerText = "Login successful! Redirecting...";
    setTimeout(function(){
        window.location.href = "dashboard.html";
    }, 2000);
}
document.getElementById("bmiRecord").innerText = localStorage.getItem("userBMI") || "--";
document.getElementById("waterRecord").innerText = localStorage.getItem("userWater") || "--";
document.getElementById("calorieRecord").innerText = localStorage.getItem("userCalories") || "--";
if(username === "user" && password === "1234"){
    document.getElementById("loginStatus").innerText = "Login successful! Redirecting...";
    
    // Save current user in localStorage
    localStorage.setItem("currentUser", username);

    setTimeout(function(){
        window.location.href = "dashboard.html";
    }, 2000);
}
function saveBMI() {
    let bmiValue = document.getElementById("bmiResult").innerText;
    let user = localStorage.getItem("currentUser");
    localStorage.setItem(user + "_BMI", bmiValue);
    alert("BMI saved for " + user);
}

function saveWater() {
    let waterValue = document.getElementById("waterResult").innerText;
    let user = localStorage.getItem("currentUser");
    localStorage.setItem(user + "_Water", waterValue);
    alert("Water Intake saved for " + user);
}

function saveCalories() {
    let calorieValue = document.getElementById("calorieResult").innerText;
    let user = localStorage.getItem("currentUser");
    localStorage.setItem(user + "_Calories", calorieValue);
    alert("Calories saved for " + user);
}
let user = localStorage.getItem("currentUser");

document.getElementById("bmiRecord").innerText = localStorage.getItem(user + "_BMI") || "--";
document.getElementById("waterRecord").innerText = localStorage.getItem(user + "_Water") || "--";
document.getElementById("calorieRecord").innerText = localStorage.getItem(user + "_Calories") || "--";
// Save Profile
document.getElementById("profileForm").addEventListener("submit", function(event){
    event.preventDefault();

    let user = localStorage.getItem("currentUser");
    let name = document.getElementById("profileName").value;
    let email = document.getElementById("profileEmail").value;
    let waterGoal = document.getElementById("waterGoal").value;
    let darkMode = document.getElementById("darkMode").checked;

    localStorage.setItem(user + "_Name", name);
    localStorage.setItem(user + "_Email", email);
    localStorage.setItem(user + "_WaterGoal", waterGoal);
    localStorage.setItem(user + "_DarkMode", darkMode);

    document.getElementById("profileStatus").innerText = "Profile saved successfully!";
});

// Load Profile
window.onload = function(){
    let user = localStorage.getItem("currentUser");
    document.getElementById("profileName").value = localStorage.getItem(user + "_Name") || "";
    document.getElementById("profileEmail").value = localStorage.getItem(user + "_Email") || "";
    document.getElementById("waterGoal").value = localStorage.getItem(user + "_WaterGoal") || "";
    document.getElementById("darkMode").checked = (localStorage.getItem(user + "_DarkMode") === "true");
};
function setReminder() {
    document.getElementById("reminderStatus").innerText = "Reminder set! You will get an alert in 10 seconds.";

    setTimeout(function(){
        alert("⏰ Time to drink water! Stay hydrated 💧");
    }, 10000); // 10 seconds ke baad alert
}
function setCustomReminder() {
    let minutes = document.getElementById("reminderTime").value;
    document.getElementById("reminderStatus").innerText = "Reminder set for " + minutes + " minute(s).";

    setTimeout(function(){
        alert("⏰ Health Reminder: Drink water or check your plan!");
    }, minutes * 60000);
}
function exportPDF() {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    let user = localStorage.getItem("currentUser");
    let bmi = localStorage.getItem(user + "_BMI") || "--";
    let water = localStorage.getItem(user + "_Water") || "--";
    let calories = localStorage.getItem(user + "_Calories") || "--";

    doc.text("HealthPlanner Report", 20, 20);
    doc.text("User: " + user, 20, 30);
    doc.text("BMI: " + bmi, 20, 40);
    doc.text("Water Intake: " + water, 20, 50);
    doc.text("Calories: " + calories, 20, 60);

    doc.save("HealthPlanner_Report.pdf");
}
function exportCSV() {
    let user = localStorage.getItem("currentUser");
    let bmi = localStorage.getItem(user + "_BMI") || "--";
    let water = localStorage.getItem(user + "_Water") || "--";
    let calories = localStorage.getItem(user + "_Calories") || "--";

    let csvContent = "data:text/csv;charset=utf-8,"
        + "User,BMI,Water Intake,Calories\n"
        + user + "," + bmi + "," + water + "," + calories;

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "HealthPlanner_Report.csv");
    document.body.appendChild(link);
    link.click();
}