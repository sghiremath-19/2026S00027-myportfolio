const date = new Date()
const yearSpan = document.querySelector("#year");
const currentYear = date.getFullYear();
yearSpan.textContent = currentYear;







const projects = [
    { id: 1, title: "calculator", description: "made by using python", category: "api", tag: "used only python" },
    { id: 2, title: "hand cricket", description: "made by using python", category: "api", tag: "used only python" },
    { id: 3, title: "stone-papper-scissors", description: "made by using python", category: "api", tag: "used only python" },
    { id: 4, title: "Portfolio", description: "a responsive personal portfolio", category: "web", tag: "used only html and css" },
    { id: 5, title: "calculator", description: "made by using python", category: "mobile", tag: "used only python" }
];

function renderProject(projectList) {
    const projectsList = document.querySelector('#projectGrid');

    const html = projectList.map(function (project) {
        return `
            <article class="custom-card">
                <div class="card-image-wrapper">
                <img src="https://unsplash.com" alt="Card feature image" class="card-img">
                </div>
                <div class="card-details">
                    <span class="card-tag">${project.category}</span>
                    <h3 class="card-title">${project.title}</h3>
                    <p class="card-description">${project.description}[${project.tag}]</p>
                    <a href="#" class="card-btn">View my project</a>
                </div>
            </article>
        `
    }).join("");

    projectsList.innerHTML = html;
}


function renderFilterButton() {

    const category = ["All", ...new Set(projects.map(project => project.category))];

    const buttonHtml = category.map(function (category) {
        return `<button class = "class-btn" data-tag= "${category}">${category}</button>`
    }).join("")

    document.querySelector("#filterButton").innerHTML = buttonHtml;

    document.querySelector("#filterButton").addEventListener('click', function (event) {
        if (event.target.matches(".class-btn")) {
            applyFilter(event.target.dataset.tag)
        }
    });

}


function applyFilter(category) {
    if (category === "All") {
        renderProject(projects)
    }
    else {
        renderProject(projects.filter(project => project.category === category))
    }
}


renderFilterButton();