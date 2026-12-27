document.addEventListener("DOMContentLoaded", function () {

  // GET ELEMENTS
  const pages = document.querySelectorAll(".page");

  const music = document.getElementById("bgMusic");
  const musicToggle = document.getElementById("musicToggle");

  const video = document.getElementById("memoryVideo");

  const openSurprise = document.getElementById("openSurprise");

  const envelope = document.getElementById("envelope");
  const slider = document.getElementById("openSlider");
  const sliderRow = document.getElementById("sliderRow");
  const letterContent = document.getElementById("letterContent");
  const slideInstruction = document.getElementById("slideInstruction");
  const readAgain = document.getElementById("readAgain");

  const numberRain = document.getElementById("numberRain");


  // PAGE NAVIGATION
  let currentPage = 1;

  function goToPage(pageNumber) {

    if (pageNumber < 1 || pageNumber > pages.length) {
      return;
    }

    // If leaving the video page, stop video and restore music if needed
    if (currentPage === 4 && pageNumber !== 4) {

      if (!video.paused && !video.ended) {
        video.pause();
      }

      if (musicWasPlaying) {
        playMusic();
      }

      musicWasPlaying = false;
    }

    pages.forEach(function (page) {
      page.classList.remove("active");
    });

    const nextPage = document.getElementById("page" + pageNumber);

    if (nextPage) {
      nextPage.classList.add("active");
      currentPage = pageNumber;
    }

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }


  // ALL BACK AND NEXT BUTTONS
  document.querySelectorAll("[data-target]").forEach(function (button) {

    button.addEventListener("click", function () {

      const target = Number(button.dataset.target);

      goToPage(target);

    });

  });


  // OPEN FIRST PAGE
  openSurprise.addEventListener("click", function () {

    playMusic();

    goToPage(2);

  });


  // MUSIC CONTROL
  let musicWasPlaying = false;

  music.volume = 0.45;

  function playMusic() {

    music.play()
      .then(function () {
        musicToggle.textContent = "♫ MUSIC ON";
      })
      .catch(function () {
        musicToggle.textContent = "♫ TAP FOR MUSIC";
      });

  }


  musicToggle.addEventListener("click", function () {

    if (music.paused) {

      playMusic();

    } else {

      music.pause();
      musicToggle.textContent = "♫ MUSIC OFF";

    }

  });


  // ENVELOPE SLIDER
  let letterOpened = false;

  slider.addEventListener("input", function () {

    if (Number(slider.value) >= 96 && !letterOpened) {

      letterOpened = true;

      envelope.classList.add("open");

      slideInstruction.textContent = "YOUR LETTER IS OPEN ♡";

      sliderRow.style.opacity = "0";
      sliderRow.style.pointerEvents = "none";

      setTimeout(function () {

        letterContent.classList.add("show");

        readAgain.style.display = "block";

      }, 850);

    }

  });


  // READ LETTER AGAIN
  readAgain.addEventListener("click", function () {

    letterOpened = false;

    slider.value = 0;

    envelope.classList.remove("open");

    letterContent.classList.remove("show");

    readAgain.style.display = "none";

    sliderRow.style.opacity = "1";
    sliderRow.style.pointerEvents = "auto";

    slideInstruction.textContent = "SLIDE TO OPEN";

  });


  // VIDEO AND BACKGROUND MUSIC
  video.addEventListener("play", function () {

    musicWasPlaying = !music.paused;

    if (!music.paused) {
      music.pause();
      musicToggle.textContent = "♫ MUSIC OFF";
    }

  });


  // Resume music when the video finishes
  video.addEventListener("ended", function () {

    if (musicWasPlaying) {
      playMusic();
    }

    musicWasPlaying = false;

  });


  // FALLING NUMBER ANIMATION
  const numbers = ["17261", "0708", "520", "1314"];

  for (let i = 0; i < 24; i++) {

    const number = document.createElement("span");

    number.className = "falling-number";

    number.textContent = numbers[
      Math.floor(Math.random() * numbers.length)
    ];

    number.style.left = Math.random() * 100 + "%";

    number.style.animationDuration =
      (7 + Math.random() * 9) + "s";

    number.style.animationDelay =
      (-Math.random() * 12) + "s";

    numberRain.appendChild(number);

  }


  // TRY AUTOPLAY
  // Some browsers block autoplay until the user interacts.
  music.play()
    .then(function () {
      musicToggle.textContent = "♫ MUSIC ON";
    })
    .catch(function () {
      musicToggle.textContent = "♫ TAP FOR MUSIC";
    });


});
