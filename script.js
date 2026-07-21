const images = document.querySelectorAll(".gallery img");
const cards = document.querySelectorAll(".gallery .card");

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");

let current = 0;

function openLightbox(index){
    current = index;
    lightbox.style.display = "flex";
    lightboxImg.src = images[current].src;
}

function closeLightbox(){
    lightbox.style.display = "none";
}

function changeImage(step){

    current += step;

    if(current < 0)
        current = images.length - 1;

    if(current >= images.length)
        current = 0;

    lightboxImg.src = images[current].src;
}

function filterSelection(category){

    cards.forEach(card => {

        if(category === "all"){
            card.style.display = "flex";
        }
        else if(card.classList.contains(category)){
            card.style.display = "flex";
        }
        else{
            card.style.display = "none";
        }

    });

}
// Keyboard Controls
document.addEventListener("keydown", function(event){

    // Only work when lightbox is open
    if(lightbox.style.display === "flex"){

        if(event.key === "ArrowRight"){
            changeImage(1);
        }

        else if(event.key === "ArrowLeft"){
            changeImage(-1);
        }

        else if(event.key === "Escape"){
            closeLightbox();
        }

    }

});