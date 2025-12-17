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