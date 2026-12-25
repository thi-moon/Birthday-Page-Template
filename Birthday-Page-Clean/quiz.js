const questions = [
    {
        question: "1. What is 1 + 2?",
        choices: ["1", "2", "3", "4"],
        correctIndex: 2,
        message: "Good job, that is correct!"
    },
    {
        question: "2. What is the most abundant gas in Earth's atmosphere?",
        choices: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen"],
        correctIndex: 1,
        message: "Nitrogen makes up around 78% of Earth's atmosphere!"
    },
    {
        question: "3. Around how many billions of people are there?",
        choices: ["6  billion", "7 billion", "9 billion", "8 billion"],
        correctIndex: 3,
        message: "8.33 billion people at the time of making this!"
    },
    {
        question: "4. What is 5 * 0?",
        choices: ["0", "10", "5", "25"],
        correctIndex: 0,
        message: "Correct!"
    },
    {
        question: "5. What's the capital of France?",
        choices: ["New York", "Paris", "Tokyo", "London"],
        correctIndex: 1,
        message: "You got it!"
    }
];



let currentQuestionIndex = 0 
let wrongGuesses = 0
const correctSound = new Audio("sounds/correct.mp3")
const wrongSound = new Audio("sounds/wrong.mp3")
const startButton = document.getElementById("start-el")
const startContainer = document.getElementById("starter-container")
const questionContainer = document.getElementById("question-container")
const questionEl = document.getElementById("question-el")
const choicesEl = document.getElementById("choices-el")
const messageEl = document.getElementById("message-el")
const button0 = document.getElementById("btn-0")
const button1 = document.getElementById("btn-1")
const button2 = document.getElementById("btn-2")
const button3 = document.getElementById("btn-3")
const nextEl = document.querySelector("#next-el")
const restartEl = document.getElementById("restart-el")
const endEl = document.getElementById("end-el")
const restartContainer = document.getElementById("end-container")




startButton.addEventListener('click', startGame)

function startGame() {
    console.log("Started")
    startContainer.classList.add('hide')
    questionContainer.classList.remove('hide')
    renderQuiz()
}




function renderQuiz() {
    questionEl.textContent = questions[currentQuestionIndex].question
    button0.textContent = questions[currentQuestionIndex].choices[0]
    button1.textContent = questions[currentQuestionIndex].choices[1]
    button2.textContent = questions[currentQuestionIndex].choices[2]
    button3.textContent = questions[currentQuestionIndex].choices[3]
}


button0.addEventListener('click', function() {
  answerResult(button0, 0)
})

button1.addEventListener('click', function() {
  answerResult(button1, 1)
})

button2.addEventListener('click', function() {
  answerResult(button2, 2)
})

button3.addEventListener('click', function() {
  answerResult(button3, 3)
})

function answerResult(clickedButton, selectedIndex) {
       
    if (selectedIndex === questions[currentQuestionIndex].correctIndex) {
        clickedButton.classList.add('correct')
        nextEl.classList.remove('hide')
        messageEl.textContent = questions[currentQuestionIndex].message
        correctSound.currentTime = 0
        correctSound.play()
       } else {
        clickedButton.classList.add('wrong')
        messageEl.textContent = "That's not it..."
        wrongSound.currentTime = 0
        wrongSound.play()
        wrongGuesses++
       }
}



nextEl.addEventListener('click', nextButton)

function nextButton() {
    button0.classList.remove('correct', 'wrong')
    button1.classList.remove('correct', 'wrong')
    button2.classList.remove('correct', 'wrong')
    button3.classList.remove('correct', 'wrong')
    currentQuestionIndex++
    nextEl.classList.add('hide')
    messageEl.textContent = ""
    if (currentQuestionIndex < questions.length) {
        renderQuiz()
    } else {
        endQuiz()
    }
}


function restartQuiz() {
    currentQuestionIndex = 0
    wrongGuesses = 0
    restartContainer.classList.add('hide')
    questionEl.classList.remove('hide')
    questionContainer.classList.remove('hide')
    startGame()
    

}



function endQuiz() {
    questionEl.classList.add('hide')
    questionContainer.classList.add('hide')
    restartContainer.classList.remove('hide')
    if (wrongGuesses === 0) {
        endEl.textContent = "You got them all! I hope you enjoyed this silly thing, I had a lot fun building it!"
    } else if (wrongGuesses < 7) {
        endEl.textContent = wrongGuesses + "? " + "Maybe try again?"
    } else if (wrongGuesses < 12) {
        endEl.textContent = wrongGuesses + "... " + "Are you getting them wrong on purpose?"
    } else {
        endEl.textContent = wrongGuesses + ". " + "Try again..."
    }
}