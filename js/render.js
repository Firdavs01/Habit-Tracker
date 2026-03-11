import { containerElement} from "./elements.js";
import { getToStorage } from "./lacaleStorage.js";
import { streak } from "./streak.js";

export function render(habits) {
  containerElement.innerHTML = "";

  habits.forEach((habit) => {
    const liElement = document.createElement("li");
    liElement.classList.add('li')

    liElement.innerHTML = `
        <p>${habit.name}</p>
        <button data-lastdone="${habit.lastdone}" data-id="${habit.id}" class="didToDayBtn">✓</button>
        <button class="deleteHabit">Delete</button>
        <p>${habit.streak}</p>
     `;
    
     const button = liElement.querySelector(".didToDayBtn")
     const delButton = liElement.querySelector(".deleteHabit")
    
     button.addEventListener("click", () => {
       liElement.classList.add("done")
       streak(habit.id, habits, render)
      });

      delButton.addEventListener("click", () => {
        const index = habits.findIndex(h => h.id === habit.id)
        habits.splice(index, 1)
        getToStorage(habits)
        render(habits)
      })
      containerElement.appendChild(liElement);
  });
} 