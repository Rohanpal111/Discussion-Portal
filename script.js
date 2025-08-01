let arr = JSON.parse(localStorage.getItem("arr")) || [];
let responsesArray = JSON.parse(localStorage.getItem("responses")) || [];

let k = arr.length;
const ul = document.getElementById("ul");

// Show new question form
document.getElementById("bt1").addEventListener("click", () => {
  document.querySelector(".child1").style.display = "block";
  document.querySelector(".first").style.display = "block";
  document.querySelector(".second").style.display = "none";
});

// Submit new question
document.getElementById("bt2").addEventListener("click", () => {
  const subject = document.getElementById("free").value.trim();
  const question = document.getElementById("fire").value.trim();

  if (!subject || !question) {
    alert("Both subject and question are required");
    return;
  }

  const duplicate = arr.some(item => item.subject === subject && item.question === question);
  if (duplicate) {
    alert("Question already exists");
    return;
  }

  const obj = { id: k++, subject, question };
  arr.push(obj);
  localStorage.setItem("arr", JSON.stringify(arr));
  renderQuestion(obj);

  document.getElementById("free").value = "";
  document.getElementById("fire").value = "";
});

// Render question block
function renderQuestion(item) {
  const container = document.createElement("div");
  container.className = "pubj";
  container.innerHTML = `<h3>${item.subject}</h3><p>${item.question}</p>`;
  container.addEventListener("click", () => openQuestion(item));
  ul.appendChild(container);
}

// Open question view
function openQuestion(item) {
  document.querySelector(".first").style.display = "none";
  document.querySelector(".second").style.display = "block";
  document.querySelector(".child1").style.display = "block";

  document.getElementById("para1").innerText = item.subject;
  document.getElementById("para2").innerText = item.question;

  const ass = document.querySelector(".ass");
  ass.innerHTML = "";

    let matchedResponses = responsesArray.filter(function(r) {
      return r.subject === item.subject && r.question === item.question;
    });

    // Step 2: Show each matched response
    matchedResponses.forEach(function(r) {
      let div = document.createElement("div");
      div.className = "response";
      div.innerHTML = "<strong>" + r.name + "</strong><br>" + r.comment;
      ass.appendChild(div);
    });
}

// Submit new response
document.getElementById("bt3").addEventListener("click", () => {
  const name = document.getElementById("responseid").value.trim();
  const comment = document.getElementById("comment").value.trim();
  const subject = document.getElementById("para1").innerText;
  const question = document.getElementById("para2").innerText;

  if (!name || !comment) {
    alert("Both name and comment are required");
    return;
  }

  const response = { subject, question, name, comment };
  responsesArray.push(response);
  localStorage.setItem("responses", JSON.stringify(responsesArray));

  openQuestion({ subject, question }); // Refresh view

  document.getElementById("responseid").value = "";
  document.getElementById("comment").value = "";
});

// Resolve (delete) thread
document.getElementById("as0").addEventListener("click", () => {
  const subject = document.getElementById("para1").innerText;
  const question = document.getElementById("para2").innerText;

  arr = arr.filter(q => !(q.subject === subject && q.question === question));
  responsesArray = responsesArray.filter(r => !(r.subject === subject && r.question === question));
  localStorage.setItem("arr", JSON.stringify(arr));
  localStorage.setItem("responses", JSON.stringify(responsesArray));

  ul.innerHTML = "";
  arr.forEach(renderQuestion);

  document.querySelector(".first").style.display = "block";
  document.querySelector(".second").style.display = "none";
});

// Load saved questions on page load
window.onload = () => {
  arr.forEach(renderQuestion);
};
