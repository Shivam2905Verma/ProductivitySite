const scroll = new FeatherScroll();

let addTodo = document.querySelector(".addTodo");
let inputTask = document.querySelector(".inputTask");
let inputDate = document.querySelector(".inputDate");
let todolistContainer = document.querySelector(".todolistContainer");

addTodo.addEventListener("click", () => {
  let input = inputTask.value.trim();
  let dateInput = inputDate.value;

  console.log(input);
  let oldData = JSON.parse(localStorage.getItem("Todo")) || [];

  if (!input || !dateInput) {
    console.log("Give valid Valid date and task");
    return;
  }

  let newTask = {
    checked: false,
    task: input,
    date: dateInput,
  };

  oldData.push(newTask);

  localStorage.setItem("Todo", JSON.stringify(oldData));
  getAllItems();
});

function getAllItems() {
  let allData = JSON.parse(localStorage.getItem("Todo"));
  let AllTodo = "";
  allData?.forEach((element, idx) => {
    AllTodo += `
                <div class="todo">
                    <div class="todoInputs flex">
                        <input class="todoDone" type="checkbox"  ${
                          element.checked ? "checked" : ""
                        }>
                        <input id='input${idx}' class="todoTask" type="text" value='${
      element.task
    }' readonly>
                        <input class="todoDate" type="date" value='${
                          element.date
                        }' readonly>
                    </div>
                    <div class="editAndDelete flex">
                        <button id='editbtn${idx}' class="edittodo">Edit</button>
                        <div class="deletetodo"><i class="ri-delete-bin-line"></i></div>
                    </div>
                </div>`;
  });

  todolistContainer.innerHTML = AllTodo;

  let todoDone = document.querySelectorAll(".todoDone");
  todoDone.forEach((el, idx) => {
    el.addEventListener("change", (e) => {
      let allData = JSON.parse(localStorage.getItem("Todo"));
      allData[idx].checked = e.target.checked;
      localStorage.setItem("Todo", JSON.stringify(allData));
    });
  });

  let edittodo = document.querySelectorAll(".edittodo");
  edittodo.forEach((btn, idx) => {
    let edit = false;

    btn.addEventListener("click", () => {
      edit = !edit;

      let input = document.querySelector(`#input${idx}`);
      let editbtn = document.querySelector(`#editbtn${idx}`);

      if (edit) {
        input.readOnly = false;
        editbtn.innerHTML = '<i class="ri-check-line"></i>';
        input.focus();
      } else {
        input.readOnly = true;
        editbtn.innerHTML = "Edit";
        let allData = JSON.parse(localStorage.getItem("Todo"));
        allData[idx].task = input.value;
        localStorage.setItem("Todo", JSON.stringify(allData));
      }
    });
  });

  let deletetodo = document.querySelectorAll(".deletetodo");

  deletetodo.forEach((el, idx) => {
    el.addEventListener("click", () => {
      let allData = JSON.parse(localStorage.getItem("Todo"));
      let newdata = allData.filter((el, i) => {
        return i != idx;
      });
      localStorage.setItem("Todo", JSON.stringify(newdata));
      getAllItems();
    });
  });
}

getAllItems();

let fullscreen = document.querySelectorAll(".fullscreen");
let option = document.querySelectorAll(".option");
let main = document.querySelector("main");

option.forEach((el) => {
  el.addEventListener("click", () => {
    console.log(el.id);
    fullscreen[el.id].style.left = "0%";
    main.style.overflow = "hidden";
  });
});

let backBtn = document.querySelectorAll(".backBtn");

backBtn.forEach((el) => {
  el.addEventListener("click", () => {
    fullscreen[el.id].style.left = "-100%";
    main.style.overflow = "";
  });
});

let timeInputTask = document.querySelectorAll(".timeInputTask");
let alltimesConfirm = document.querySelector(".alltimesConfirm");

console.log(timeInputTask);
timeInputTask.forEach((el) => {
  el.addEventListener("input", () => {
    alltimesConfirm.style.display = "block";
  });
});

alltimesConfirm.addEventListener("click", () => {
  let data = [];
  timeInputTask.forEach((el) => {
    data.push(el.value);
  });
  localStorage.setItem("dailyPlanner", JSON.stringify(data));
  alltimesConfirm.style.display = "none";
});

function timeInputDataLoad() {
  let data = JSON.parse(localStorage.getItem("dailyPlanner"));
  if (data) {
    timeInputTask.forEach((el, idx) => {
      el.value = data[idx];
    });
  }
}

let ChangeQuotesbtn = document.querySelector(".ChangeQuotes");
let motivationTextbox = document.querySelector(".motivationTextbox h2");

async function changequotes() {
  let response = await fetch("https://api.quotable.io/random");
  let data = await response.json();
  motivationTextbox.innerHTML = data.content;
}

ChangeQuotesbtn.addEventListener("click", changequotes);
timeInputDataLoad();

let timePromodoro = document.querySelector(".promodoroBox h1");
let startPromodoro = document.querySelector(".startPromodoro");
let pausePromodoro = document.querySelector(".pausePromodoro");
let resetPromodoro = document.querySelector(".resetPromodoro");

let second = 1500;
let interval = null;

startPromodoro.addEventListener("click", () => {
  if (!interval) {
    interval = setInterval(() => {
      if (second == 1) {
        clearInterval(interval);
        interval = null;
      }
      second -= 1;
      timePromodoro.innerHTML = `${Math.floor(second / 60)} : ${Math.floor(
        second % 60
      )}`;
    }, 1000);
  }
});

pausePromodoro.addEventListener("click", () => {
  clearInterval(interval);
  interval = null;
});

resetPromodoro.addEventListener("click", () => {
  second = 1500;
  timePromodoro.innerHTML = `${Math.floor(second / 60)} : 00`;
  clearInterval(interval);
  interval = null;
});

let ChangeTheme = document.querySelector(".ChangeTheme");
let white = false;

let dailyplannerimg = document.querySelector(".dailyplannerimg img");
let pomodoroimg = document.querySelector(".pomodoroimg img");
let motivationimg = document.querySelector(".motivationimg img");
let dailyGoalimg = document.querySelector(".dailyGoalimg img");

let bg = document.querySelector('.bg img')

let optiontext = document.querySelectorAll(".option h4");
const root = document.documentElement;

ChangeTheme.addEventListener("click", () => {
  white = !white;

  if (!white) {
    // 🌙 Dark theme
    root.style.setProperty("--bgcolor", "#181819");
    root.style.setProperty("--bgsec", "#303030");
    root.style.setProperty("--sec", "#546fe3");
    root.style.setProperty("--position", "60%");
    root.style.setProperty("--txtcolor", "white");

    bg.src = './images/bg1.jpg'
    dailyplannerimg.src = "./images/card1.jpg";
    pomodoroimg.src = "./images/card2.jpg";
    motivationimg.src = "./images/card3.jpg";
    dailyGoalimg.src = "./images/personal.jpg";
    
    optiontext.forEach((el) => {
      el.style.top = "10rem";
    });
  } else {
    // ☀️ Light theme
    root.style.setProperty("--bgcolor", "#d6dee5");
    root.style.setProperty("--bgsec", "#b6c1c8");
    root.style.setProperty("--sec", "#b6c1c8");
    root.style.setProperty("--position", "30%");
    root.style.setProperty("--txtcolor", "black");
    
    bg.src = './images/bg4.jpg'
    dailyplannerimg.src = "./images/whiteDaily.jpg";
    pomodoroimg.src = "./images/whiteTimer.jpg";
    motivationimg.src = "./images/whiteMotivation.jpg";
    dailyGoalimg.src = "./images/whitePersonal.jpg";

    optiontext.forEach((el) => {
      el.style.top = "1rem";
    });
  }
});

// --bgcolor: #181819;
//   --bgsec: #303030;
//   --sec: #546fe3;
//   --position: 60%;
//   --txtcolor: white;

//.option h4

/*
--bgcolor: #d6dee5;
  --bgsec: #b6c1c8;
  --sec: #b6c1c8;
  --position: 30%;
  --txtcolor: black;
 */
