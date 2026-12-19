

// --- 選択画面 --- //


document.addEventListener("DOMContentLoaded", () => {
    const teacherKeys = Object.keys(TEACHERS_DATA);
    let currentIndex = 0;
    let isLocked = false;
    let isAnimating = false;

    const bubble = document.getElementById("speech-bubble");
    const cardCenter = document.getElementById("card-center");
    const imgCenter = document.getElementById("img-center");
    const nameCenter = document.getElementById("name-center");
    const thumbsTrack = document.getElementById("thumbs-track");

    // クリック時のカクつき防止：全先生の画像を最初にメモリへ先読みしておく
    teacherKeys.forEach((key) => {
        const imgs = TEACHERS_DATA[key].images;
        [imgs.thumb, imgs.selectNormal, imgs.selectSmile].forEach((src) => {
            if (src) {
                const preload = new Image();
                preload.src = src;
            }
        });
    });

    // ★speech-areaの中のp（名前）とdiv（吹き出し）をポヨンと弾ませる関数
    function popSpeechElements() {
        gsap.fromTo(
            [nameCenter, bubble],
            { scale: 0.96, y: 3 }, // 縮み幅(0.88→0.96)と縦移動(6→3)を控えめに
            {
                scale: 1,
                y: 0,
                duration: 0.35, // 少しシュッと短く(0.45→0.35)
                stagger: 0.03,  // 時間差もごくわずかに(0.05→0.03)
                ease: "back.out(1.4)", // 跳ね返りの強さを弱める(2.2→1.4)
                clearProps: "transform"
            }
        );
    }

    // 5枚分のカード要素（[-2, -1, 0(中央), +1, +2]）を生成
    const cardSlots = [];
    for (let i = 0; i < 5; i++) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "thumb-item" + (i === 2 ? " is-active" : "");
        btn.innerHTML = `<span class="thumb-frame"><img src="" alt=""></span>`;
        thumbsTrack.appendChild(btn);
        cardSlots.push(btn);

        // 左のカード（index 1）をクリックしたら前へ、右のカード（index 3）をクリックしたら次へ
        if (i === 1) btn.addEventListener("click", () => slideSelection(-1));
        if (i === 3) btn.addEventListener("click", () => slideSelection(1));
    }

    // 5枚のカードとメイン表示を最新状態に描画
    function renderAll(instant = false) {
        const total = teacherKeys.length;
        const offsets = [-2, -1, 0, 1, 2];

        if (instant) {
            cardSlots.forEach((btn) => btn.classList.add("is-resetting"));
        }

        offsets.forEach((offset, slotIdx) => {
            const idx = (currentIndex + offset + total * 2) % total;
            const teacher = TEACHERS_DATA[teacherKeys[idx]];
            const btn = cardSlots[slotIdx];
            const img = btn.querySelector("img");

            btn.dataset.teacher = teacher.id;
            btn.classList.toggle("is-active", offset === 0);
            img.src = teacher.images.thumb;
            img.alt = teacher.name;
        });

        if (instant) {
            void thumbsTrack.offsetHeight;
            cardSlots.forEach((btn) => btn.classList.remove("is-resetting"));
        }

        const centerTeacher = TEACHERS_DATA[teacherKeys[currentIndex]];
        nameCenter.textContent = centerTeacher.name;
        bubble.textContent = centerTeacher.selectComment;
        imgCenter.src = centerTeacher.images.selectNormal;
    }

    // スライド移動（direction: 1 = 次へ/右から中央へ, -1 = 前へ/左から中央へ）
    function slideSelection(direction) {
        if (isLocked || isAnimating) return;
        isAnimating = true;

        SEManager.play("swipe");

        const total = teacherKeys.length;
        const cardWidth = cardSlots[0].offsetWidth;
        const moveDistance = (cardWidth + 10) * -direction;

        // アニメーション開始と同時に、次に中央に来るカードを拡大・現在中央を縮小
        cardSlots[2].classList.remove("is-active");
        cardSlots[2 + direction].classList.add("is-active");

        // メインの大きいカード＆吹き出しを更新
        const nextIndex = (currentIndex + direction + total) % total;
        const nextTeacher = TEACHERS_DATA[teacherKeys[nextIndex]];
        nameCenter.textContent = nextTeacher.name;
        bubble.textContent = nextTeacher.selectComment;
        imgCenter.src = nextTeacher.images.selectNormal;

        // ★p（名前）とdiv（吹き出し）をポヨンと弾ませる
        popSpeechElements();

        // 大きい選択カードを一瞬右に傾けてから元の位置に戻す
        gsap.fromTo(
            cardCenter,
            { rotation: 6, y: -4 },
            { rotation: 0, y: 0, duration: 0.6, ease: "back.out(1.7)", clearProps: "transform" }
        );

        // トラック全体を横にスライド
        gsap.to(thumbsTrack, {
            x: moveDistance,
            duration: 0.25,
            ease: "power2.out",
            onComplete: () => {
                currentIndex = nextIndex;
                gsap.set(thumbsTrack, { x: 0 });
                renderAll(true);
                isAnimating = false;
            }
        });
    }

    // 矢印ボタン
    document.getElementById("prev-btn").addEventListener("click", () => slideSelection(-1));
    document.getElementById("next-btn").addEventListener("click", () => slideSelection(1));

    // 「この先生を攻略する」ボタン
    document.getElementById("decide-btn").addEventListener("click", () => {
        if (isLocked || isAnimating) return;
        isLocked = true;

        const selectedKey = teacherKeys[currentIndex];
        const teacher = TEACHERS_DATA[selectedKey];

        // 笑顔差分PNG＆よろしくコメントに変更＋ポヨン演出
        imgCenter.src = teacher.images.selectSmile;
        bubble.textContent = teacher.startComment;
        popSpeechElements();

        // 決定時も少し右に傾いてからピタッと決まる演出
        gsap.fromTo(
            cardCenter,
            { rotation: 5, scale: 1.04 },
            { rotation: 0, scale: 1, duration: 0.35, ease: "power2.out", clearProps: "transform" }
        );

        sessionStorage.setItem("quiz_teacher_id", selectedKey);

        // 2秒後に画面フェードアウトしてクイズ画面へ
        setTimeout(() => {
            gsap.to(".game-screen", {
                opacity: 0,
                duration: 0.4,
                onComplete: () => {
                    window.location.href = "quiz.html";
                }
            });
        }, 2000);
    });

    // タイトルへ戻る
    document.getElementById("back-btn").addEventListener("click", () => {
        if (isLocked) return;
        window.location.href = "title.html";
    });

    // 初期表示
    renderAll(true);
});