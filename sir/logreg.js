
// AUTO ADMIN ACCOUNT
let users = JSON.parse(localStorage.getItem("users")) || [];

if (!users.some(u => u.username === "admin")) {
  users.push({
    username: "admin",
    password: "admin123",
    role: "admin"
  });
  localStorage.setItem("users", JSON.stringify(users));
}

// ======================
// UI SWITCH FIX
// ======================

function showRegister(){
  document.getElementById("loginBox").style.display = "none";
  document.getElementById("registerBox").style.display = "block";
}

function showLogin(){
  document.getElementById("registerBox").style.display = "none";
  document.getElementById("loginBox").style.display = "block";
}

// FORCE DEFAULT STATE
window.onload = function(){
  document.getElementById("loginBox").style.display = "block";
  document.getElementById("registerBox").style.display = "none";
};

// ======================
// REGISTER FIX (IMPORTANT)
// ======================
function register(){
  let users = JSON.parse(localStorage.getItem("users")) || [];

  let u = document.getElementById("regUser").value.trim();
  let p = document.getElementById("regPass").value.trim();

  if(u === "" || p === ""){
    alert("Fill all fields!");
    return;
  }

  // check duplicate user
  if(users.some(x => x.username === u)){
    alert("Username already exists!");
    return;
  }

  users.push({
    username: u,
    password: p,
    role: "user"
  });

  localStorage.setItem("users", JSON.stringify(users));

  alert("Registered Successfully!");

  document.getElementById("regUser").value = "";
  document.getElementById("regPass").value = "";

  showLogin();
}

// ======================
// LOGIN FIX
// ======================
function login(){
  let users = JSON.parse(localStorage.getItem("users")) || [];

  let u = document.getElementById("loginUser").value.trim();
  let p = document.getElementById("loginPass").value.trim();

  let user = users.find(x => x.username === u && x.password === p);

  if(!user){
    alert("Invalid Username or Password");
    return;
  }

  localStorage.setItem("currentUser", JSON.stringify(user));

  if(user.role === "admin"){
    window.location.href = "admin.html";
  } else {
    window.location.href = "user.html";
  }
}

// ======================
// DEFAULT VIEW (IMPORTANT FIX)
// ======================
document.addEventListener("DOMContentLoaded", function(){
  showLogin();
});