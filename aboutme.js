const date = new Date()
const yearSpan = document.querySelector("#year");
const currentYear = date.getFullYear();
yearSpan.textContent = currentYear;







async function getUserProfile(username) {
    const container = document.querySelector("#githubCard");

    try{
    const response = await fetch(`https://api.github.com/users/${username}`);
    console.log(response);
    if (!response.ok){
        throw new Error("Git user not found.")
    }
    const user = await response.json();
    console.log(user);
    renderGithubCard(user);
} catch(error){
    console.error("could not load the github activity", error);
    container.innerHTML = `<p>Could not load github right now....!</p>`
}
}



getUserProfile("sghiremath-19");

function renderGithubCard(user) {
    const container = document.querySelector("#githubCard");
    container.innerHTML = `
        <div class="github-card">
        <div class="port">
        <img  src="${user.avatar_url}" alt="my github portfolio image" class="github-avatar">
        <h3>${user.name ? user.name : user.login}</h3>
        <p>${user.login}<br> ${user.bio || "no bio available yet"}<br>${user.location || "location not mentioned"}</p>
        </div>
        <div class="follow">
        <h3 class="num">${user.public_repos} <br>Repos <h3>
        <h3 class="num">${user.followers} <br>Followers <h3>
        <h3 class="num">${user.following}<br> Following <h3>
        </div>
        <a href=${user.html_url} target="_blank" class="btn">View in Github</a>

        </div>
        `

}