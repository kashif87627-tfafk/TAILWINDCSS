let likes = 0;

function likePost() {
  likes++;
  document.getElementById("likeCount").innerText =
    likes + " Likes";
}

function addNote() {
  const name = document.getElementById("userName").value;
  const note = document.getElementById("noteText").value;

  if (!name || !note) return;

  const li = document.createElement("li");
  li.className = "bg-gray-100 p-3 rounded-lg";

  li.innerHTML = `
    <p class="font-bold">${name}</p>
    <p class="mt-1">${note}</p>
  `;

  document.getElementById("notesList").appendChild(li);

  document.getElementById("noteText").value = "";
}
