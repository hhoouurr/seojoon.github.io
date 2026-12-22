
/* =========================
   IMAGE SETTINGS
========================= */

const images = {
  v01: {
    korean: "assets/images/korean.png",
    english: "assets/images/english.png",
    japanese: "assets/images/japanese.png"
  },

  v02: {
    korean: "assets/images/korean_v02.png",
    english: "assets/images/english_v02.png",
    japanese: "assets/images/japanese_v02.png"
  }
};

// 최초 화면 설정
let currentVersion = "v02";
let currentLanguage = "korean";

// 로딩 최소 시간 (3초)
const MIN_LOADING_TIME = 3000;


/* =========================
   IMAGE LOADING
========================= */

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();

    img.onload = () => resolve(img);
    img.onerror = () => reject(
      new Error("이미지를 불러오지 못했습니다: " + src)
    );

    img.src = src;
  });
}

// 첫 화면 로딩
async function initialize() {
  const startTime = Date.now();

  try {
    // 최초 한국어 V01 이미지 준비
    await loadImage(images.v02.korean);

    // 최소 3초 로딩 유지
    const elapsed = Date.now() - startTime;
    const remaining = Math.max(
      0,
      MIN_LOADING_TIME - elapsed
    );

    await new Promise(resolve =>
      setTimeout(resolve, remaining)
    );

    document.getElementById("loading")
      .classList.add("hidden");

    document.getElementById("main")
      .classList.remove("hidden");

  } catch (error) {
    console.error(error);
    document.querySelector(".loading-text").textContent =
      "이미지를 불러오지 못했습니다.";
  }
}

initialize();


/* =========================
   POSTER CHANGE
========================= */

async function updatePoster() {
  const poster = document.getElementById("poster");

  const imagePath =
    images[currentVersion][currentLanguage];

  poster.style.opacity = "0";

  try {
    // 새 이미지가 준비된 뒤 교체
    await loadImage(imagePath);

    poster.src = imagePath;
    poster.style.opacity = "1";

  } catch (error) {
    console.error(error);
    poster.style.opacity = "1";
    alert("이미지를 불러오지 못했습니다.\n" + imagePath);
  }
}


/* =========================
   VERSION CHANGE
========================= */

function changeVersion(version) {
  if (!images[version]) return;

  currentVersion = version;

  // 선택된 버튼 표시
  document.querySelectorAll(".version-button")
    .forEach(button => {
      button.classList.toggle(
        "active",
        button.dataset.version === version
      );
    });

  // 현재 언어에 맞는 버전 이미지 표시
  updatePoster();
}


/* =========================
   LANGUAGE CHANGE
========================= */

function changeLanguage(language) {
  if (!images[currentVersion][language]) return;

  currentLanguage = language;

  updatePoster();

  document.getElementById("language-options")
    .classList.remove("active");
}


/* =========================
   LANGUAGE MENU
========================= */

function toggleLanguage() {
  document.getElementById("language-options")
    .classList.toggle("active");
}
