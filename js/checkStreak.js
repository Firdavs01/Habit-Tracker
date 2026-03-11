"use strict"

import { getToStorage } from "./lacaleStorage.js";

export function checkStreak(id, habits, render) {
    const habit = habits.find(habit => habit.id === id)
    const todayDate = new Date().toDateString()
    const yesterday = new Date(Date.now() - 86400000).toDateString();
    const lastdone = habit.lastdone

    if (lastdone === todayDate) return
    if (lastdone === yesterday) habit.streak++, habit.lastdone = todayDate
    if (lastdone === null) habit.streak = 1, habit.lastdone = todayDate
    if (lastdone !== todayDate && lastdone !== yesterday && lastdone !== null) habit.streak = 1, habit.lastdone = todayDate
    getToStorage(habits)
    render(habits)
}

export function checkAllStreaks(habits, render) {
    habits.forEach(habit => {
        checkStreak(habit.id, habits, render)
    });
}