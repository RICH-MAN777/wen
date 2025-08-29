import { free } from "./main.js";

let container = document.getElementById("container");
let pokeName = document.getElementById("pokeName");
let fetchBtn = document.getElementById("fetchBtn");
let closeBtn = document.getElementById("closeBtn");
let modal = document.getElementById("modal");
let modalContent = document.getElementById("modalContent");

function renderPokemons(data = free) {
  container.innerHTML = "";
  data.forEach(item => {
    let card = document.createElement("div");
    card.className = "w-[244px] h-[369px] text-center items-center justify-center bg-gray-700 rounded-lg text-white";
    card.innerHTML = `
       <img class="ml-5 mt-2" src="./img.png" alt="">
       <h1 class="pt-10">${item.Title}</h1>
       <p>${item.movie_year}</p>
       <p>${item.Categories}</p>
    `;
     

    let button = document.createElement("button");
    button.innerText = "More Info";
    button.className = "bg-blue-500 text-white px-2 py-1 rounded mt-2";
    card.append(button);

    button.addEventListener("click", () => {
      showModal(item);
    });

    container.append(card);
  });
}

function showModal(item) {
  modal.style.display = "flex";
  modalContent.innerHTML = `
    <img class="ml-5 mt-2" src="./img.png" alt="">
    <h1 class="pt-10">${item.Title}</h1>
    <p>${item.movie_year}</p>
    <p>${item.Categories}</p>
    <p>${item.summary}</p>
    <p>${item.runtime}</p>
  `;
}

closeBtn.addEventListener("click", () => {
  modal.style.display = "none";
});

fetchBtn.addEventListener("click", renderPokemons);

function searchData() {
    let searchTerm = pokeName.value.toLowerCase()
    let filterData = free.filter(item => item && typeof item.Title === "string" && item.Title.toLowerCase().includes(searchTerm))

    renderPokemons(filterData)
}
searchData();
