"use strict"

import { checkAllStreaks } from "./checkStreak.js"

export function streak(id, habits, render) {
    const habit = habits.find(habit => habit.id === id)
    habit.streak++
    checkAllStreaks(habits, render)
    render(habits)
}