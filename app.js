const date = new Date()
const change = document.querySelector("#time");
const currentTime = date.getHours();
if ( currentTime < 12) {
    change.textContent = "Morning";
    change.classList.add("color");
}
else if ( currentTime < 17) {
    change.textContent = "Afternoon";
    change.classList.add("color");
}
else if (  currentTime < 21) {
    change.textContent = "Evening";
    change.classList.add("color");
}
else {
    change.textContent = "Night";
    change.classList.add("color");
}

const yearSpan = document.querySelector("#year");
const currentYear = date.getFullYear();
yearSpan.textContent = currentYear  ;


const greet = document.querySelector("#greet");
greet.classList.add("greet");

document.querySelector("h1").addEventListener('click', function() {
    console.log('somebody poked the heading');
});

const heading = document.querySelector("h1");
heading.addEventListener('click', function(event) {
    console.log(`you clicked:`,event.target.textContent);
    heading.classList.toggle('click');
}); 