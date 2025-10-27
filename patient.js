let currentuser = localStorage.getItem("currentuser") || "Guest";
const welcome = document.getElementById("welcome");


if (welcome) {
    welcome.textContent = "Welcome, " + currentuser;
    console.log(welcome.textContent);
}