document.getElementById('calorieForm').addEventListener('submit', function (event) {
    event.preventDefault();

    const product = document.getElementById('product').value;
    const calories = parseFloat(document.getElementById('calories').value);
    const exercise = document.getElementById('exercise').value;
    const exerciseRates = {
        running: 9.345,
        cycling: 8.75,
        swimming: 6.87,
        walking: 3.98,
        jumpingRope: 12,
        hiking: 6,
        yoga: 3,
        dancing: 5,
        boxing: 11,
        strengthTraining: 9,
    };

    const caloriesPerMinute = exerciseRates[exercise];

    const timeRequired = (calories / caloriesPerMinute).toFixed(2);
    const resultElement = document.getElementById('result');
    resultElement.innerHTML = `
        To burn off <strong>${calories}</strong> calories from <strong>${product}</strong>,
        you need to do <strong>${exercise.replace(/([A-Z])/g, ' $1')}</strong> for approximately
        <strong>${timeRequired}</strong> minutes.
    `;
});
