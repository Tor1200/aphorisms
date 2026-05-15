let ndex = -1;
let currQuestion = 0;
let compStr = "";
let gamemode = false;
let currAnswer = "";

const processInput = () => {
  currAnswer = document.getElementById("txtin").value;
};

const display = () => {
  do {
    ndex = Math.floor(Math.random() * aphs.length);
  } while (
    aphs[ndex].shown ||
    (aphs[ndex].aph === compStr && currQuestion !== aphs.length)
  );
  document.getElementsByClassName("radios")[0].textContent = "";
  document.getElementsByClassName("radios")[0].style.display = gamemode
    ? "flex"
    : "none";
  document.getElementById("banner").textContent = "დაასრულე აფორიზმი";
  document.getElementById("ending").style.display = gamemode ? "none" : "block";
  document.querySelectorAll("h1").forEach((val) => {
    val.style.color = "black";
  });
  compStr = aphs[ndex].aph;
  if (!gamemode) {
    document.getElementById("txtin").style.display = "block";
    document.getElementById("txtin").value = "";
    document.getElementById("beginning").textContent = aphs[ndex].aph.substring(
      0,
      aphs[ndex].aph.indexOf("_"),
    );
    document.getElementById("ending").textContent = aphs[ndex].aph.substring(
      aphs[ndex].aph.indexOf("_") + 1,
      aphs[ndex].aph.length,
    );
  } else {
    aphs[ndex].word.forEach((val, index) => {
      const radiodiv = document.createElement("div");
      radiodiv.className = "radio";
      let radio = document.createElement("input");
      radio.type = "radio";
      radio.id = `opt${index}`;
      radio.name = "options";
      radiodiv.appendChild(radio);
      let label = document.createElement("label");
      label.setAttribute("for", `opt${index}`);
      label.textContent = val;
      radiodiv.appendChild(label);
      if (index === 0) {
        radio.checked = true;
        currAnswer = label.textContent;
      }
      radio.onchange = () => {
        currAnswer = label.textContent;
      };
      document.getElementsByClassName("radios")[0].appendChild(radiodiv);
    });
    document.getElementById("beginning").textContent =
      aphs[ndex].aph.substring(0, aphs[ndex].aph.indexOf("_")) +
      "..." +
      aphs[ndex].aph.substring(
        aphs[ndex].aph.indexOf("_") + 1,
        aphs[ndex].aph.length,
      );
  }
};

const check = () => {
  if (ndex !== -1) {
    if (aphs[ndex].word[aphs[ndex].correctAns] === currAnswer) {
      document.getElementById("qcount").hidden = true;
      document.querySelectorAll("h1").forEach((val) => {
        val.style.color = "green";
      });
      document.getElementsByClassName("radios")[0].style.display = "none";
      document.getElementById("banner").textContent = "სწორია!";
      document.getElementById("beginning").textContent = "დააჭირე ღილაკს";
      document.getElementById("skipb").style.display = "none";
      document.getElementById("ending").style.display = "none";
      document.getElementById("txtin").style.display = "none";
      document.getElementById("but").textContent = "გაგრძელება";
      aphs[ndex].shown = true;
      ndex = -1;
    } else {
      document.getElementById("banner").style.color = "red";
      document.getElementById("banner").textContent = "არასწორია";
      setTimeout(() => {
        if (ndex !== -1) {
          document.getElementById("banner").style.color = "black";
          document.getElementById("banner").textContent = "დაასრულე აფორიზმი";
        }
      }, 1000);
    }
  } else {
    currQuestion++;
    if (currQuestion - 1 === aphs.length) {
      document.querySelector("html").style.backgroundImage =
        `url("./confetti.gif")`;
      document.getElementById("skipb").style.display = "none";
      document.getElementById("but").textContent = "ახლიდან";
      document.getElementById("banner").textContent = "გილოცავ!";
      document.getElementById("beginning").textContent =
        "ყველაფერი სწორად გაქვს!";
      document.getElementById("prize").hidden = false;
      currQuestion = 0;
      document.getElementsByClassName("radios")[0].textContent = "";
      document.getElementsByClassName("radios")[0].style.display = "flex";
      let radiodiv = document.createElement("div");
      radiodiv.className = "radio";
      let toAdd = document.createElement("input");
      toAdd.type = "radio";
      toAdd.id = `opt1`;
      toAdd.name = "gameMode";
      toAdd.checked = gamemode;
      radiodiv.appendChild(toAdd);
      toAdd = document.createElement("label");
      toAdd.setAttribute("for", `opt1`);
      toAdd.textContent = "ვარიანტებით";
      radiodiv.appendChild(toAdd);
      document.getElementsByClassName("radios")[0].appendChild(radiodiv);
      radiodiv = document.createElement("div");
      radiodiv.className = "radio";
      toAdd = document.createElement("input");
      toAdd.type = "radio";
      toAdd.id = `opt2`;
      toAdd.name = "gameMode";
      toAdd.checked = !gamemode;
      radiodiv.appendChild(toAdd);
      toAdd = document.createElement("label");
      toAdd.setAttribute("for", `opt2`);
      toAdd.textContent = "ვარიანტების გარეშე";
      radiodiv.appendChild(toAdd);
      document.getElementsByClassName("radios")[0].appendChild(radiodiv);
    } else {
      if (currQuestion === 1) {
        document.querySelector("html").style.backgroundImage = `none`;
        document.getElementById("prize").hidden = true;
        gamemode = document.getElementById("opt1").checked;
        aphs.forEach((val) => {
          val.shown = false;
        });
      }
      document.getElementById("qhead").textContent =
        `${currQuestion}/${aphs.length}`;
      document.getElementById("qcount").hidden = false;
      document.getElementById("but").textContent = "დადასტურება";
      document.getElementById("skipb").style.display = "flex";
      display();
    }
  }
};
