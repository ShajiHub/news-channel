// Get the elements with class="column"



const element = document.getElementById("galleryContainer"); 
const cols = element.getElementsByClassName("columnGallery");
// document.getElementById("ccv1").innerHTML = cols.length;
// Declare a loop variable
var i = 0;
// Full-width images
function one() {
    
    for (i = 0; i < cols.length; i++) {
    cols[i].style.msFlex = "100%";  // IE10
    cols[i].style.flex ="100%";
  }
}


// Two images side by side
function two() {
    
  for (i = 0; i < cols.length; i++) {
    cols[i].style.msFlex = "50%";  // IE10
    cols[i].style.flex = "50%";
  }
}

// Four images side by side
function four() {
    // document.getElementById("ccv").innerHTML = cols.length;
  for (i = 0; i < cols.length; i++) {
    // alert("hello"+i);
    cols[i].style.msFlex = "25%";  // IE10
    cols[i].style.flex = "25%";
  }
}

// Add active class to the current button (highlight it)
var header = document.getElementById("myHeader");
var btns = header.getElementsByClassName("btngrid");
for (var i = 0; i < btns.length; i++) {
  btns[i].addEventListener("click", function() {
    var current = document.getElementsByClassName("active");
    current[0].className = current[0].className.replace(" active", "");
    this.className += " active";
  });
}

// document.getElementById("update_contact_button").onclick = function () {
//   location.href = "www.yoursite.com";
//   window.location='update_contact'
// };