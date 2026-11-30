import { exercises, getTotalReps } from "./exercises.js";
import { renderExercises } from "./render.js";

const result = document.getElementById("result");
const exerciseList = document.getElementById("exerciseList");
const exerciseName = document.getElementById("exerciseName");
const exerciseReps = document.getElementById("exerciseReps");
const addExerciseButton = document.getElementById("addExerciseButton");
const button = document.getElementById("countButton");
const input = document.getElementById("inputField");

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

for (let i = 0; i < exercises.length; i++){
if (exercises[i].name.toLowerCase() === name.toLowerCase()){
    alert("такое упражнение уже есть");
    return;
}
}

  exercises.push({ name, reps });
  renderExercises(exercises, exerciseList, deleteExercise);

  result.textContent = ""; // обнулить рассчет колличества повторений при добавлении упражнения

  exerciseName.value = "";
  exerciseReps.value = "";
  exerciseName.focus();
});

button.addEventListener("click", function () {
  const rounds = Number(input.value);

  if (rounds <= 0 || !Number.isInteger(rounds)) {
    // проверяет не ввели ли дробное число
    result.textContent = "Укажите целое количество кругов";
    return;
  }
  const totalReps = getTotalReps(exercises) * rounds; // количество упражнений умножает на заданные круги

  result.textContent = `Общее количество повторений: ${totalReps}`;
});