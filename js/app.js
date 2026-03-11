"use strict"

import {checkAllStreaks } from "./checkStreak.js"
import { btnElement, inputElement,} from "./elements.js"
import { render } from "./render.js"
import { getFromStorage} from "./lacaleStorage.js"

const habits = getFromStorage()

btnElement.addEventListener("click", () => {
    const value = inputElement.value
    if (value === '') return
    habits.push({
        id: Date.now(),
        name: value,
        streak: 0,
        lastdone: null,
        doneToday: false
    })
    render(habits)
    
    inputElement.value = ""
})
checkAllStreaks(habits, render)
render(habits)