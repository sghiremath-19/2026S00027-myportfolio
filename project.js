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
            
            <div class="projectCard">
                <h3 >${project.title}</h3>
                <p >${project.description}[${project.tag}]</p>

            </div>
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