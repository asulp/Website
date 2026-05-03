let imageBase64 = "";

/* ======================
   LOAD POSTS (USER)
====================== */
function loadPosts() {
  const container = document.getElementById("postList");
  let posts = JSON.parse(localStorage.getItem("posts")) || [];

  container.innerHTML = "";

  posts.forEach(p => {
    container.innerHTML += `
      <div class="card" data-type="${p.type}">

        <h4 style="color:#00e5ff;">${p.type}</h4>
        <h3>${p.title}</h3>
        <p>${p.desc}</p>

        ${p.image ? `<img src="${p.image}" onclick="openModal(this.src)">` : ""}

      </div>
    `;
  });

  filterPosts();
}

/* ======================
   FILTER (FIXED - NO DELETE DOM)
====================== */
function filterPosts() {
  let value = document.getElementById("filter").value;
  let cards = document.querySelectorAll(".card");

  cards.forEach(card => {
    let type = card.getAttribute("data-type");

    if (value === "all" || type === value) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
}

/* ======================
   LOGOUT
====================== */
function logout() {
  localStorage.removeItem("currentUser");
  window.location.href = "login.html";
}

/* ======================
   AUTO LOAD (ONLY ONCE)
====================== */
window.onload = loadPosts;

function openModal(src){
  const modal = document.getElementById("imgModal");
  const img = document.getElementById("modalImg");

  img.src = src;
  modal.style.display = "flex";
}

function closeModal(){
  document.getElementById("imgModal").style.display = "none";
}