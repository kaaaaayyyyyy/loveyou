// ===============================
// PINDAH HALAMAN
// ===============================

const pages = document.querySelectorAll(".page");


function showPage(id){

    pages.forEach(page=>{

        page.classList.remove("active");

    });


    const target = document.getElementById(id);

    if(target){

        target.classList.add("active");

    }


    // Musik
    if(id !== "music"){

        pauseMusic();

    }

}



function openWebsite(){

    showPage("menu");

}



function backMenu(){

    showPage("menu");

}



// ===============================
// SLIDESHOW FOTO
// ===============================

const slides = document.querySelectorAll(".slide");

const dots = document.querySelectorAll(".dot");

const nextBtn = document.querySelector(".next");

const prevBtn = document.querySelector(".prev");


let current = 0;



function showSlide(index){


    slides.forEach(slide=>{

        slide.classList.remove("active");

    });



    dots.forEach(dot=>{

        dot.classList.remove("active");

    });



    if(slides[index]){

        slides[index].classList.add("active");

    }



    if(dots[index]){

        dots[index].classList.add("active");

    }



}



function nextSlide(){


    current++;


    if(current >= slides.length){

        current = 0;

    }


    showSlide(current);

}



function prevSlide(){


    current--;


    if(current < 0){

        current = slides.length - 1;

    }


    showSlide(current);

}



if(nextBtn){

    nextBtn.addEventListener("click",nextSlide);

}



if(prevBtn){

    prevBtn.addEventListener("click",prevSlide);

}



// Klik dot

dots.forEach((dot,index)=>{


    dot.addEventListener("click",()=>{


        current = index;


        showSlide(current);


    });


});



// Auto slide

if(slides.length > 0){

    setInterval(()=>{

        nextSlide();

    },4000);

}



// ===============================
// SWIPE FOTO HP
// ===============================

let startX = 0;


const slider = document.querySelector(".slider");


if(slider){


    slider.addEventListener("touchstart",(e)=>{


        startX = e.touches[0].clientX;


    });



    slider.addEventListener("touchend",(e)=>{


        let endX = e.changedTouches[0].clientX;



        if(startX - endX > 50){

            nextSlide();

        }



        if(endX - startX > 50){

            prevSlide();

        }


    });


}



// ===============================
// HATI BERJATUHAN
// ===============================

const hearts = document.getElementById("hearts");



function createHeart(){


    if(!hearts) return;



    const heart = document.createElement("div");



    heart.className = "heart";


    heart.innerHTML = "❤";



    heart.style.left = Math.random()*100 + "%";



    heart.style.fontSize =
    (15 + Math.random()*25) + "px";



    heart.style.animationDuration =
    (3 + Math.random()*5) + "s";



    heart.style.opacity =
    Math.random();



    hearts.appendChild(heart);



    setTimeout(()=>{

        heart.remove();

    },8000);


}



setInterval(createHeart,300);



// ===============================
// MUSIC
// ===============================

const song = document.getElementById("song");



function playMusic(){


    if(song){

        song.play().catch(()=>{

            console.log(
            "Klik tombol play untuk memulai musik"
            );

        });

    }


}



function pauseMusic(){


    if(song){

        song.pause();

    }


}



// Saat halaman lagu dibuka

const musicButton = document.querySelector(
    '[onclick="showPage(\'music\')"]'
);



if(musicButton){


    musicButton.addEventListener("click",()=>{


        setTimeout(()=>{

            playMusic();

        },500);


    });


}



// ===============================
// KEYBOARD GALERI
// ===============================

document.addEventListener("keydown",(e)=>{


    const gallery =
    document.getElementById("gallery");



    if(
        gallery &&
        gallery.classList.contains("active")
    ){



        if(e.key === "ArrowRight"){

            nextSlide();

        }



        if(e.key === "ArrowLeft"){

            prevSlide();

        }


    }


});



// ===============================
// LOAD AWAL
// ===============================

showSlide(0);