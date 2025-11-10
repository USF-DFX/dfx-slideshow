let slideIndex = 1;
showSlides(slideIndex);

//Remove old events
const today = new Date();
const formattedDate = today.toISOString().split("T")[0].replace(/-/g, ""); //YYYYMMDD
var x = document.getElementsByClassName("expDate");

for (n = 0; n < x.length; n++) {
  if (x[n].getAttribute("value") < formattedDate) {
    x[n].style.display = "none";
  }
}

function testClick() {
  alert(formattedDate + ", " + x[0].getAttribute("value"));
  var txtHolder = document.getElementById("chng-txt");
  var pgTxt = document.getElementById("pgTitle");
  var eventTxt = document.getElementById("eventTitle");

  alert(txtHolder.innerHTML);
  txtHolder.innerHTML = pgTxt.innerHTML;
}

// Next/previous controls
function plusSlides(n) {
  showSlides((slideIndex += n));
}

// Thumbnail image controls
function currentSlide(n) {
  showSlides((slideIndex = n));
}

function showSlides(n) {
  let i;
  let slides = document.getElementsByClassName("ssPreview");
  let dots = document.getElementsByClassName("dot");
  if (n > slides.length) {
    slideIndex = 1;
  }
  if (n < 1) {
    slideIndex = slides.length;
  }
  for (i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }
  for (i = 0; i < dots.length; i++) {
    dots[i].className = dots[i].className.replace(" active", "");
  }
  slides[slideIndex - 1].style.display = "block";
  dots[slideIndex - 1].className += " active";
}
