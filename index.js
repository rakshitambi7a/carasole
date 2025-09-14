class Slider {
  constructor() {
    this.currentSlide = 0;

    this.nextButton = document.getElementsByClassName("next-arrow")[0];
    this.previButton = document.getElementsByClassName("previ-arrow")[0];

    this.frameDiv = document.getElementsByClassName("frame")[0];

    this.contentDiv = document.getElementsByClassName("content")[0];
    this.imageelements = document.getElementsByClassName("cara-img");
    this.imgWidth =
      this.imageelements.length > 0
        ? this.imageelements[0].getBoundingClientRect().width
        : 0;

    this.naviCircles = Array.from(
      document.getElementsByClassName("navi-circle")
    );

    this.slideCount = this.imageelements.length;

    this.autoplayInterval = null;
    this.init();
  }
  init() {
    this.nextButton.addEventListener("click", () => {
      this.currentSlide++;
      if (this.currentSlide >= this.slideCount) this.currentSlide = 0;
      this.moveSlide(this.currentSlide);

      this.frameDiv.addEventListener("mouseover", () => {
        stopautoplay();
      });
      this.naviCircles.forEach((element, index) => {
        element.addEventListener("click", () => {
          this.moveSlide(index);
        });
      });

      this.frameDiv.addEventListener("mouseleave", () => {
        startautoplay();
      });
    });

    this.previButton.addEventListener("click", () => {
      this.currentSlide--;
      if (this.currentSlide < 0) this.currentSlide = this.slideCount - 1;
      this.moveSlide(this.currentSlide);
    });
    this.startautoplay();
  }

  moveSlide(slideIndex) {
    this.contentDiv.style.transform = `translateX(-${
      this.imgWidth * slideIndex
    }px)`;
    this.updatedots(slideIndex);
  }
  updatedots(slideIndex) {
    const activeDot = document.querySelector(".navi-circle.active-dot");
    if (activeDot) activeDot.classList.remove("active-dot");
    this.naviCircles[slideIndex].classList.add("active-dot");
  }

  // Start autoplay

  startautoplay() {
    if (!this.autoplayInterval) {
      this.autoplayInterval = setInterval(() => {
        this.currentSlide++;
        if (this.currentSlide >= this.slideCount) this.currentSlide = 0;
        this.moveSlide(this.currentSlide);
      }, 3000);
    }
  }

  stopautoplay() {
    if (this.autoplayInterval) {
      clearInterval(this.autoplayInterval);
      this.autoplayInterval = null;
    }
  }
}

document.addEventListener("DOMContentLoaded", () => {
  new Slider();
});
