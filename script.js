document.getElementById('okButton').addEventListener('click', function() {
    const fullName = document.getElementById('nameInput').value;
    const studentNumber = document.getElementById('studentNumInput').value;
    const courseYear = document.getElementById('courseYearInput').value;
    const age = document.getElementById('ageInput').value;
    const resultElement = document.getElementById('result');

    if (fullName && studentNumber && courseYear && age) {
        const message = `
            <strong>Submission Successful!</strong><br><br>
            <strong>Name:</strong> ${fullName}<br>
            <strong>Student No.:</strong> ${studentNumber}<br>
            <strong>Year & Course:</strong> ${courseYear}<br>
            <strong>Age:</strong> ${age}
        `;
        resultElement.innerHTML = message;
        resultElement.style.backgroundColor = '#d4edda';
        resultElement.style.borderColor = '#c3e6cb';
        resultElement.style.color = '#155724';

    } else {
        resultElement.innerHTML = '<strong>Please fill in all the required fields.</strong>';
        resultElement.style.backgroundColor = '#f8d7da';
        resultElement.style.borderColor = '#f5c6cb';
        resultElement.style.color = '#721c24';
    }
});