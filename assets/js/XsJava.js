var height = window.innerHeight;
var width = window.innerWidth;

window.addEventListener("resize", function (event) {
  var height = window.innerHeight;
  var width = window.innerWidth;
});

function spanDiv(divName) {
  for (var i = 0; i < width; i++) {
    var div = document.getElementById(divName);
    var p = document.createElement("p");
    p.style.color = "black";
    p.textContent = "I was appended to the div";
    div.appendChild(p);
  }
}

function jumpScare() {
  var element = document.querySelector("#BigImg");

  setTimeout(function scare() {
    if (element.matches(":hover")) {
      bigImgId = document.getElementById("BigImg");
      realBigImgId = document.getElementById("realBig");
      bigImgId.style.display = "none";
      realBigImgId.style.display = "block";
    }
  }, 3500);
}

function revertJumpScare() {
  bigImgId = document.getElementById("BigImg");
  realBigImgId = document.getElementById("realBig");
  bigImgId.style.display = "block";
  realBigImgId.style.display = "none";
}

function checkSearch() {
  var stAcc = document.getElementById("StAcc");
  var AssAcc = document.getElementById("AssAcc");
  var StaffAcc = document.getElementById("StaffAcc");
  var SubJob = document.getElementById("SubJob");

  var StandardTool = document.getElementsByClassName("StandardTool");
  var AssistedTool = document.getElementsByClassName("AssistedTool");
  var StaffTool = document.getElementsByClassName("StaffTool");
  var JobTool = document.getElementsByClassName("JobTool");

  if (
    stAcc.checked == false &&
    StaffAcc.checked == false &&
    AssAcc.checked == false &&
    SubJob.checked == false
  ) {
    for (var i = 0; i < StandardTool.length; i++) {
      StandardTool[i].style.display = "block";
    }
    for (var i = 0; i < AssistedTool.length; i++) {
      AssistedTool[i].style.display = "block";
    }
    for (var i = 0; i < StaffTool.length; i++) {
      StaffTool[i].style.display = "block";
    }
    for (var i = 0; i < JobTool.length; i++) {
      JobTool[i].style.display = "block";
    }
  } else {
    if (stAcc.checked == false) {
      for (var i = 0; i < StandardTool.length; i++) {
        StandardTool[i].style.display = "none";
      }
    } else {
      for (var i = 0; i < StandardTool.length; i++) {
        StandardTool[i].style.display = "block";
      }
    }
    if (AssAcc.checked == false) {
      for (var i = 0; i < AssistedTool.length; i++) {
        AssistedTool[i].style.display = "none";
      }
    } else {
      for (var i = 0; i < AssistedTool.length; i++) {
        AssistedTool[i].style.display = "block";
      }
    }
    if (StaffAcc.checked == false) {
      for (var i = 0; i < StaffTool.length; i++) {
        StaffTool[i].style.display = "none";
      }
    } else {
      for (var i = 0; i < StaffTool.length; i++) {
        StaffTool[i].style.display = "block";
      }
    }
    if (SubJob.checked == false) {
      for (var i = 0; i < JobTool.length; i++) {
        JobTool[i].style.display = "none";
      }
    } else {
      for (var i = 0; i < JobTool.length; i++) {
        JobTool[i].style.display = "block";
      }
    }
  }

  /*Maybe add a section where it counts every 4 items and creates new row div*/
}

function resetBtn() {
  /*const checkBoxes = document.getElementsByClassName("chkBX");*/
  var allInputs = $(":input");

  for (var i = 0; i < allInputs.length; i++) {
    if (allInputs[i].checked) {
      allInputs[i].checked = false;
    }
  }
  checkSearch();
  btnSelected();
}

document.querySelectorAll(".category-checkbox").forEach((checkbox) => {
  checkbox.addEventListener("change", filterDivs);
});

function filterDivs() {
  checkedCategories = Array.from(
    document.querySelectorAll(".category-checkbox:checked")
  ).map((checkbox) => checkbox.value);

  const divs = document.querySelectorAll(".catDiv");

  divs.forEach((div) => {
    const divCategories = div.getAttribute("data-categories").split(" ");

    // Check if at least one category in div matches any checked category
    if (
      checkedCategories.some((category) => divCategories.includes(category))
    ) {
      div.style.display = "block"; // Show the div
    } else {
      div.style.display = "none"; // Hide the div
    }
  });
}

/*Calendar*/
//Remove old events
const today = new Date();
const formattedDate = today.toISOString().split("T")[0].replace(/-/g, ""); //YYYYMMDD
var x = document.getElementsByClassName("expDate");

for (n = 0; n < x.length; n++) {
  if (x[n].getAttribute("value") < formattedDate) {
    x[n].style.display = "none";
  }
}
