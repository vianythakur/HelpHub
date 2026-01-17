let helpers = JSON.parse(localStorage.getItem("helpers")) || [];

function addHelper() {
  let name = document.getElementById("name").value;
  let skill = document.getElementById("skill").value;
  let phone = document.getElementById("phone").value;

  if (!name || !skill || !phone) {
    alert("Fill all fields");
    return;
  }

  helpers.push({ name, skill, phone });
  localStorage.setItem("helpers", JSON.stringify(helpers));

  document.getElementById("name").value = "";
  document.getElementById("skill").value = "";
  document.getElementById("phone").value = "";

  showHelpers(helpers);
}

function showHelpers(data) {
  let list = document.getElementById("list");
  list.innerHTML = "";

  data.forEach((h, index) => {
    list.innerHTML += `
      <div class="card">
        <span class="delete" onclick="deleteHelper(${index})">❌</span>
        <b>${h.name}</b><br>
        Skill: ${h.skill}<br>
        <a href="https://wa.me/91${h.phone}" target="_blank">📲 WhatsApp</a>
      </div>
    `;
  });
}

function deleteHelper(index) {
  helpers.splice(index, 1);
  localStorage.setItem("helpers", JSON.stringify(helpers));
  showHelpers(helpers);
}

function searchHelper() {
  let value = document.getElementById("search").value.toLowerCase();
  let filtered = helpers.filter(h => h.skill.toLowerCase().includes(value));
  showHelpers(filtered);
}

showHelpers(helpers);
