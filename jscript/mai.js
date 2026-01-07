const btn = document.querySelector("button");
const span = document.getElementById("random");

btn.addEventListener("click", () => {
  span.innerHTML = Math.ceil(Math.random() * 6);
});
