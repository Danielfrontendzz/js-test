// 1
const regExp = /^\d+$/;

const containsOnlyDigits = (str) => {
    return regExp.test(str);
};

console.log(containsOnlyDigits("12345"));
console.log(containsOnlyDigits("12a45"));


// 2
setInterval(() => {
    console.log("Прошла секунда");
}, 1000);


//3
const count = () => {
    let i = 1;

    const interval = setInterval(() => {
        console.log(i);

        if (i === 10) {
            clearInterval(interval);
        }

        i++;
    }, 1000);
};

count();


// 4
const box = document.querySelector(".box");

box.addEventListener("click", () => {
    box.classList.toggle("active");
});


// 5
const xhr = new XMLHttpRequest();

xhr.open("GET", "data.json");

xhr.onload = () => {
    if (xhr.status === 200) {
        const data = JSON.parse(xhr.responseText);
        console.log(data);
    } else {
        console.log("Ошибка:", xhr.status);
    }
};

xhr.onerror = () => {
    console.log("Ошибка запроса");
};

xhr.send();