const menuIcon = document.querySelector(".menu-icon");
const sideBar = document.querySelector(".nav-links2");
const closeIcon = document.querySelector(".close-icon");
const userProfile = document.getElementById("user");
const userPassword = document.getElementById("pass");
const loginButton = document.getElementById("btn");

menuIcon.addEventListener("click", () => {
  sideBar.style.display = "block";
  menuIcon.style.display = "none";
});

closeIcon.addEventListener("click", () => {
  sideBar.style.display = "none";
  menuIcon.style.display = "flex";
});

function validateForm() {
  const username = userProfile.value;
  const password = userPassword.value;

  if (username === "" || password === "") {
    alert("Username and Password must be filled out");
    return false;
  } else {
    alert("Login successful");
    return true;
  }
}

loginButton.addEventListener("click", (event) => {
  event.preventDefault();
  validateForm();
});
