const images = document.querySelectorAll("img");

images.forEach(img => {
  img.setAttribute("tabindex", "0");

  img.addEventListener("focus", () => upDate(img));
  img.addEventListener("blur", unDo);
});

function upDate(previewPic) {
  const box = document.getElementById('image');
  box.innerHTML = previewPic.alt;
  box.style.backgroundImage = "url('" + previewPic.src + "')";
  box.style.backgroundSize = "cover";
}

function unDo() {
  const box = document.getElementById('image');
  box.innerHTML = "Hover over use tab  the images below to see this pasta's ingredients.";
  box.style.backgroundImage = "url('IMG-20251207-WA0007.jpg')";
}
