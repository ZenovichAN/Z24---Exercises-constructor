export function renderExercises(arr, list, onDelete) {
  list.textContent = ""; // очистил содержимое лист

  for (let i = 0; i < arr.length; i++) {
    const li = document.createElement("li");
     const deleteButton = document.createElement("button");

    li.textContent = `${arr[i].name} - ${arr[i].reps} повторений  `; //внес в память

     deleteButton.textContent = "Delete";
    li.append(deleteButton);

    list.append(li); // отрисовать

     deleteButton.addEventListener('click', function(){
    
    onDelete(i);
   
     })

    
  }}
