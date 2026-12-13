const express = require('express');

const app = express();

const PORT = 3000;
 
app.use(express.urlencoded(
    { extended: true 
    })
);

app.use(express.static('public'));

app.get('/', (req, res) => {
    res.send(`
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset=“UTF-8”>
            <meta name=“viewport” content=“width=device-width, initial-scale=1”>
            <title>BMI Calculator</title>
            <link rel="stylesheet" href="/style.css">
        </head>

        <body>
            <div class="container">
                <h1>BMI Calculator</h1>
                <p>Calculate your Body Mass Index</p>

                <form action="/calculate-bmi" method="POST">

                    <label>Weight (kg):</label>
                    <input
                        type="number"
                        name="weight"
                        step="any"
                        min="0.01"
                        required
                    >

                    <label>Height (m):</label>
                    <input
                        type="number"
                        name="height"
                        step="any"
                        min="0.01"
                        required
                    >

                    <button type="submit">Calculate BMI</button>

                </form>
            </div>
        </body>
        </html>
    `);
});


app.post('/calculate-bmi', (req, res) => {

    const weight = Number(req.body.weight);
    const height = Number(req.body.height);

    if (
        !req.body.weight ||
        !req.body.height ||
        !Number.isFinite(weight) ||
        !Number.isFinite(height) ||
        weight <= 0 ||
        height <= 0
    ) {
        return res.status(400).send(`
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset=“UTF-8”>
        <meta name=“viewport” content=“width=device-width, initial-scale=1”>
        <title>Error</title>
        <link rel=“stylesheet” href=“/style.css”>
    </head>
    <body>
        <div class=“container”>
            <h1>Invalid input</h1>
            <p class=“error”>Please enter valid positive numbers.</p>
            <a href=“/“>Go back</a>
        </div>
    </body>
    </html>
`);
    }

    const bmi = weight / (height * height);

    let category;
    let color;

    if (bmi < 18.5) {
        category = 'Underweight';
        color = 'lightblue';
    } else if (bmi < 25) {
        category = 'Normal weight';
        color = 'green';
    } else if (bmi < 30) {
        category = 'Overweight';
        color = 'yellow';
    } else {
        category = 'Obese';
        color = 'red';
    }

    res.send(`
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset=“UTF-8”>
            <meta name=“viewport” content=“width=device-width, initial-scale=1”>
            <title>BMI Result</title>
            <link rel="stylesheet" href="/style.css">
        </head>

        <body>
            <div class="container">
                <h1>Your BMI Result</h1>

                <h2>BMI: ${bmi.toFixed(2)}</h2>

                <h3 style="color: ${color}">
                    Category: ${category}
                </h3>

                <a href="/">Calculate Again</a>
            </div>
        </body>
        </html>
    `);
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});