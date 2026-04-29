const interviewQuestions = [
    // Basic / Intro
    { category: "Basic", q: "Pakilala ka muna sa amin (Introduce yourself)." },
    { category: "Basic", q: "Paano ka i-describe ng pamilya o ng mga friends mo?" },
    { category: "Basic", q: "Ano ba yung mga hilig mo o hobbies mo sa buhay?" },
    
    // Personality / Self-awareness
    { category: "Personality", q: "Ano yung pinakamalakas mong trait o strength?" },
    { category: "Personality", q: "Ano naman yung maituturing mong weakness mo?" },
    { category: "Personality", q: "Ano yung mga ginagawa mo para mag-improve pa ang sarili mo?" },
    
    // Emotional Control
    { category: "Emotional Control", q: "Ano ang karaniwan mong ginagawa kapag galit ka?" },
    { category: "Emotional Control", q: "Paano mo hina-handle yung stress o pressure sa paligid mo?" },
    { category: "Emotional Control", q: "Ano ang reaction mo kapag na-fru-frustrate ka sa isang bagay?" },
    
    // Behavior / Experience
    { category: "Experience", q: "Nagkaroon na ba ng time na nagkamali ka? Ano ang ginawa mo?" },
    { category: "Experience", q: "Nakaranas ka na ba na may makaaway? Paano mo ito na-resolve?" },
    { category: "Experience", q: "Paano ka mag-react kapag pinapagalitan ka ng boss o superior mo?" },
    
    // Social / Interaction
    { category: "Social", q: "Mas gusto mo ba mag-work nang mag-isa o kailangan mo ng team? Bakit?" },
    { category: "Social", q: "Paano ka makisama sa isang tao na hindi mo talaga gusto?" },
    { category: "Social", q: "Paano mo hina-handle yung conflict o away sa loob ng isang team?" },
    
    // Integrity / Honesty
    { category: "Integrity", q: "Nagsisinungaling ka ba? Sa anong sitwasyon?" },
    { category: "Integrity", q: "May tinago ka na bang importanteng bagay sa ibang tao?" },
    { category: "Integrity", q: "Ano yung pinaka-challenging na decision na ginawa mo sa buhay?" },
    
    // Situational
    { category: "Situational", q: "Paano kung may taong bastos o nanunukso sa iyo, ano ang gagawin mo?" },
    { category: "Situational", q: "Ano ang gagawin mo kapag nasa gitna ka ng isang high-pressure situation?" }
];

let currentStep = 0;
const userAnswers = [];

const questionDisplay = document.getElementById('interview-question');
const answerInput = document.getElementById('answer-input');
const nextBtn = document.getElementById('next-q-btn');
const finishBtn = document.getElementById('finish-btn');
const interviewBox = document.getElementById('interview-box');
const reviewBox = document.getElementById('review-box');
const summaryContainer = document.getElementById('answers-summary');

function loadQuestion() {
    if (currentStep < interviewQuestions.length) {
        const item = interviewQuestions[currentStep];
        // Nilagyan ko ng label ang category para alam mo ang focus ng tanong
        questionDisplay.innerHTML = `<small style="color: var(--primary)">[${item.category}]</small><br>${item.q}`;
        answerInput.value = ""; 
    } else {
        showFinishOptions();
    }
}

nextBtn.addEventListener('click', () => {
    const answer = answerInput.value.trim();
    
    if (answer === "") {
        alert("Pakisagot muna ang tanong bago mag-proceed.");
        return;
    }

    userAnswers.push({
        category: interviewQuestions[currentStep].category,
        q: interviewQuestions[currentStep].q,
        a: answer
    });

    currentStep++;

    if (currentStep < interviewQuestions.length) {
        loadQuestion();
    } else {
        showFinishOptions();
    }
});

function showFinishOptions() {
    questionDisplay.innerText = "Tapos na ang lahat ng interview questions. Maari mo nang i-review ang iyong mga sagot.";
    answerInput.style.display = "none";
    nextBtn.style.display = "none";
    finishBtn.classList.remove('hidden');
}

finishBtn.addEventListener('click', () => {
    interviewBox.classList.add('hidden');
    reviewBox.classList.remove('hidden');

    userAnswers.forEach((item, index) => {
        const div = document.createElement('div');
        div.classList.add('review-item');
        div.innerHTML = `
            <h4>${index + 1}. ${item.q} <span style="font-size: 0.7rem; color: #888;">(${item.category})</span></h4>
            <p><strong>Sagot mo:</strong> ${item.a}</p>
        `;
        summaryContainer.appendChild(div);
    });
});

window.onload = loadQuestion;