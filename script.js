document.addEventListener("DOMContentLoaded",function(){
  var hamb=document.getElementById("hamb");
  var menu=document.querySelector(".menu");
  if(hamb){
    hamb.addEventListener("click",function(){
      var links=document.querySelectorAll(".menu a");
      links.forEach(function(a){if(a.style.display==="inline-block")a.style.display="";else a.style.display="inline-block"});
    });
  }
  window.addEventListener("scroll",function(){
    var nav=document.querySelector(".nav");
    if(window.scrollY>40)nav.style.boxShadow="0 14px 40px rgba(2,6,20,0.7)";else nav.style.boxShadow="";
    reveal();
  });
  setTimeout(function(){var hl=document.querySelector(".hero-left");var hr=document.querySelector(".hero-right");if(hl){hl.style.opacity=1;hl.style.transform="translateY(0)"}if(hr){hr.style.opacity=1;hr.style.transform="translateY(0)"}},420);
  var items=document.querySelectorAll(".work,.skill");
  function reveal(){items.forEach(function(it){var r=it.getBoundingClientRect();if(r.top<window.innerHeight-80){it.style.opacity=1;it.style.transform="translateY(0)";}})}
  reveal();
  var form=document.getElementById("contactForm");
  if(form){form.addEventListener("submit",function(e){e.preventDefault();var btn=form.querySelector("button[type=submit]");if(!btn){btn=document.createElement("button");btn.className="btn primary";btn.textContent="Sent";form.querySelector(".form-row").appendChild(btn);return}btn.disabled=true;btn.textContent="Sending...";setTimeout(function(){btn.textContent="Sent ✓";btn.disabled=false;},900);});}
});
