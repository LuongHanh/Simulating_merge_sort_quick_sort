let comparisonsM = 0;
let writesM = 0;

async function merge(arr, l, m, r, container, states, levels, depth, runId) {

    let left = arr.slice(l, m + 1);
    let right = arr.slice(m + 1, r + 1);

    let i = 0, j = 0, k = l;

    // đánh dấu vùng theo depth
    for (let x = l; x <= r; x++) {
        states[x] = "active";
        levels[x] = depth;
    }

    drawArray(container, arr, states, levels);
    await sleep(delay, runId);

    while (i < left.length && j < right.length) {

        states[k] = "current";
        drawArray(container, arr, states, levels);
        await sleep(delay, runId);
        comparisonsM++;   // SO SÁNH
        if (typeSort === "asc") { // Tăng dần
            if (left[i] <= right[j]) {
                arr[k] = left[i++];
            } else {
                arr[k] = right[j++];
            }
        } else { // Giảm dần
            if (left[i] >= right[j]) {
                arr[k] = left[i++];
            } else {
                arr[k] = right[j++];
            }
        }

        writesM++;        // GHI VÀO MẢNG CHÍNH
        states[k] = "active";
        k++;
    }

    while (i < left.length) {
        states[k] = "current";
        arr[k++] = left[i++];
        writesM++;
        drawArray(container, arr, states, levels);
        await sleep(delay, runId);
    }

    while (j < right.length) {
        states[k] = "current";
        arr[k++] = right[j++];
        writesM++;
        drawArray(container, arr, states, levels);
        await sleep(delay, runId);
    }

    for (let x = l; x <= r; x++) {
        states[x] = "sorted";
        levels[x] = depth - 1;
    }

    drawArray(container, arr, states, levels);
    await sleep(delay, runId);
}

async function mergeSort(arr, l, r, container, states, levels, depth, runId) {
    if (runId !== currentRunId) return;
    if (l >= r) return;

    // Đánh dấu vùng hiện tại theo depth
    for (let x = l; x <= r; x++) {
        levels[x] = depth;
        states[x] = "active";
    }

    drawArray(container, arr, states, levels);
    await sleep(delay, runId);

    let m = Math.floor((l + r) / 2);

    // Đi sâu trái
    await mergeSort(arr, l, m, container, states, levels, depth + 1, runId);

    // Đi sâu phải
    await mergeSort(arr, m + 1, r, container, states, levels, depth + 1, runId);

    // Merge ở depth hiện tại
    await merge(arr, l, m, r, container, states, levels, depth, runId);

    // Sau khi merge xong → quay về cha
    for (let x = l; x <= r; x++) {
        levels[x] = depth - 1;
    }

    drawArray(container, arr, states, levels);
    await sleep(delay, runId);
}

async function runMergeSort(runId) {
    isRunningM = true;
    isRunning = true;
    resetArrayM();
    getTypeSort();

    let arr = [...originalArray];
    let container =
        document.querySelector(".mergeSort .visualization");

    let states = new Array(arr.length).fill("white");
    let levels = new Array(arr.length).fill(0);

    comparisonsM = 0;
    writesM = 0;
    let start = performance.now();
    if(isRunning === true) document.querySelector(".reset").disabled = true;

    await mergeSort(arr, 0, arr.length - 1,
        container, states, levels, 1, runId);
    if (runId !== currentRunId) return;

    let end = performance.now();
    isRunningM = false;
    if(isRunningM === false && isRunningQ === false) isRunning = false;
    if(isRunning === false) document.querySelector(".reset").disabled = false;
    document.querySelector(".mergeSort #timeResult")
        .innerText = ((end - start)/1000).toFixed(3) + " s";

    document.querySelector(".mergeSort #stepResult")
        .innerText = `Comp: ${comparisonsM} | Write: ${writesM} | Total: ${comparisonsM + writesM}`;
}
