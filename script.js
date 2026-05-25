// Get references to the elements
const greetingText = document.getElementById('greeting');
const inputField = document.getElementById('userName');
const button = document.getElementById('btnGreet');
const allBoxes = document.querySelectorAll('.box');

// Function for the greeting button
button.addEventListener('click', function() {
    let name = inputField.value;
    
    if (name.trim() !== "") {
        greetingText.innerText = "Hello, " + name;
    } else {
        greetingText.innerText = "Hello";
    }
});

// Loop through boxes to add click events
allBoxes.forEach(function(item) {
    item.addEventListener('click', function() {
        let color = item.innerText.toLowerCase();
        item.style.backgroundColor = color;
    });
});
