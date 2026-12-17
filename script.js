
function exploreBody() {
    document.getElementById("explore").scrollIntoView({
        behavior: "smooth"
    });
}

const facts = [
    "Your heart beats around 100,000 times per day.",
    "Your skin is the largest organ of your body.",
    "Your brain contains billions of neurons.",
    "Your lungs contain millions of tiny air sacs.",
    "Your skeleton supports and protects your body."
];

function newFact() {
    const randomIndex = Math.floor(Math.random() * facts.length);

    document.getElementById("fact").textContent =
        facts[randomIndex];
}

function showOrgan(organ) {

    const information = {

        heart: {
            title: "❤️ The Heart",
            description: "The heart is a muscular organ that pumps blood throughout the body. Blood carries oxygen and nutrients to your cells."
        },

        brain: {
            title: "🧠 The Brain",
            description: "The brain is the control center of the nervous system. It helps us think, learn, remember and move."
        },

        lungs: {
            title: "🫁 The Lungs",
            description: "The lungs are important organs of the respiratory system. They help bring oxygen into the body and remove carbon dioxide."
        },

        liver: {
    title: "The Liver",
    description: "The liver is an important organ that helps process nutrients, remove harmful substances from the blood and produce bile to help digest fats."
     },
     kidneys: {
    title: "🫘 The Kidneys",
    description: "The kidneys are two bean-shaped organs that filter waste and extra water from the blood to produce urine."
},stomach: {
    title: "The Stomach",
    description: "The stomach is an organ in the digestive system. It mixes food with digestive juices and helps break food down."
},smallintestine: {
    title: "The Small Intestine",
    description: "The small intestine is part of the digestive system. It absorbs most of the nutrients from the food we eat."
},largeintestine: {
    title: "The Large Intestine",
    description: "The large intestine absorbs water and electrolytes from the remaining food material and helps form stool."
},pancreas: {
    title: "The Pancreas",
    description: "The pancreas produces digestive enzymes and hormones such as insulin, which helps regulate blood sugar."
},spleen: {
    title: "The Spleen",
    description: "The spleen is part of the immune system. It filters blood and helps the body fight infections."
},bladder: {
    title: "The Urinary Bladder",
    description: "The urinary bladder stores urine produced by the kidneys until it leaves the body."
},thyroid: {
    title: "The Thyroid Gland",
    description: "The thyroid gland is located in the neck. It produces hormones that help regulate metabolism, growth and energy use."
},gallbladder: {
    title: "The Gallbladder",
    description: "The gallbladder stores and concentrates bile produced by the liver. Bile helps the body digest fats."
},adrenal: {
    title: "The Adrenal Glands",
    description: "The adrenal glands sit above the kidneys. They produce hormones that help regulate stress responses, blood pressure and metabolism."
}

    };

    document.getElementById("organ-info").innerHTML =
        "<h3>" + information[organ].title + "</h3>" +
        "<p>" + information[organ].description + "</p>";
}
function showDisease(disease) {

    const diseases = {
        asthma: {
            title: "Asthma",
            description: "Asthma is a condition that affects the airways. It can cause coughing, wheezing and difficulty breathing."
        },

        anemia: {
            title: "Anemia",
            description: "Anemia happens when the blood does not have enough healthy red blood cells or hemoglobin to carry oxygen effectively."
        },

        diabetes: {
            title: "Diabetes",
            description: "Diabetes is a condition that affects how the body regulates blood sugar (glucose)."
        }
    };

    document.getElementById("disease-info").innerHTML =
        "<h3>" + diseases[disease].title + "</h3>" +
        "<p>" + diseases[disease].description + "</p>";
}

const quizQuestions = [
    {
        question: "1. Which organ pumps blood around the body?",
        answers: ["The Brain", "The Heart", "The Lungs"],
        correct: 1
    },
    {
        question: "2. Which organ controls most body activities?",
        answers: ["The Brain", "The Stomach", "The Liver"],
        correct: 0
    },
    {
        question: "3. Which organs help us breathe?",
        answers: ["The Kidneys", "The Lungs", "The Heart"],
        correct: 1
    },
    {
        question: "4. Which cells carry oxygen in the blood?",
        answers: ["Red blood cells", "Skin cells", "Nerve cells"],
        correct: 0
    },
    {
        question: "5. Which organ helps digest food?",
        answers: ["The Brain", "The Lungs", "The Stomach"],
        correct: 2
    }
];

let currentQuestion = 0;
let score = 0;

function loadQuestion() {
    const q = quizQuestions[currentQuestion];

    document.getElementById("question").innerHTML = q.question;

    const answersDiv = document.getElementById("answers");
    answersDiv.innerHTML = "";

    q.answers.forEach((answer, index) => {
        const button = document.createElement("button");

        button.innerHTML = answer;
        button.onclick = () => checkQuizAnswer(index);

        answersDiv.appendChild(button);
    });

    document.getElementById("quiz-result").innerHTML = "Choose your answer!";
    document.getElementById("next-question").style.display = "none";
}

function checkQuizAnswer(answer) {
    const correct = quizQuestions[currentQuestion].correct;

    const buttons = document.querySelectorAll("#answers button");
    buttons.forEach(button => button.disabled = true);

    if (answer === correct) {
        score++;
        document.getElementById("quiz-result").innerHTML = "Correct! 🎉";
    } else {
        document.getElementById("quiz-result").innerHTML =
            "Not quite! The correct answer is " +
            quizQuestions[currentQuestion].answers[correct] + ".";
    }

    document.getElementById("quiz-score").innerHTML = "Score: " + score;

    if (currentQuestion < quizQuestions.length - 1) {
        document.getElementById("next-question").style.display = "inline-block";
    } else {
        document.getElementById("quiz-result").innerHTML +=
            "<br>Quiz finished! Your final score is " + score + "/5.";
        document.getElementById("restart-quiz").style.display = "inline-block";
    }
}

function nextQuestion() {
    currentQuestion++;
    loadQuestion();
}

function restartQuiz() {
    currentQuestion = 0;
    score = 0;

    document.getElementById("quiz-score").innerHTML = "Score: 0";
    document.getElementById("restart-quiz").style.display = "none";

    loadQuestion();
}
loadQuestion();

function searchOrgan() {
    const searchValue = document.getElementById("organ-search").value.toLowerCase();
    const cards = document.querySelectorAll("#organ-cards .organ-card");
    let found = false;

    cards.forEach(card => {
        const organName = card.querySelector("h3").textContent.toLowerCase();

        if (organName.includes(searchValue)) {
            card.style.display = "block";
            found = true;
        } else {
            card.style.display = "none";
        }
    });

    document.getElementById("no-results").style.display =
        found ? "none" : "block";
}
function clearOrganSearch() {
    const searchInput = document.getElementById("organ-search");
    const cards = document.querySelectorAll("#organ-cards .organ-card");
    const noResults = document.getElementById("no-results");

    searchInput.value = "";

    cards.forEach(card => {
        card.style.display = "";
    });

    noResults.style.display = "none";
}
