/* SCROLL REVEAL */

const sections = document.querySelectorAll(".section");

const observer = new IntersectionObserver((entries)=>{

  entries.forEach((entry,index)=>{

    if(entry.isIntersecting){

      setTimeout(()=>{

        entry.target.classList.add("show");

      }, index * 150);

    }

  });

},{ threshold:0.2 });


sections.forEach(section=>{
  observer.observe(section);
});


/* TYPING EFFECT */

const text = "Vineeth Krishnan";
let index = 0;

const typingElement = document.getElementById("typing");

function typeEffect(){

    if(index < text.length){

        typingElement.innerHTML += text.charAt(index);
        index++;

        setTimeout(typeEffect,120);

    }else{

        setTimeout(()=>{
            typingElement.innerHTML="";
            index=0;
            typeEffect();
        },2000);

    }
}

typeEffect();
