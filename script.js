const clickBtn = document.getElementById("click_btn");
const name = document.getElementById("name");
const email = document.getElementById("email");
const sendBtn = document.getElementById("send_btn");
const result = document.getElementById("result");
const usersList = document.getElementById("users_list");

sendBtn.addEventListener("click", (e) => {
  e.preventDefault();
  const userItem = document.createElement("li"); // crée un élément <li>
  userItem.textContent = `Nom : ${name.value} / Email : ${email.value}`;

  usersList.appendChild(userItem); // ajoute à la liste <ul>
  result.innerHTML = `<p>Merci ${name.value}, nous avons bien reçu votre email : ${email.value}</p>`;
});

clickBtn.addEventListener("click", () => {
  console.log("Zeus");
});
