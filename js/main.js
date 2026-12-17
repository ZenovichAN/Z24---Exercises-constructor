import { exercises, getTotalReps } from "./exercises.js";
import { renderExercises } from "./render.js";
import { catalogExercises } from "./catalog.js";

const result = document.getElementById("result");
const exerciseList = document.getElementById("exerciseList");
const exerciseName = document.getElementById("exerciseName");
const exerciseReps = document.getElementById("exerciseReps");
const addExerciseButton = document.getElementById("addExerciseButton");
const button = document.getElementById("countButton");
const input = document.getElementById("inputField");
const catalog = document.querySelector("#exerciseCatalog");
const modeRounds = document.getElementById("modeRounds");
const modeTime = document.getElementById("modeTime");
const filterButtons = document.querySelectorAll(
  ".exercise-catalog__filters button",
);
const modeButtons = document.querySelectorAll(".training-modes input");
const roundsField = document.getElementById("roundsField");
const timeField = document.getElementById("timeField");



function deleteExercise(index) {
  exercises.splice(index, 1);
  renderExercises(exercises, exerciseList, deleteExercise);
  result.textContent = "";
}

renderExercises(exercises, exerciseList, deleteExercise);
addExerciseButton.addEventListener("click", function () {
  const name = exerciseName.value.trim();
  const reps = Number(exerciseReps.value);

  if (name === "" || reps <= 0 || !Number.isInteger(reps)) {
    alert("Введите название и положительное целое количество повторений");
    return;
  } // проверка на пустое имя, количество повторений упражнений (не ноль и не минус), Это выражение возвращает true, когда число не целое

  // for (let i = 0; i < exercises.length; i++) {
  //   if (exercises[i].name.toLowerCase() === name.toLowerCase()) {
  //     alert("такое упражнение уже есть");
  //     return;
  //   }
  // }

  exercises.push({ name, reps });
  renderExercises(exercises, exerciseList, deleteExercise);

  result.textContent = ""; // обнулить рассчет колличества повторений при добавлении упражнения

  exerciseName.value = "";
  exerciseReps.value = "";
  exerciseName.focus();
});

button.addEventListener("click", function () {
if(modeRounds.classList.contains("training-mode--active")){
  console.log("Режим по кругам");
   const rounds = Number(input.value);

  if (rounds <= 0 || !Number.isInteger(rounds)) {
    // проверяет не ввели ли дробное число
    result.textContent = "Укажите целое количество кругов";
    return;
  }
  const totalReps = getTotalReps(exercises) * rounds; // количество упражнений умножает на заданные круги
result.textContent = `Общее количество повторений: ${totalReps}`;
}
else {
    console.log("Расчёт по времени");
}
});

let selectedExercise = null;
let selectedCard = null;

function renderCatalog(exercises) {
  catalog.replaceChildren();
  selectedCard = null;
  selectedExercise = null;
  exerciseName.value = "";
  for (let i = 0; i < exercises.length; i++) {
    const card = document.createElement("button");
    const image = document.createElement("img");
    const media = document.createElement("span");
    const name = document.createElement("span");
    name.textContent = exercises[i].name;
    media.className = "exercise-card__media";
    name.className = "exercise-card__name";
    card.className = "exercise-card";

    image.src = exercises[i].image;
    media.append(image);
    card.append(media);
    card.append(name);
    catalog.append(card);

    card.addEventListener("click", function () {
      selectedExercise = exercises[i];
      if (selectedCard !== null) {
        selectedCard.classList.remove("exercise-card--selected");
      }
      card.classList.add("exercise-card--selected");
      selectedCard = card;

      exerciseName.value = selectedExercise.name;
    });
  }
}
renderCatalog(catalogExercises);




modeTime.addEventListener("click", function () {
  console.log("Выбран режим по времени");
  setActiveButton(modeButtons, modeTime, "training-mode--active");
  roundsField.hidden = true;
  timeField.hidden = false;
});

modeRounds.addEventListener("click", function () {
  console.log("Выбран режим по кругам");
  setActiveButton(modeButtons, modeRounds, "training-mode--active");
  roundsField.hidden = false;
  timeField.hidden = true;
});




function setActiveButton(buttons, activeButton, activeClass) {
    buttons.forEach(function(button) {
        button.classList.remove(activeClass);
    });

    activeButton.classList.add(activeClass);
}








filterButtons.forEach(function (button) {
  button.addEventListener("click", function () {


    setActiveButton(filterButtons, button, "filter--active");


    const category = button.textContent.trim().toLowerCase();

    const filteredExercises = catalogExercises.filter(function (exercise) {
      return category === "все" || exercise.category === category;
    });
    renderCatalog(filteredExercises);
  });
});
// catalog.replaceChildren();
// 1. forEach() находит каждую кнопку и назначает ей слушатель.
// 2. Пользователь нажимает «Кардио».
// 3. Слушатель запускает свою функцию.
// 4. setActiveButton() переключает зелёную подсветку.
// 5. filter() отбирает упражнения.
// 6. renderCatalog() показывает их.