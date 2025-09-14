//keeping a global index
let currentSlide = 0;

const nextButton = document.getElementsByClassName("next-arrow")[0];
const previButton = document.getElementsByClassName("previ-arrow")[0];

const frameDiv = document.getElementsByClassName("frame")[0];

const contentDiv = document.getElementsByClassName("content")[0];
const imageelements = document.getElementsByClassName("cara-img");
const imgWidth = imageelements[0].getBoundingClientRect().width;

const naviCircles = Array.from(document.getElementsByClassName("navi-circle"));

const slideCount = imageelements.length;

function moveSlide(slideIndex) {
  contentDiv.style.transform = `translateX(-${imgWidth * slideIndex}px)`;
  const activeDot = document.querySelector(".navi-circle.active-dot");
  if (activeDot) activeDot.classList.remove("active-dot");
  naviCircles[slideIndex].classList.add("active-dot");
}

nextButton.addEventListener("click", () => {
  console.log("clikced");
  currentSlide++;
  if (currentSlide >= slideCount) currentSlide = 0;
  moveSlide(currentSlide);
});

previButton.addEventListener("click", () => {
  currentSlide--;
  if (currentSlide < 0) currentSlide = slideCount - 1;
  moveSlide(currentSlide);
});

naviCircles.forEach((element, index) => {
  element.addEventListener("click", () => {
    moveSlide(index);
  });
});
