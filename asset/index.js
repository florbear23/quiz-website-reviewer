const questions = [
    { question: "What is the opposite of 'Discreet'?", options: ["Careful", "Cautious", "Loud", "Secretive"], answer: "Loud" },
    { question: "Which number doesn't belong in the series: 2, 4, 8, 16, 18, 32", options: ["8", "18", "16", "32"], answer: "18" },
    { question: "You find a lost wallet with cash. What will you most likely do?", options: ["Keep it", "Ignore it", "Report to police", "Take the money only"], answer: "Report to police" },
    { question: " 'Reliable' is most opposite to:", options: ["Trustworthy", "Weak", "Unpredictable", "Loyal"], answer: "Unpredictable" },
    { question: "3, 6, 11, 18, 27, __", options: ["35", "36", "38", "40"], answer: "38" },
    { question: "You are blamed for a mistake you didn't make. What do you do?", options: ["Blame others", "Stay silent", "Explain calmly", "Quit"], answer: "Explain calmly" },
    { question: "What comes next in the series: A, D, G, J, __", options: ["K", "L", "M", "N"], answer: "M" },
    { question: "Which is most different:", options: ["Knife", "Gun", "Arrow", "Spoon"], answer: "Spoon" },
    { question: "I often feel that people are watching me. This is a sign of:", options: ["Anxiety", "Self-esteem", "Paranoia", "Confidence"], answer: "Paranoia" },
    { question: "What do you usually do during stress?", options: ["Panic", "Sleep", "Stay calm", "Argue"], answer: "Stay calm" },
    { question: "If 9 = 81, 8 = 64, 7 = __", options: ["14", "49", "63", "21"], answer: "49" },
    { question: "A natural leader is one who:", options: ["Commands others", "Inspires people", "Forces people", "Avoids attention"], answer: "Inspires people" },
    { question: "The opposite of 'Alert' is:", options: ["Ready", "Careless", "Attentive", "Aware"], answer: "Careless" },
    { question: "2, 3, 5, 8, 12, 17, __", options: ["23", "24", "25", "26"], answer: "23" },
    { question: "You are being bullied in camp. You will:", options: ["Keep quiet", "Fight back physically", "Report to superior", "Bully back"], answer: "Report to superior" },
    { question: "When I lose in a group activity, I:", options: ["Blame others", "Accept it", "Quit the team", "Argue"], answer: "Accept it" },
    { question: "If 1 = A, 2 = B, 3 = C, what is 19?", options: ["S", "T", "R", "Q"], answer: "S" },
    { question: "Which does not belong?", options: ["Rose", "Sunflower", "Mango", "Tulip"], answer: "Mango" },
    { question: "You are given a task under pressure. What is your best trait?", options: ["Laziness", "Composure", "Fear", "Delay"], answer: "Composure" },
    { question: "Choose the correct analogy: Foot : Shoe :: Hand : __", options: ["Sock", "Glove", "Hat", "Watch"], answer: "Glove" },
    { question: "Which is the odd one out?", options: ["Jeep", "Bus", "Boat", "Car"], answer: "Boat" },
    { question: "Which comes next: 1, 1, 2, 3, 5, 8, __", options: ["11", "12", "13", "14"], answer: "13" },
    { question: "You forgot your superior's order. You will:", options: ["Make excuses", "Ignore it", "Admit and ask again", "Lie"], answer: "Admit and ask again" },
    { question: "When accused unfairly, you should:", options: ["Shout", "Be silent", "Explain respectfully", "Ignore"], answer: "Explain respectfully" },
    { question: "Best quality of a PNP member:", options: ["Beauty", "Intelligence", "Bravery", "Integrity"], answer: "Integrity" },
    { question: "If you fail the first time, you:", options: ["Quit", "Blame others", "Try again", "Cry"], answer: "Try again" },
    { question: "Choose the best behavior in uniform:", options: ["Show off", "Be loud", "Be respectful", "Be lazy"], answer: "Be respectful" },
    { question: "A PNP officer must be:", options: ["Unpredictable", "Aggressive", "Disciplined", "Boastful"], answer: "Disciplined" },
    { question: "Which number completes the pattern? 4, 9, 16, 25, __", options: ["30", "34", "36", "40"], answer: "36" },
    { question: "What do you call a person who always tells the truth?", options: ["Honest", "Brave", "Arrogant", "Loyal"], answer: "Honest" },
    { question: "Which word is most opposite to 'Calm'?", options: ["Quiet", "Angry", "Gentle", "Peaceful"], answer: "Angry" },
    { question: "If 5 + 3 = 16, 6 + 2 = 16, what is 7 + 1?", options: ["16", "17", "18", "20"], answer: "16" },
    { question: "What is your priority as a patrolman/woman?", options: ["Salary", "Public trust", "Popularity", "Uniform"], answer: "Public trust" },
    { question: "Being impulsive means:", options: ["Planning ahead", "Acting without thinking", "Following rules", "Respecting orders"], answer: "Acting without thinking" },
    { question: "What's the meaning of the word 'cooperate'?", options: ["Compete", "Disobey", "Work together", "Avoid"], answer: "Work together" },
    { question: "A good PNP officer is:", options: ["Late", "Biased", "Fair", "Corrupt"], answer: "Fair" },
    { question: "What comes next: Z, X, V, T, __", options: ["Q", "S", "R", "P"], answer: "S" },
    { question: "Best reaction under danger:", options: ["Run away", "Stay calm and alert", "Scream", "Panic"], answer: "Stay calm and alert" },
    { question: "A mentally stable person is:", options: ["Always crying", "Irritable", "Balanced", "Depressed"], answer: "Balanced" },
    { question: "100, 90, 81, 73, __", options: ["66", "65", "64", "63"], answer: "66" },
    { question: "If A = 1, B = 2, then CAT =", options: ["24", "27", "20", "25"], answer: "27" },
    { question: "You are asked to lead a group. You will:", options: ["Avoid it", "Accept it", "Ignore it", "Complain"], answer: "Accept it" },
    { question: "A dishonest applicant is:", options: ["Honest", "Trustworthy", "Corrupt", "Loyal"], answer: "Corrupt" },
    { question: "Being emotionally stable means:", options: ["Crying always", "Staying calm", "Getting mad easily", "Fearful"], answer: "Staying calm" },
    { question: "You saw another applicant cheating. You:", options: ["Join them", "Keep quiet", "Report it", "Ignore"], answer: "Report it" },
    { question: "Which one is a shape?", options: ["Red", "Circle", "Soft", "Blue"], answer: "Circle" },
    { question: "Injustice is the opposite of:", options: ["Justice", "Law", "Rule", "Crime"], answer: "Justice" },
    { question: "PNP values include:", options: ["Dishonesty", "Integrity", "Arrogance", "Bias"], answer: "Integrity" },
    { question: "You are emotionally strong if:", options: ["You cry under pressure", "You break easily", "You stay focused", "You yell"], answer: "You stay focused" },
    { question: "You are rejected in your first attempt. What do you do?", options: ["Blame others", "Try again", "Quit", "Post rants online"], answer: "Try again" }
];

let currentQuestionIndex = 0;
let score = 0;
let shuffledQuestions = [];
let userChoices = [];

const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const nextBtn = document.getElementById('next-btn');
const progressBar = document.getElementById('progress-bar');
const quizBox = document.getElementById('quiz-box');
const resultBox = document.getElementById('result-box');
const scoreText = document.getElementById('score-text');
const statusText = document.getElementById('status-text');
const reviewAnswers = document.getElementById('review-answers');

function startQuiz() {
    shuffledQuestions = questions.sort(() => Math.random() - 0.5);
    showQuestion();
}

function showQuestion() {
    resetState();
    let currentQuestion = shuffledQuestions[currentQuestionIndex];
    questionText.innerText = currentQuestion.question;

    progressBar.style.width = (currentQuestionIndex / shuffledQuestions.length) * 100 + "%";

    currentQuestion.options.forEach(option => {
        const button = document.createElement('button');
        button.innerText = option;
        button.classList.add('option-btn');
        button.onclick = () => selectOption(button, option);
        optionsContainer.appendChild(button);
    });
}

function resetState() {
    nextBtn.classList.add('hidden');
    while (optionsContainer.firstChild) {
        optionsContainer.removeChild(optionsContainer.firstChild);
    }
}

function selectOption(button, option) {
    const allButtons = document.querySelectorAll('.option-btn');
    allButtons.forEach(btn => btn.classList.remove('selected'));
    button.classList.add('selected');
    nextBtn.classList.remove('hidden');
    
    nextBtn.onclick = () => {
        userChoices.push({
            question: shuffledQuestions[currentQuestionIndex].question,
            selected: option,
            correct: shuffledQuestions[currentQuestionIndex].answer
        });

        if (option === shuffledQuestions[currentQuestionIndex].answer) score++;

        currentQuestionIndex++;
        if (currentQuestionIndex < shuffledQuestions.length) {
            showQuestion();
        } else {
            showResult();
        }
    };
}

function showResult() {
    quizBox.classList.add('hidden');
    resultBox.classList.remove('hidden');
    const percentage = (score / shuffledQuestions.length) * 100;

    statusText.innerText = percentage >= 70 ? "PASADO KA!" : "FAILED (Subukan muli)";
    statusText.style.color = percentage >= 70 ? "green" : "red";
    scoreText.innerHTML = `Nakuha mo ang <strong>${score} / ${shuffledQuestions.length}</strong> (${percentage.toFixed(0)}%)`;

    reviewAnswers.innerHTML = "<h3>Review your Answers:</h3>";
    userChoices.forEach(item => {
        const isCorrect = item.selected === item.correct;
        const reviewItem = document.createElement('div');
        reviewItem.classList.add('review-item');
        reviewItem.style.borderLeft = isCorrect ? "5px solid green" : "5px solid red";
        reviewItem.innerHTML = `
            <p><strong>Q: ${item.question}</strong></p>
            <p>Your Answer: <span style="color: ${isCorrect ? 'green' : 'red'}">${item.selected}</span></p>
            ${!isCorrect ? `<p style="color: green">Correct Answer: ${item.correct}</p>` : ''}
        `;
        reviewAnswers.appendChild(reviewItem);
    });
}

startQuiz();