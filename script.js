const images = {
  korean: "assets/images/korean.jpg",
  english: "assets/images/english.jpg",
  japanese: "assets/images/japanese.jpg"
};

// 이미지 미리 불러오기
const imageSources = Object.values(images);

Promise.all(
  imageSources.map(src => {
    return new Promise(resolve => {
      const img = new Image();
      img.onload = resolve;
      img.onerror = resolve;
      img.src = src;
    });
  })
).then(() => {
  document.getElementById("loading").classList.add("hidden");
  document.getElementById("main").classList.remove("hidden");
});

// 언어 전환
function changeLanguage(language) {
  const poster = document.getElementById("poster");

  poster.style.opacity = "0";

  setTimeout(() => {
    poster.src = images[language];
    poster.onload = () => {
      poster.style.opacity = "1";
    };
  }, 200);

  document.getElementById("language-options")
    .classList.remove("active");
}

// 언어 메뉴 열기 / 닫기
function toggleLanguage() {
  document.getElementById("language-options")
    .classList.toggle("active");
}
