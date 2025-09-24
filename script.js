// Variável global para armazenar a resposta correta
let correctAnswer;

// Elementos do DOM
const problemText = document.getElementById('problem-text');
const answerInput = document.getElementById('answer-input');
const checkBtn = document.getElementById('check-btn');
const newProblemBtn = document.getElementById('new-problem-btn');
const feedbackDiv = document.getElementById('feedback');

// Função para gerar um novo problema de álgebra simples (ax + b = c)
function generateProblem() {
    // Coeficientes aleatórios
    const a = Math.floor(Math.random() * 9) + 2; // de 2 a 10
    const b = Math.floor(Math.random() * 10) + 1; // de 1 a 10
    const c = Math.floor(Math.random() * 20) + 5; // de 5 a 25

    // Gere a equação
    problemText.textContent = `${a}x + ${b} = ${c}`;

    // Calcule a resposta correta
    // ax = c - b  =>  x = (c - b) / a
    correctAnswer = (c - b) / a;

    // Limpa o campo de resposta e o feedback
    answerInput.value = '';
    feedbackDiv.textContent = '';
    feedbackDiv.className = '';
}

// Função para verificar a resposta do usuário
function checkAnswer() {
    const userAnswer = parseFloat(answerInput.value);

    // Verifica se a entrada é um número e se a resposta está correta
    if (isNaN(userAnswer)) {
        feedbackDiv.textContent = 'Por favor, digite um número.';
        feedbackDiv.className = 'incorrect';
    } else {
        // Usa um pequeno epsilon para evitar problemas de ponto flutuante
        if (Math.abs(userAnswer - correctAnswer) < 0.001) {
            feedbackDiv.textContent = 'Correto! 🎉';
            feedbackDiv.className = 'correct';
        } else {
            feedbackDiv.textContent = `Errado. A resposta correta é ${correctAnswer.toFixed(2)}.`;
            feedbackDiv.className = 'incorrect';
        }
    }
}

// Adiciona os eventos de clique aos botões
checkBtn.addEventListener('click', checkAnswer);
newProblemBtn.addEventListener('click', generateProblem);

// Gera o primeiro problema ao carregar a página
document.addEventListener('DOMContentLoaded', generateProblem);

// Permite verificar a resposta com a tecla "Enter"
answerInput.addEventListener('keypress', (event) => {
    if (event.key === 'Enter') {
        checkAnswer();
    }
});