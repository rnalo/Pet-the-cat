const catImage = document.getElementById('cat-image');
const counterSpan = document.getElementById('counter');
const messageP = document.getElementById('message');

// 音声要素を取得
const meows = [
    document.getElementById('meow1'),
    document.getElementById('meow2'),
    document.getElementById('meow3')
];
const hissSound = document.getElementById('hiss');

let count = 0;

catImage.addEventListener('click', () => {
    count++;
    counterSpan.textContent = count;

    // --- 鳴き声の処理 ---
    // 基本はランダムに鳴くが、たまに威嚇される（20回に1回の確率）
    if (Math.random() < 0.05) {
        hissSound.currentTime = 0;
        hissSound.play();
        messageP.textContent = "シャーッ！(なですぎた！)";
    } else {
        const randomMeow = meows[Math.floor(Math.random() * meows.length)];
        randomMeow.currentTime = 0;
        randomMeow.play();
        messageP.textContent = "ニャ～ン♪";
    }

    // --- 進化（画像切り替え）の処理 ---
    if (count >= 100) {
        // 100回以上：とろける
        catImage.src = "animal_melt1_cat.png";
        messageP.textContent = "もう動けないニャ...（とろとろ）";
    } else if (count >= 50) {
        // 50回以上：眠る
        catImage.src = "sleep_animal_cat.png";
        messageP.textContent = "スヤァ...（安心しきっている）";
    } else if (count >= 20) {
        // 20回以上：のびる
        catImage.src = "neko_nobi.png";
        messageP.textContent = "気持ちよくて伸びちゃうニャ～";
    }

    // --- 視覚効果（クリック時の弾み） ---
    catImage.style.transform = "scale(1.05) translateY(-10px)";
    setTimeout(() => {
        catImage.style.transform = "scale(1) translateY(0)";
    }, 100);
});