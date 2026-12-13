# BMI Calculator with Node.js

## 1. Student Information

- **Name:** Aruzhan Imanmadiyeva
- **Group:** SE-2514
- **Assignment:** Assignment 1

## 2. About the Project

In this assignment, I made a BMI Calculator using Node.js and Express.

The user enters weight and height. Then the application calculates BMI and shows the result and category.

## 3. Technologies

I used:

- Node.js
- HTML(code)
- CSS


## 4. Project Setup

First, I created a project folder and opened it in VS Code.

Then I created a Node.js project:

```bash
npm init -y
```

After that, I installed Express:

```bash
npm install express
```
![Server](screenshots/npm.png)

## 5. Project Structure

My project has these files and folders:

```text
bmi-calculator/
│
├── public/
│   └── style.css
├── screenshots/
├── server.js
├── package.json
├── package-lock.json
├── README.md
└── .gitignore
```

`server.js` has the main code.  
`style.css` is used for page design.

## 6. Server

I used Express to create the server.

The server runs on port 3000. I also added middleware to get data from the form and connected my CSS file.

![Server](screenshots/02-server.png)

## 7. BMI Form

I created the main page with a GET route.

The form has two fields: weight and height. The user enters the values and clicks the Calculate BMI button.

![BMI Form](screenshots/03-form.png)

## 8. BMI Calculation

I used a POST route to get the form data.

First, I get the weight and height. Then I check if the values are correct.

After that, I calculate BMI using this formula:

```javascript
const bmi = weight / (height * height);
```

I used `if / else if / else` to show the BMI category.

There are four categories:

- Underweight
- Normal weight
- Overweight
- Obese

Each category has its own color.

![BMI Result](screenshots/04-result1.png)
![BMI Result](screenshots/04-result2.png)
![BMI Result](screenshots/04-result3.png)
![BMI Result](screenshots/04-result4.png)

## 9. CSS Design

I used CSS to make the page look better.

I changed the colors, added styles to the form and button, and made the page work better on small screens.

![CSS](screenshots/06-css.png)

## 10. Testing

I tested the calculator with different values.

I checked if the BMI result and category were correct. I also tested the form validation.

![Testing](screenshots/05-validation.png)

## 11. How to Run

To start the project:

1. Open the project in VS Code.
2. Open the terminal.
3. Enter:

```bash
npm install
```

4. Start the server:

```bash
node server.js
```

5. Open `http://localhost:3000` in your browser.

## 12. Summary

In this assignment I learned how to create an Express server, make GET and POST routes and read data from a form. I also learned that the data must be checked on the server, because the check in the HTML form can be skipped.

The most interesting part for me was seeing how the form sends data to the server and how the server sends back a page with the result. The task was clear and I had no big problems.

Later I would like to add height in centimeters and move the HTML to separate files.
