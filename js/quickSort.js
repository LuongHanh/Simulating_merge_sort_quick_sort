let comparisonsQ = 0;
let writesQ = 0;
let validPivot = true;

/* ===== SWAP TRƯỢT THEO X ===== */
async function swap(arr, i, j, container, states, levels, runId) {

    if (i === j) return;

    const bars = container.children;
    const bar1 = bars[i];
    const bar2 = bars[j];

    const distance = bar2.offsetLeft - bar1.offsetLeft;

    states[i] = "current";
    states[j] = "current";

    bar1.style.transform += ` translateX(${distance}px)`;
    bar2.style.transform += ` translateX(${-distance}px)`;

    await sleep(delay, runId);

    [arr[i], arr[j]] = [arr[j], arr[i]];
    writesQ += 2;   // 2 ghi vào mảng chính
    drawArray(container, arr, states, levels);
    await sleep(delay / 2);
}

async function partition(arr, low, high, container, states, levels, depth, runId) {

    if (runId !== currentRunId) return null;

    let mode = document.querySelector(".quickSort .pivot").value;

    let pivotIndex;

    switch (mode) {
        case "first":
            pivotIndex = low;
            break;

        case "last":
            pivotIndex = high;
            break;

        case "middle":
            pivotIndex = Math.floor((low + high) / 2);
            break;

        default:
            pivotIndex = high;
    }

    // Đưa pivot về cuối để dùng Lomuto
    await swap(arr, pivotIndex, high, container, states, levels, runId);

    let pivot = arr[high];

    states[high] = "pivot";

    for (let x = low; x <= high; x++) {
        levels[x] = depth;
        if (states[x] !== "pivot")
            states[x] = "active";
    }

    drawArray(container, arr, states, levels);
    await sleep(delay, runId);

    let i = low - 1;

    for (let j = low; j < high; j++) {

        states[j] = "current";
        drawArray(container, arr, states, levels);
        await sleep(delay, runId);

        comparisonsQ++;
        if (typeSort === "asc") { // Tăng dần
            if (arr[j] < pivot) {
                i++;
                await swap(arr, i, j, container, states, levels, runId);
            }
        } else { // Giảm dần
            if (arr[j] > pivot) {
                i++;
                await swap(arr, i, j, container, states, levels, runId);
            }
        }

        states[j] = "active";
    }

    await swap(arr, i + 1, high, container, states, levels, runId);

    states[high] = "active";
    states[i + 1] = "sorted";

    drawArray(container, arr, states, levels);
    await sleep(delay, runId);

    return i + 1;
}


async function quickSort(arr, low, high,
    container, states, levels, depth, runId) {
        console.log("quickSort", low, high, depth, runId, currentRunId);
    if (runId !== currentRunId) return;
    if (low > high) return;

    // Base case
    if (low === high) {
        states[low] = "sorted";
        levels[low] = depth;   // giữ depth hiện tại
        drawArray(container, arr, states, levels);
        await sleep(delay, runId);
        return;
    }

    // Đánh dấu vùng hiện tại (giống MergeSort)
    for (let x = low; x <= high; x++) {
        levels[x] = depth;
        if (states[x] !== "sorted")
            states[x] = "active";
    }

    drawArray(container, arr, states, levels);
    await sleep(delay, runId);

    // Partition vẫn ở depth hiện tại
    let pi = await partition(
        arr, low, high,
        container, states, levels, depth, runId
    );

    // Đệ quy trái
    await quickSort(
        arr, low, pi - 1,
        container, states, levels, depth + 1, runId
    );

    // Đệ quy phải
    await quickSort(
        arr, pi + 1, high,
        container, states, levels, depth + 1, runId
    );

    // Khi toàn bộ quickSort(low,high) hoàn tất
    // mới trả về cha → depth - 1
    for (let x = low; x <= high; x++) {
        levels[x] = depth - 1;
    }

    drawArray(container, arr, states, levels);
    await sleep(delay, runId);
}


async function runQuickSort(runId) {
    isRunningQ = true;
    isRunning = true;
    resetArrayQ();
    getTypeSort();

    let arr = [...originalArray];
    let container =
        document.querySelector(".quickSort .visualization");

    let states = new Array(arr.length).fill("white");
    let levels = new Array(arr.length).fill(0);

    comparisonsQ = 0;
    writesQ = 0;
    validPivot = true;
    let start = performance.now();
    if(isRunning === true) document.querySelector(".reset").disabled = true;

    await quickSort(arr, 0, arr.length - 1,
        container, states, levels, 1, runId);
    if (runId !== currentRunId) return;

    let end = performance.now();
    isRunningQ = false;
    if(isRunningM === false && isRunningQ === false) isRunning = false;
    if(isRunning === false) document.querySelector(".reset").disabled = false;

    document.querySelector(".quickSort #timeResult")
        .innerText = ((end - start)/1000).toFixed(3) + " s";

    document.querySelector(".quickSort #stepResult")
        .innerText = `Comp: ${comparisonsQ} | Write: ${writesQ} | Total: ${comparisonsQ + writesQ}`;
}
