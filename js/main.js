let originalArray = [];
let delay = 400;
let isPaused = false;
let currentRunId = 0;
let isRunning = false;
let isRunningM = false;
let isRunningQ = false;
let typeSort = "acs";

/* ===== TIỆN ÍCH ===== */
async function waitIfPaused() {
    while (isPaused) {
        await new Promise(resolve => setTimeout(resolve, 50));
    }
}

async function sleep(ms, runId) {

    if (runId !== currentRunId) return;

    await waitIfPaused();

    if (runId !== currentRunId) return;

    return new Promise(resolve => {
        setTimeout(resolve, ms);
    });
}

function pauseSort() {
    isPaused = true;
}

function continueSort() {
    isPaused = false;
}

function generateData(size) {

    let arr = [];

    for (let i = 0; i < size; i++) {
        arr.push(Math.floor(Math.random() * 101)); // 0 → 100
    }

    document.getElementById("inputArray").value = arr.join(",");
}

function getInputArray() {
    return document.getElementById("inputArray")
        .value
        .split(",")
        .map(x => parseInt(x.trim()))
        .filter(x => !isNaN(x));
}

function getTypeSort() {
    typeSort = document.querySelector(".typeSort .typeSortSl").value;
}

let tyle = 0;

function tinhTyLe(arr) {
    const containerHeight = 225;

    if (!arr || arr.length === 0) {
        tyle = 1;
        return;
    }

    const maxValue = Math.max(...arr);

    if (maxValue === 0) {
        tyle = 1;
    } else {
        tyle = containerHeight / maxValue;
    }
}

/* ===== VẼ BIỂU ĐỒ ===== */
function drawArray(container, arr, states = [], levels = []) {

    container.innerHTML = "";
    if (arr.length === 0) return;

    arr.forEach((value, index) => {

        const bar = document.createElement("div");
        bar.className = "bar";

        // ===== SCALE THEO PX =====
        bar.style.height = value*tyle + "px";

        // ===== ĐỘ NỔI THEO DEPTH =====
        const depth = levels[index] || 0;
        const lift = depth * 10;
        bar.style.transform = `translateY(-${lift}px)`;

        // ===== TRẠNG THÁI =====
        const state = states[index] || "white";
        bar.classList.add(state);

        // ===== LABEL SỐ =====
        const label = document.createElement("div");
        label.className = "bar-value";
        label.innerText = value;

        bar.appendChild(label);
        container.appendChild(bar);
    });
}

/* ===== RESET ===== */
function resetArray() {
    originalArray = getInputArray();
    tinhTyLe(originalArray);

    const mergeContainer =
        document.querySelector(".mergeSort .visualization");
    const quickContainer =
        document.querySelector(".quickSort .visualization");

    drawArray(mergeContainer, originalArray);
    drawArray(quickContainer, originalArray);

    document.querySelectorAll("#timeResult")
        .forEach(e => e.innerText = "---");

    document.querySelectorAll("#stepResult")
        .forEach(e => e.innerText = "---");
}

function resetArrayM() {
    originalArray = getInputArray();
    tinhTyLe(originalArray);

    const mergeContainer =
        document.querySelector(".mergeSort .visualization");

    drawArray(mergeContainer, originalArray);

    document.querySelectorAll("#timeResult")
        .forEach(e => e.innerText = "---");

    document.querySelectorAll("#stepResult")
        .forEach(e => e.innerText = "---");
}

function resetArrayQ() {
    originalArray = getInputArray();
    tinhTyLe(originalArray);

    const quickContainer =
        document.querySelector(".quickSort .visualization");

    drawArray(quickContainer, originalArray);

    document.querySelectorAll("#timeResult")
        .forEach(e => e.innerText = "---");

    document.querySelectorAll("#stepResult")
        .forEach(e => e.innerText = "---");
}

function resetPivot() {
    // Mặc định pivot là phần tử cuối cùng
    document.querySelector(".quickSort .pivot").value = "last";
}

function resetAll() {
    if (isRunning && !isPaused) return;
    currentRunId = 0;   
    isPaused = false;
    isRunning = false;
    resetArray();
    document.querySelector(".typeSort .typeSortSl").value = "asc";
    resetPivot();
}

/* ===== CHẠY SONG SONG ===== */
function runParallel() {
    if (isRunning == true) return;
    currentRunId++;  // tạo phiên chạy mới
    isRunning = true;
    runMergeSort(currentRunId);
    runQuickSort(currentRunId);
}

window.onload = resetArray;
