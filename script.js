// 1.Get the parts of the page we want to control

const pictures = document.querySelectorAll(".place"); // all the tourist pictures
const lightbox =document.getElementById("lightbox"); // the big picture box
const lightboxImg =document.getElementById("lightbox-img");
const lightboxcaption =document.getElementById("lightbox-caption");
const nextBtn =document.getElementById("next-btn");
const closeBtn =document.getElementById("close-btn");
const topBtn =document.getElementById("top-btn");

// Remember which picture is showing (0 =the first one)
let current =0;

// 2.Show a picture in the big box
function showPicture(index) {
    current =index;
    lightboxImg.src = pictures[index].src;
    lightboxImg.alt = pictures[index].alt;

    //The caption is the figcaption that comes right after the picture
    lightboxcaption.textContent = pictures[index].nextElementSibling.textContent;

    lightbox.hidden =false; // make the box visible

}

//3. Click a picture to enlarge it

pictures.forEach(function(picture,index) {
    picture.addEventListener("click", function(){
        showPicture(index);
    });
});


//4. Next button:go to the next piture,then start again at the first

nextBtn.addEventListener("click",function(){
    showPicture((current+1)% pictures.length);
});

// 5.Close button (clicking the dark background also closes it)

closeBtn.addEventListener("click", function (){
    lightbox.hidden = true;
});

lightbox.addEventListener("click", function (event){
    if (event.target=== lightbox){
        lightbox.hidden = true;
    }
});


// 6. Back to top button: only show it after the scrolling down a bit

window.addEventListener("scroll", function(){
    topBtn.hidden = window.scrollY < 300;
});

topBtn.addEventListener("click",function(){
    window.scrollTo({top:0,behavior: "smooth"});
});
