"use strict"

export function getToStorage(habits) {
    localStorage.setItem('habits', JSON.stringify(habits))
}

export function getFromStorage() {
    const data = localStorage.getItem('habits')
    return data ? JSON.parse(data) : []
}