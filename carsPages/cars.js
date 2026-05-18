window.addEventListener("scroll", () => {
  const nav = document.querySelector(".nav-bar-of-cas");
  if (window.scrollY > 50) {
    nav.classList.add("header-nav-main-div-scrolled");
  } else {
    nav.classList.remove("header-nav-main-div-scrolled");
  }
});

fetch("cars.json")
  .then((res) => res.json())
  .then((data) => {
    allCarsData = data.cars;
    renderCards(allCarsData);
  })
  .catch((err) => console.log(err));

let CarsCards = document.getElementById("cars-cards");
let allCarsData = [];

const filterDiv = document.querySelector(".filter-div");
const filterControls = document.querySelectorAll(
  ".filert-brand, .filert-select, .filter-rang",
);

filterControls.forEach((el) => (el.style.display = "none"));

filterDiv.style.cursor = "pointer";
filterDiv.addEventListener("click", () => {
  const isHidden = filterControls[0].style.display === "none";
  filterControls.forEach((el) => {
    el.style.display = isHidden ? "flex" : "none";
  });
  filterDiv.querySelector("p").innerText = isHidden ? "FILTER ✕" : "FILTER →";
});

// price string to number
function parsePrice(priceStr) {
  const str = priceStr.replace(/₹|,|\s/g, "");
  if (str.includes("Crore")) return parseFloat(str) * 10000000;
  if (str.includes("Lakh")) return parseFloat(str) * 100000;
  return parseFloat(str);
}

function formatPriceLabel(val) {
  if (val >= 10000000) return "₹" + (val / 10000000).toFixed(2) + " Cr";
  if (val >= 100000) return "₹" + (val / 100000).toFixed(2) + " L";
  return "₹" + val;
}

function renderCards(carsData) {
  CarsCards.innerHTML = "";
  if (carsData.length === 0) {
    CarsCards.innerHTML = `<p style="color:white; text-align:center; padding:40px; width:100%;">No cars found matching your filters.</p>`;
    return;
  }
  carsData.forEach((cv) => {
    CarsCards.innerHTML += `
      <div class="img-card-div">
        <div class="image-div">
          <img src=${cv.image} class="allImages" />
        </div>
        <div class="image-info-div">
          <div class="img-info-text1">
            <h3>${cv.brand}</h3>
            <span class="Get-it">GET IT</span>
          </div>
          <div class="img-info-text2">
            <h5>${cv.name}</h5>
            <h5>${cv.type}</h5>
            <p>${cv.price}</p>
          </div>
        </div>
      </div>
    `;
  });
}

function applyFilters() {
  const brandInput = document
    .querySelector(".filert-brand input")
    .value.trim()
    .toLowerCase();
  const modelSelect = document.querySelector(".filert-select select").value;
  const maxPrice = parseInt(document.getElementById("rangeInput").value);

  const filtered = allCarsData.filter((car) => {
    const matchBrand =
      brandInput === "" || car.brand.toLowerCase().includes(brandInput);
    const matchModel =
      modelSelect === "MODELS" ||
      car.type.toUpperCase() === modelSelect.toUpperCase();
    const matchPrice = parsePrice(car.price) <= maxPrice;
    return matchBrand && matchModel && matchPrice;
  });

  renderCards(filtered);
}

// range  input setup
const rangeInput = document.querySelector(".filter-rang input");
rangeInput.setAttribute("id", "rangeInput");
rangeInput.removeAttribute("onchange");
rangeInput.value = 54000000;
document.getElementById("speedValue").innerText = formatPriceLabel(54000000);

rangeInput.addEventListener("input", function () {
  document.getElementById("speedValue").innerText = formatPriceLabel(
    parseInt(this.value),
  );
  applyFilters();
});

document
  .querySelector(".filert-brand input")
  .addEventListener("input", applyFilters);
document
  .querySelector(".filert-select select")
  .addEventListener("change", applyFilters);
