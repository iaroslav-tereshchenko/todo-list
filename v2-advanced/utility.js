export const saveToLocalStorage = (key, data) => {
    localStorage.setItem(key, JSON.stringify(data));
}

export const getFromLocalStorage = (key) => {
    return JSON.parse(localStorage.getItem(key)) || [];
}

export const normailiseDate = (date) => {
    return Intl.DateTimeFormat("ru-RU", {day: "numeric", month: "numeric", year: "numeric", hour: "numeric", minute: "numeric"}).format(date);
}