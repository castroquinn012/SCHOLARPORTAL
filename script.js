function enterPortal(){
    window.location.href = "main.html";
}

function enterPortal(){
    window.location.href = "main.html";
}

function showSection(sectionId){
    let sections = document.querySelectorAll(".section");
    sections.forEach(function(section){
        section.classList.remove("active-section");
    });

    document.getElementById(sectionId).classList.add("active-section");
}

function toggleTranscript(){
    let box = document.getElementById("transcriptBox");

    if(box.style.display === "block"){
        box.style.display = "none";
    }else{
        box.style.display = "block";
    }
}

let totalUnits = 0;
let totalFees = 0;

function addCourse(courseName, units){
    let semesterList = document.getElementById("semesterList");

    if(semesterList.innerHTML.includes("No courses added yet.")){
        semesterList.innerHTML = "";
    }

    let item = document.createElement("p");
    item.textContent = courseName + " — " + units + " units";
    semesterList.appendChild(item);

    totalUnits += units;
    totalFees += units * 1500;

    document.getElementById("totalUnits").textContent = totalUnits;
    document.getElementById("totalFees").textContent = totalFees;

    showSection("register");
}

function payFees(){
    let feeMessage = document.getElementById("feeMessage");
    feeMessage.style.display = "block";
    feeMessage.innerHTML = "Fees paid successfully. You can now review your transcript.";
}