function openLightBox(imageSrc) {
    const lightbox = document.getElementById("lightbox");
    const img = document.getElementById("lightBoxImage");
    img.src = imageSrc;
    lightbox.style.display = "flex";
}

function closeLightBox() {
    document.getElementById("lightbox").style.display = "none";
}
