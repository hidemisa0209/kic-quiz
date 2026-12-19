// --- クイズ画面 --- //

document.addEventListener("DOMContentLoaded", () => {
    const teacherId = sessionStorage.getItem("quiz_teacher_id") || "sugahara";
    const teacher = TEACHERS_DATA[teacherId];
    const questions = teacher.questions;
    const TOTAL_STEPS = 10; // 進行バーの丸の総数（10個）
    const AUTO_NEXT_DELAY = 2800; // セリフ打ち終わり後、自動で次に進むまでの待機時間（ミリ秒）

    let currentQIndex = 0; // 問題の配列インデックス（0〜9）
    let selectedChoice = 1; // 1〜3の3択番号で管理
    let score = 0;
    let isAnswered = false;
    let typeTimer = null;
    let autoNextTimer = null; // 自動進行用タイマー

    const quizStage = document.querySelector(".quiz-stage");
    const teacherImg = document.getElementById("teacher-img");
    const teacherName = document.getElementById("teacher-name");
    const typewriterText = document.getElementById("typewriter-text");
    const cursorIcon = document.getElementById("cursor-icon");
    const choiceBtns = document.querySelectorAll(".choice-btn");
    const choiceArrow = document.getElementById("choice-arrow");
    const submitBtn = document.getElementById("submit-btn");
    const submitBtnImg = document.getElementById("submit-btn-img");

    // 親フレーム（本体画面）または自画面の SEManager を呼ぶためのヘルパー
    const playSE = (type) => {
        const manager = window.SEManager || (window.parent && window.parent.SEManager);
        if (manager && typeof manager.play === "function") {
            manager.play(type);
        }
    };

    // 末尾の小さいpngをGSAPで上下にふわふわ動かす
    gsap.set(cursorIcon, { opacity: 0 });
    gsap.to(cursorIcon, {
        y: -5,
        duration: 0.45,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
    });

    // 進行度バーの描画（丸10個：進行するごとに紫に塗りつぶし）
    function renderProgressBar() {
        const bar = document.getElementById("progress-bar");
        bar.innerHTML = "";
        for (let i = 0; i < TOTAL_STEPS; i++) {
            const dot = document.createElement("span");
            dot.className = "dot";
            if (i <= currentQIndex) {
                dot.classList.add("is-passed");
            }
            if (i === currentQIndex) {
                dot.classList.add("is-current");
            }
            bar.appendChild(dot);
        }
    }

    // q_arrow.svg を選択中のボタンの縦中央へ滑らかに移動させる
    function moveArrowTo(targetBtn, immediate = false) {
        if (!choiceArrow || !targetBtn) return;

        const arrowHeight = choiceArrow.offsetHeight || 12;
        const targetY = targetBtn.offsetTop + (targetBtn.offsetHeight - arrowHeight) / 2;

        if (immediate) {
            gsap.set(choiceArrow, { y: targetY });
        } else {
            gsap.to(choiceArrow, {
                y: targetY,
                duration: 0.25,
                ease: "power2.out"
            });
        }
    }

    // 選択肢が2行以上になったか判定して .quiz-stage にクラスを切り替え
    function updateMultilineState() {
        if (!quizStage) return;

        let hasMultiline = false;
        choiceBtns.forEach((btn) => {
            const textEl = btn.querySelector(".choice-text");
            if (!textEl) return;

            const style = getComputedStyle(textEl);
            const parsedLineHeight = parseFloat(style.lineHeight);
            // line-height が normal(NaN) なら font-size × 1.2 を1行の目安にする
            const lineHeight = Number.isNaN(parsedLineHeight)
                ? parseFloat(style.fontSize) * 1.2
                : parsedLineHeight;

            if (textEl.getBoundingClientRect().height > lineHeight * 1.5) {
                hasMultiline = true;
            }
        });

        quizStage.classList.toggle("is-multiline", hasMultiline);
    }

    // 次の問題（または結果画面）へ進む共通処理
    function goToNextStep() {
        clearTimeout(autoNextTimer);
        currentQIndex++;

        if (currentQIndex < questions.length) {
            loadQuestion();
        } else {
            sessionStorage.setItem("quiz_score", score);
            sessionStorage.setItem("quiz_total", questions.length);
            gsap.to(".game-screen", {
                opacity: 0,
                duration: 0.4,
                onComplete: () => {
                    window.location.href = "result.html";
                }
            });
        }
    }

    // ノベルゲーム風：1文字ずつ表示（打ち終わった後のコールバック onComplete 対応）
    function playTypewriter(text, onComplete = null) {
        clearInterval(typeTimer);
        typewriterText.textContent = "";
        gsap.set(cursorIcon, { opacity: 0 });

        let i = 0;
        typeTimer = setInterval(() => {
            typewriterText.textContent += text.charAt(i);
            i++;
            if (i >= text.length) {
                clearInterval(typeTimer);
                gsap.to(cursorIcon, { opacity: 1, duration: 0.2 });
                if (typeof onComplete === "function") {
                    onComplete();
                }
            }
        }, 45);
    }

    // 問題の読み込み
    function loadQuestion() {
        clearTimeout(autoNextTimer);
        isAnswered = false;
        selectedChoice = 1; // 初手は1番を選択
        const qData = questions[currentQIndex];
        const qNumber = currentQIndex + 1;

        // 問題番号バッジを切り替え
        const qNumStr = String(qNumber).padStart(2, "0");
        const qNumImg = document.getElementById("q-num-img");
        qNumImg.src = `img/quiz/q_num_${qNumStr}.png`;
        qNumImg.alt = `${qNumber}問目`;
        gsap.fromTo(qNumImg, { scale: 0.6, rotation: -10 }, { scale: 1, rotation: 0, duration: 0.4, ease: "back.out(1.7)" });

        // 立ち絵リセット
        teacherImg.src = teacher.images.normal;
        teacherImg.dataset.teacher = teacherId;
        gsap.fromTo(teacherImg, { opacity: 0.7, y: 10 }, { opacity: 1, y: 0, duration: 0.3 });

        teacherName.textContent = teacher.name;

        // ボタン画像を「答え合わせ」に戻す（答え合わせ時はボタンSEを無効化）
        submitBtnImg.src = "./img/quiz/q_answerbtn.png";
        submitBtnImg.alt = "答え合わせ";
        submitBtn.dataset.se = "none";

        renderProgressBar();
        playTypewriter(qData.question);

        // 選択肢セット（1番目を選択状態にし、初手から左パディングが効いた状態で表示）
        choiceBtns.forEach((btn, idx) => {
            const choiceNum = idx + 1; // 1, 2, 3
            btn.querySelector(".choice-num").textContent = choiceNum;
            btn.querySelector(".choice-text").textContent = qData.choices[idx];
            btn.classList.toggle("selected", choiceNum === 1);
            btn.classList.remove("is-correct-blink");
            btn.dataset.se = "swipe"; // 選択肢SEを有効化

            gsap.fromTo(
                btn,
                { x: -16, opacity: 0 },
                { x: 0, opacity: 1, duration: 0.12, delay: idx * 0.07, ease: "power2.out", clearProps: "transform" }
            );
        });

        // 描画後に2行判定と、1番目の選択肢の真横に矢印をセット
        requestAnimationFrame(() => {
            updateMultilineState();
            moveArrowTo(choiceBtns[0], true);
        });
    }

    // 選択肢クリック時の処理（data-index="1"〜"3"）
    choiceBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
            if (isAnswered) return;
            selectedChoice = Number(btn.dataset.index); // 1, 2, 3

            choiceBtns.forEach((b) => {
                const isSelected = Number(b.dataset.index) === selectedChoice;
                b.classList.toggle("selected", isSelected);
            });

            // クリックした選択肢の横へ矢印が上下移動
            moveArrowTo(btn, false);
        });
    });

    // 「答え合わせ」＆（手動スキップ用の）「次の問題へ進む / 結果を見る」ボタン
    submitBtn.addEventListener("click", () => {
        const qData = questions[currentQIndex];

        if (!isAnswered) {
            isAnswered = true;

            // 回答後は選択肢を押してもSEが鳴らないようにする
            choiceBtns.forEach((btn) => {
                btn.dataset.se = "none";
            });

            const correctNum = qData.answer !== undefined ? qData.answer : (qData.answerIndex);
            const isCorrect = (selectedChoice === correctNum);

            // コメントを打ち終わったあと、AUTO_NEXT_DELAY ミリ秒後に自動で次の問題へ進む
            const scheduleAutoNext = () => {
                autoNextTimer = setTimeout(() => {
                    goToNextStep();
                }, AUTO_NEXT_DELAY);
            };

            if (isCorrect) {
                score++;
                playSE("correct");
                teacherImg.src = teacher.images.smile;
                gsap.fromTo(teacherImg, { y: 0 }, { y: -18, duration: 0.18, yoyo: true, repeat: 1, ease: "power1.out" });
                playTypewriter(qData.correctComment, scheduleAutoNext);
            } else {
                playSE("Incorrect");
                teacherImg.src = teacher.images.sad;
                gsap.fromTo(teacherImg, { x: -8 }, { x: 8, duration: 0.06, yoyo: true, repeat: 5, clearProps: "x" });

                // 正解のボタンを見つけてチカチカさせる
                const correctBtn = Array.from(choiceBtns).find(
                    (btn) => Number(btn.dataset.index) === correctNum
                );
                if (correctBtn) {
                    correctBtn.classList.add("is-correct-blink");
                }

                playTypewriter(qData.IncorrectComment, scheduleAutoNext);
            }

            // 最終問題かどうかでボタン画像を切り替え（手動で押してもすぐ進める）
            const isLastQuestion = (currentQIndex === questions.length - 1);
            if (isLastQuestion) {
                submitBtnImg.src = "./img/quiz/q_resultbtn.png";
                submitBtnImg.alt = "結果を見る";
            } else {
                submitBtnImg.src = "./img/quiz/q_nextbtn.png";
                submitBtnImg.alt = "次の問題へ進む";
            }

            // 「次へ進む / 結果を見る」ボタンになった後はクリック音を鳴らす
            submitBtn.dataset.se = "click";

        } else {
            // 自動遷移を待たずにボタンが押された場合は即座に次へ進む
            goToNextStep();
        }
    });

    // ウィンドウリサイズ時も2行判定と矢印の縦位置を再計算してズレを防ぐ
    window.addEventListener("resize", () => {
        updateMultilineState();
        const currentSelectedBtn = document.querySelector(".choice-btn.selected");
        if (currentSelectedBtn) moveArrowTo(currentSelectedBtn, true);
    });

    // モーダル制御
    document.getElementById("hint-btn").addEventListener("click", () => {
        document.getElementById("hint-text").textContent = questions[currentQIndex].hint;
        GameUI.openModal("hint-modal");
    });
    document.getElementById("close-hint-btn").addEventListener("click", () => {
        GameUI.closeModal("hint-modal");
    });

    document.getElementById("restart-btn").addEventListener("click", () => {
        GameUI.openModal("restart-modal");
    });
    document.getElementById("restart-no-btn").addEventListener("click", () => {
        GameUI.closeModal("restart-modal");
    });
    document.getElementById("restart-yes-btn").addEventListener("click", () => {
        window.location.href = "title.html";
    });

    document.querySelectorAll(".modal").forEach((modal) => {
        modal.addEventListener("click", (e) => {
            if (e.target === modal) {
                GameUI.closeModal(modal.id);
            }
        });
    });

    // ゲーム開始
    loadQuestion();
});