const date = new Date();
const yearSpan = document.querySelector("#year");
const currentYear = date.getFullYear();
yearSpan.textContent = currentYear;

const contactForm = document.querySelector("#contact-form");




contactForm.addEventListener('submit', function (event) {
    event.preventDefault();//stop the browser's default reloadwswe
    console.log('submit intercepted- the page did Not reload')

    
    const name = document.querySelector("#name").value.trim();
    const email = document.querySelector("#email").value.trim();
    const message = document.querySelector("#message").value.trim();
    console.log(name,email,message);

    // if (formValidation(name,email,message)) {
    //     const messages = JSON.parse(localStorage.getItem('messages')) || [];   //storing the data in local storage
    //     messages.push({name, email, message});
    //     localStorage.setItem('messages', JSON.stringify(messages));    
    //     console.log(messages);
    // } else {
    //     event.preventDefault();
    // }
//});


// function isEmailValid(value) {
//     const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
//     return emailPattern.test(value);
// }

// function showError(feildId, show) {
//     const errorElement = document.querySelector(`${feildId}-error`);
//     errorElement.classList.toggle('show', show);
// }

// function formValidation(name, email, message) {
//     let isValid = true

//     if (name === '') {
//         showError('name', true);
//         isValid = false;
//     } else {
//         showError('name', false);
//     }
//     if (email === '' || !isEmailValid(email)) {
//         showError('email', true);
//         isValid = false;
//     } else {
//         showError('email', false);
//     }
//     if (message === '') {
//         showError('message', true);
//         isValid = false;
//     } else {
//         showError('message', false);
//     }

//     return isValid;

// }