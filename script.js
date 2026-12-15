const snowContainer = document.getElementById("snow");
const flakeSymbols = ["❄", "❅", "❆", "✦", "•"];

function createFlake() {
    const flake = document.createElement("div");
    flake.className = "flake";
    flake.textContent = flakeSymbols[Math.floor(Math.random() * flakeSymbols.length)];
    flake.style.left = Math.random() * 100 + "%";
    flake.style.fontSize = (Math.random() * 16 + 8) + "px";
    flake.style.opacity = Math.random() * 0.6 + 0.3;
    const duration = Math.random() * 8 + 6;
    flake.style.animationDuration = duration + "s";
    snowContainer.appendChild(flake);
    setTimeout(() => flake.remove(), duration * 1000);
}

setInterval(createFlake, 200);

const title = document.getElementById("title");
const titleText = title.innerHTML;
title.innerHTML = "";

let charIndex = 0;
const plainText = titleText.replace(/<[^>]*>/g, "");

function typeTitle() {
    let displayed = "";
    let plainCount = 0;
    for (let i = 0; i < titleText.length; i++) {
        if (titleText[i] === "<") {
            const brEnd = titleText.indexOf(">", i);
            displayed += titleText.substring(i, brEnd + 1);
            i = brEnd;
        } else {
            if (plainCount < charIndex) {
                displayed += titleText[i];
            }
            plainCount++;
        }
    }
    title.innerHTML = displayed;
}

const typeTimer = setInterval(() => {
    charIndex++;
    typeTitle();
    if (charIndex >= plainText.length) clearInterval(typeTimer);
}, 80);

const beforeSend = document.getElementById("beforeSend");
const afterSend = document.getElementById("afterSend");
const sendBtn = document.getElementById("sendBtn");
const resetBtn = document.getElementById("resetBtn");
const responseText = document.getElementById("responseText");

const otvety = [
    "Дорогой друг! Я получил твоё письмо и внимательно его прочитал. Этот год был непростым, но ты справился со всеми трудностями — а это уже большая победа. В новом году желаю тебе крепкого здоровья, верных друзей рядом и чтобы каждое утро начиналось с улыбки. Пусть сбываются даже те мечты, о которых ты ещё не успел подумать!",

    "Хо-хо-хо! Твоё письмо долетело до самого Северного полюса, и я очень рад, что ты решил поделиться со мной своими мыслями. Знаешь, за свою долгую жизнь я понял одну вещь: самое важное — это не подарки под ёлкой, а люди, которые рядом с тобой. Береги их, улыбайся чаще и никогда не переставай верить в чудеса. С Новым годом!",

    "Приветствую тебя! Эльфы уже передали мне твоё письмо, и я хочу сказать тебе спасибо — за то, что ты есть, за то, что стараешься и идёшь вперёд, даже когда бывает трудно. В новом году пусть каждый день приносит тебе что-то хорошее: маленькую радость, новую идею или тёплый разговор. А я со своей стороны сделаю всё, чтобы год был добрым!",

    "Здравствуй! Я читаю твоё письмо и улыбаюсь — потому что чувствую в нём искренность. Этот год многому тебя научил, и ты стал на шаг мудрее. Впереди — новые возможности, новые встречи и новые открытия. Не бойся мечтать по-крупному, не бойся ошибаться и обязательно находи время для того, что делает тебя счастливым. С праздником!",

    "Твоё письмо — одно из самых тёплых, что я получил в этом году. Спасибо, что нашёл время написать мне. Я хочу пожелать тебе в новом году внутренней гармонии: чтобы в душе было спокойно, в сердце — тепло, а в голове — ясные мысли. Пусть рядом будут те, кто поддерживает, а впереди — то, к чему ты стремишься. Всё обязательно получится!",

    "Хо-хо-хо! Добрался до меня твой привет, и я спешу ответить. Знаешь, что я люблю больше всего в новогоднюю ночь? Смотреть, как загораются огни в тысячах окон — и в каждом живёт своя история. Твоя история только начинается, и я уверен, что она будет интересной. Будь смелым, будь добрым и не забывай радоваться мелочам. С Новым годом, друг!"
];

sendBtn.addEventListener("click", function (e) {
    for (let i = 0; i < 8; i++) {
        setTimeout(() => createClickFlake(e), i * 60);
    }

    beforeSend.classList.add("slide-out-left");

    setTimeout(() => {
        beforeSend.style.display = "none";
        beforeSend.classList.remove("slide-out-left");

        const randomOtv = otvety[Math.floor(Math.random() * otvety.length)];
        responseText.textContent = "";
        let respCharIndex = 0;
        const respTimer = setInterval(() => {
            responseText.textContent = randomOtv.slice(0, respCharIndex);
            respCharIndex++;
            if (respCharIndex > randomOtv.length) clearInterval(respTimer);
        }, 40);

        afterSend.style.display = "block";
        afterSend.classList.add("slide-in-right");

        setTimeout(() => {
            afterSend.classList.remove("slide-in-right");
        }, 800);
    }, 800);
});

resetBtn.addEventListener("click", function () {
    afterSend.classList.add("slide-out-right");

    setTimeout(() => {
        afterSend.style.display = "none";
        afterSend.classList.remove("slide-out-right");

        beforeSend.style.display = "block";
        beforeSend.classList.add("slide-in-left");

        setTimeout(() => {
            beforeSend.classList.remove("slide-in-left");
        }, 800);

        title.innerHTML = "";
        charIndex = 0;
        const newTimer = setInterval(() => {
            charIndex++;
            typeTitle();
            if (charIndex >= plainText.length) clearInterval(newTimer);
        }, 80);
    }, 800);
});

function createClickFlake(e) {
    const flake = document.createElement("div");
    flake.className = "click-flake";
    flake.textContent = "❄";
    const rect = sendBtn.getBoundingClientRect();
    flake.style.left = (e.clientX - rect.left) + "px";
    flake.style.top = "0";
    sendBtn.appendChild(flake);
    setTimeout(() => flake.remove(), 1000);
}