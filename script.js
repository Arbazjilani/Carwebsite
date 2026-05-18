window.addEventListener("scroll", () => {
  const nav = document.querySelector(".header-nav-main-div");
  if (window.scrollY > 50) {
    nav.classList.add("header-nav-main-div-scrolled");
  } else {
    nav.classList.remove("header-nav-main-div-scrolled");
  }
});

const right = document.querySelector(".right-shift");
const left = document.querySelector(".left-shift");
const Slide = document.querySelector(".main-img-div");
const texts = document.querySelectorAll(".img-text");

let count = 0;

function showAnimation() {
  for (let i = 0; i < texts.length; i++) {
    let text = texts[i];

    text.classList.remove("animate-img-text");

    // restart animation
    void text.offsetWidth;

    text.classList.add("animate-img-text");
  }
}

right.addEventListener("click", () => {
  console.log("clicked");
  count++;

  if (count > 2) {
    count = 2;
  }

  Slide.style.transform = `translateX(-${count * 100}vw)`;
  showAnimation();
});

left.addEventListener("click", () => {
  console.log("clicked");
  count--;
  if (count < 0) {
    count = 0;
  }
  Slide.style.transform = `translateX(-${count * 100}vw`;
  showAnimation();
});

const imageData = [
  {
    image1: `./assets/logos/aston-martin-logo.png`,
    image2: `./assets/logos/audi-logo.png`,
  },
  {
    image1: `./assets/logos/bentley-logo.png`,
    image2: `./assets/logos/bmw-logo.png`,
  },
  {
    image1: `./assets/logos/byd-logo.png`,
    image2: `./assets/logos/ferrari-logo.png`,
  },

  {
    image1: `./assets/logos/ford-mustang-logo.png`,
    image2: `./assets/logos/honda-logo.png`,
  },
  {
    image1: `./assets/logos/hyundai-logo.png`,
    image2: `./assets/logos/jeep-logo.png`,
  },

  {
    image1: `./assets/logos/kia-logo.png`,
    image2: `./assets/logos/lamborghini-logo.png`,
  },
  {
    image1: `./assets/logos/land-rover-logo.png`,
    image2: `./assets/logos/lexus-logo.png`,
  },
  {
    image1: `./assets/logos/mahindra-logo.png`,
    image2: `./assets/logos/maserati-logo.png`,
  },
  {
    image1: `./assets/logos/mercedes-benz-logo.png`,
    image2: `./assets/logos/mg-logo.png`,
  },
  {
    image1: `./assets/logos/mini-logo.png`,
    image2: `./assets/logos/porsche-logo.png`,
  },
  {
    image1: `./assets/logos/skoda-logo.png`,
    image2: `./assets/logos/suzuki-logo.png`,
  },
  {
    image1: `./assets/logos/tata-logo.png`,
    image2: `./assets/logos/toyota-logo.png`,
  },
  {
    image1: `./assets/logos/volkswagen-logo.png`,
    image2: `./assets/logos/volvo-logo.png`,
  },
];

imageData.forEach((ele) => {
  document.getElementById("scroller").innerHTML += `<div class="logo-cards">
          <a href=""><img src=${ele.image1} class="logo-img"/></a>
          <a href=""><img src=${ele.image2} class="logo-img"/></a>
        </div>`;
});
imageData.forEach((ele) => {
  document.getElementById("scroller").innerHTML += `<div class="logo-cards">
          <a href=""><img src=${ele.image1} class="logo-img"/></a>
          <a href=""><img src=${ele.image2} class="logo-img"/></a>
        </div>`;
});

let card1 = document.getElementById("servNumOne");
let card2 = document.getElementById("srevNumTwo");
let card3 = document.getElementById("servNumThree");

let services = document.getElementById("services");
let started = false;

window.addEventListener("scroll", () => {
  let scrollValue = window.scrollY;

  let sectionTop = services.offsetTop;

  if (scrollValue > sectionTop - 550 && started == false) {
    started = true;

    let num1 = 0;
    let num2 = 0;
    let num3 = 0;

    let counter = setInterval(function () {
      num1 += 7;
      num2 += 3;
      num3 += 5;

      if (num1 >= 2100) {
        num1 = 2100;
      }

      if (num2 >= 800) {
        num2 = 800;
      }

      if (num3 >= 1300) {
        num3 = 1300;
      }

      card1.innerText = num1 + " +";
      card2.innerText = num2 + " +";
      card3.innerText = num3 + " +";

      if (num1 == 2100 && num2 == 800 && num3 == 1300) {
        clearInterval(counter);
      }
    }, 20);
  }
});

function checkEmail() {
  let email = document.getElementById("emailInput").value;

  if (email == "") {
    alert("Please enter your email.");
  } else if (email.includes("@") == false) {
    alert("Email must contain @");
  } else if (email.includes(".") == false) {
    alert("Email must contain .com");
  } else {
    document.getElementById("myPopup").style.display = "block";
  }
}

function closePopup() {
  document.getElementById("myPopup").style.display = "none";
}
