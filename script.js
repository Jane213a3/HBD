

const tree = document.getElementById("tree");

let angle = 0;

const ROWS = 25;

const shades = [
    ".", ":", "-", "=", "+", "*", "#", "@"
];

const colors = [
    "#052516",
    "#064525",
    "#087b39",
    "#0ca84c",
    "#20d66b",
    "#72ff9d"
];

const decorations = [
    "#ff527a",
    "#ffe18a",
    "#62dfff",
    "#ffffff",
    "#ffd700"
];

function drawTree() {

    let output = "";

    // 頂端星星
    output +=
        `<span style="
        color:#fff0a0;
        text-shadow:0 0 8px #ffe68a, 0 0 22px #ffb700;
        ">★</span>\n`;

    for (let row = 1; row < ROWS; row++) {

        const width = Math.floor(row * 1.05);

        let line = "";

        for (let col = -width; col <= width; col++) {

            const x = col / width;

            // 圓錐的立體表面
            const depth = Math.sqrt(
                Math.max(0, 1 - x * x)
            );

            // 光線隨旋轉移動
            const lightAngle = angle + x * 2.8;

            // 正面光線
            const frontLight =
                Math.max(0, Math.cos(lightAngle));

            // 側面陰影
            const sideShadow =
                Math.abs(x);

            // 整體亮度
            let brightness =
                0.22 +
                frontLight * 0.65 +
                depth * 0.13 -
                sideShadow * 0.15;

            brightness = Math.max(
                0.12,
                Math.min(1, brightness)
            );

            // 根據亮度選擇字元
            const charIndex = Math.min(
                shades.length - 1,
                Math.floor(brightness * shades.length)
            );

            let char = shades[charIndex];

            // 永遠保留樹的外輪廓
            if (Math.abs(col) === width) {
                char = ".";
            }

            // 固定裝飾球位置
            const seed = Math.abs(
                row * 17 + col * 13
            );

           



if (row > 3 && seed % 23 === 0) {

    const isBell = seed % 3 === 0;

    // 每個裝飾有自己的相位
    const phase = seed * 0.15;

    // 明暗週期
    const light = (Math.sin(angle * 2.5 + phase) + 1) / 2;

    // 明暗差距加大
    const brightness = 0.25 + light * 2.2;

    if (isBell) {

        line +=
            `<span style="
            display:inline-block;
            filter:brightness(${brightness});
            text-shadow:
                0 0 5px #ffd700,
                0 0 15px #ffae00;
            ">🔔</span>`;

    } else {

        const color =
            decorations[seed % decorations.length];

        line +=
            `<span style="
            display:inline-block;
            color:${color};
            filter:brightness(${brightness});
            text-shadow:
                0 0 5px ${color},
                0 0 15px ${color};
            ">●</span>`;
    }

    continue;
}



            // 樹葉顏色
            const colorIndex = Math.max(
                0,
                Math.min(
                    colors.length - 1,
                    Math.floor(brightness * (colors.length - 1))
                )
            );

            const color = colors[colorIndex];

            // 左右投影與發光
            const shadow = Math.round(x * 3);

            line +=
                `<span style="
                color:${color};
                text-shadow:
                    ${shadow}px 0 3px #000,
                    0 0 5px ${color},
                    0 0 11px rgba(0,255,100,0.25);
                ">${char}</span>`;
        }

        output += line + "\n";
    }

    // 樹幹
    output +=
        `<span style="
        color:#a66c3e;
        text-shadow:0 0 5px #a66c3e;
        ">                     |||\n` +
        "                     |||\n" +
        "                    |||||"+
        "</span>";

    tree.innerHTML = output;
}


// 慢速旋轉
function animateTree() {

    angle += 0.045;

    if (angle >= Math.PI * 2) {
        angle -= Math.PI * 2;
    }

    drawTree();

    requestAnimationFrame(animateTree);
}

animateTree();


// 飄雪
const snow = document.getElementById("snow");

function createSnow() {

    const flake = document.createElement("div");

    flake.className = "snowflake";
    flake.textContent = "❄";

    flake.style.left =
        Math.random() * 100 + "vw";

    flake.style.fontSize =
        (Math.random() * 10 + 8) + "px";

    flake.style.animationDuration =
        (Math.random() * 5 + 5) + "s";

    snow.appendChild(flake);

    setTimeout(() => flake.remove(), 10000);
}

setInterval(createSnow, 250);


// 禮物盒
const gift = document.getElementById("gift");
const message = document.getElementById("message");

gift.addEventListener("click", () => {
    message.classList.add("show");
});

message.addEventListener("click", () => {
    message.classList.remove("show");
});
