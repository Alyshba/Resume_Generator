let skills = [];
let educationList = [];

function addSkill() {
    let input = document.getElementById("skill");
    let value = input.value;

    if (value === "") return;

    skills.push(value);

    let li = document.createElement("li");
    li.innerText = value;
    document.getElementById("skillL").appendChild(li);

    input.value = "";
}

function addEducation() {
    let edu = document.getElementById("edu").value;
    let start = document.getElementById("startD").value;
    let end = document.getElementById("endD").value;

    if (edu === "") return;

    let fullEdu = edu + " (" + start + " - " + end + ")";
    educationList.push(fullEdu);

    let li = document.createElement("li");
    li.innerText = fullEdu;
    document.getElementById("eduL").appendChild(li);

    document.getElementById("edu").value = "";
}

function saveData() {
    localStorage.setItem("fname", document.getElementById("fname").value);
    localStorage.setItem("lname", document.getElementById("lname").value);
    localStorage.setItem("profession", document.getElementById("profession").value);
    localStorage.setItem("phone", document.getElementById("phone").value);
    localStorage.setItem("email", document.getElementById("email").value);
    localStorage.setItem("address", document.getElementById("address").value);
    localStorage.setItem("work", document.getElementById("work").value);

    localStorage.setItem("skills", JSON.stringify(skills));
    localStorage.setItem("educationList", JSON.stringify(educationList));
}