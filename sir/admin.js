let posts = JSON.parse(localStorage.getItem("posts")) || [];
let imageBase64 = "";

/* ======================
   IMAGE PREVIEW
====================== */
document.getElementById("imageInput")?.addEventListener("change", function () {
  const file = this.files[0];

  if (!file) return;

  const reader = new FileReader();

  reader.onload = function (e) {
    imageBase64 = e.target.result;

    const preview = document.getElementById("preview");
    if (preview) {
      preview.src = imageBase64;
      preview.style.display = "block";
    }
  };

  reader.readAsDataURL(file);
});

/* ======================
   ADD POST (FIXED TYPES)
====================== */
function addPost() {
  const type = document.getElementById("type").value.trim();
  const title = document.getElementById("title").value.trim();
  const desc = document.getElementById("desc").value.trim();

  if (!title || !desc) {
    alert("Fill all fields");
    return;
  }

  posts = JSON.parse(localStorage.getItem("posts")) || [];

  posts.push({
    type, // 🔥 ALWAYS CLEAN
    title,
    desc,
    image: imageBase64 || ""
  });

  localStorage.setItem("posts", JSON.stringify(posts));

  // RESET
  document.getElementById("title").value = "";
  document.getElementById("desc").value = "";
  document.getElementById("imageInput").value = "";

  const preview = document.getElementById("preview");
  if (preview) preview.style.display = "none";

  imageBase64 = "";

  loadPosts();
}

/* ======================
   LOAD POSTS
====================== */
function loadPosts() {
  const container = document.getElementById("postList");
  container.innerHTML = "";

  posts = JSON.parse(localStorage.getItem("posts")) || [];

  posts.forEach((p, i) => {
    container.innerHTML += `
      <div class="card" data-type="${(p.type || "").toLowerCase()}">

        <h4 style="color:#00e5ff">${p.type}</h4>
        <h3>${p.title}</h3>
        <p>${p.desc}</p>

        ${p.image ? `<img src="${p.image}">` : ""}

        <button onclick="deletePost(${i})">Delete</button>
      </div>
    `;
  });
}

/* ======================
   DELETE
====================== */
function deletePost(i) {
  posts = JSON.parse(localStorage.getItem("posts")) || [];
  posts.splice(i, 1);

  localStorage.setItem("posts", JSON.stringify(posts));
  loadPosts();
}

/* ======================
   AUTO LOAD
====================== */
window.onload = loadPosts;