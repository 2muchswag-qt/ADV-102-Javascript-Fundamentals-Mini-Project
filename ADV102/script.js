
function getGrade(score) {
    let grade, message;


    if (score >= 90) {
        grade = 'A';
        message = '🌟 Excellent! Outstanding performance!';
    } else if (score >= 80) {
        grade = 'B';
        message = '👍 Great! Very good work!';
    } else if (score >= 70) {
        grade = 'C';
        message = '✓ Good! You passed!';
    } else if (score >= 60) {
        grade = 'D';
        message = '📚 Try to improve!';
    } else {
        grade = 'F';
        message = '💪 Keep studying!';
    }

    return { grade, message };
}


function calculateGrade() {
    const scoreInput = document.getElementById('score');
    const errorMessage = document.getElementById('errorMessage');
    const score = parseFloat(scoreInput.value);

 
    errorMessage.textContent = '';
    errorMessage.classList.remove('show');


    if (isNaN(score)) {
        showError('Please enter a number');
        return;
    }

    if (score < 0 || score > 100) {
        showError('Score must be 0-100');
        return;
    }

    const result = getGrade(score);
    displayResult(result, score);
}

function displayResult(result, score) {
    const resultSection = document.getElementById('resultSection');
    const gradeLetter = document.getElementById('gradeLetter');
    const gradeMessage = document.getElementById('gradeMessage');
    const scoreDisplay = document.getElementById('scoreDisplay');

    
    let gradeColor = '';
    if (result.grade === 'A') gradeColor = 'grade-a-color';
    else if (result.grade === 'B') gradeColor = 'grade-b-color';
    else if (result.grade === 'C') gradeColor = 'grade-c-color';
    else if (result.grade === 'D') gradeColor = 'grade-d-color';
    else gradeColor = 'grade-f-color';

    gradeLetter.textContent = result.grade;
    gradeLetter.className = 'grade-big ' + gradeColor;
    gradeMessage.textContent = result.message;
    scoreDisplay.textContent = `Your score: ${score}%`;

    resultSection.style.display = 'block';
}

// Show error
function showError(message) {
    const errorMessage = document.getElementById('errorMessage');
    errorMessage.textContent = '⚠️ ' + message;
    errorMessage.classList.add('show');
    document.getElementById('resultSection').style.display = 'none';
}

// Event listeners
document.getElementById('score').addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        calculateGrade();
    }
});

document.getElementById('score').addEventListener('input', function() {
    const errorMessage = document.getElementById('errorMessage');
    if (errorMessage.classList.contains('show')) {
        errorMessage.classList.remove('show');
        errorMessage.textContent = '';
    }
});
