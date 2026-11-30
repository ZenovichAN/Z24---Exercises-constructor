export const exercises = [
  { name: "Махи", reps: 15 },
  { name: "Приседания", reps: 12 },
  { name: "Тяга", reps: 10 },
];
export function getTotalReps(arr) {
  //считаест повторения за один круг и возвращает число
  let totalReps = 0;
  for (let i = 0; i < arr.length; i++) {
    totalReps += arr[i].reps;
  }

  return totalReps;
}