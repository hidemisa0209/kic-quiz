

// --- 結果画面 --- //


document.addEventListener("DOMContentLoaded", () => {
    const nickname = sessionStorage.getItem("quiz_nickname") || "名無しの学生";
    const teacherId = sessionStorage.getItem("quiz_teacher_id") || "sugahara";
    const score = Number(sessionStorage.getItem("quiz_score") || 0);
    const total = Number(sessionStorage.getItem("quiz_total") || 10);

    const teacher = TEACHERS_DATA[teacherId];

    // 正答率に応じた4段階ランク（S / A / B / C）を判定
    const rate = score / total;
    let rankKey;    // "s" | "a" | "b" | "c"
    let rankSuffix; // "マスター" | "マニア" | "ファン" | "ビギナー"

    if (rate >= 0.9) {
        rankKey = "s";
        rankSuffix = "マスター";
    } else if (rate >= 0.7) {
        rankKey = "a";
        rankSuffix = "マニア";
    } else if (rate >= 0.4) {
        rankKey = "b";
        rankSuffix = "ファン";
    } else {
        rankKey = "c";
        rankSuffix = "ビギナー";
    }

    // 先生名から「先生」を除いたベース名（例：「菅原先生」→「菅原」）＋称号名
    const baseName = teacher.name.replace(/先生$/, "");
    const rankTitle = `${baseName}${rankSuffix}`;

    // 称号カードの画像パス（例：./img/result/sugahara/r_card_rank_a.png）
    const rankImgPath = `./img/result/${teacherId}/r_card_rank_${rankKey}.png`;

    // コメント取得（script.js が s/a/b/c でも 旧 high/mid/low でも動くように対応）
    const legacyKey = rankKey === "s" || rankKey === "a" ? "high" : rankKey === "b" ? "mid" : "low";
    const rankData = teacher.results[rankKey] || teacher.results[legacyKey] || { comment: "" };

    // DOMへ反映
    document.getElementById("user-label").textContent = `${nickname}は…`;
    document.getElementById("total-count").textContent = total;
    const rankImg = document.getElementById("rank-img");
    rankImg.src = rankImgPath;
    rankImg.alt = rankTitle;
    document.getElementById("result-comment").textContent = rankData.comment;

    // GSAPタイムラインでリザルト演出を順番に再生
    const tl = gsap.timeline();
    const scoreCounter = { val: 0 };
    const scoreDisplay = document.getElementById("score-count");

    tl.from("#user-label", { opacity: 0, y: -10, duration: 0.4 })
        // スコア数字が 0 → 正解数 までカウントアップ
        .to(scoreCounter, {
            val: score,
            duration: 0.8,
            ease: "power2.out",
            onUpdate: () => {
                scoreDisplay.textContent = Math.round(scoreCounter.val);
            }
        })
        // 称号pngがスタンプのように「ドン！」と出現
        .fromTo(rankImg,
            { scale: 2.2, opacity: 0, rotation: -8 },
            {
                scale: 1,
                opacity: 1,
                rotation: 0,
                duration: 0.5,
                ease: "back.out(1.7)",
                onStart: () => {
                    window.SEManager.play("rank");
                }
            }
        )
        // コメントとボタンがふわっと出る
        .from(["#result-comment", ".action-buttons"], {
            opacity: 0,
            y: 15,
            duration: 0.4,
            stagger: 0.15
        });

    // ボタン - 結果をポストする（称号名もシェア文面に反映）
    document.getElementById("post-btn").addEventListener("click", () => {
        // ツイート用：苗字だけを取り出す（lastName があれば優先、なければスペースで分割）
        const shortName = teacher.lastName || baseName.trim().split(/[\s ]+/)[0];
        const shareRankTitle = `${shortName}${rankSuffix}`;

        const shareText = `${nickname}は【${shortName}先生クイズ】で${total}問中${score}問正解！\n\n称号：【${shareRankTitle}】\n\n${rankData.comment}\n#KIC先生3択チャレンジ`;
        const shareUrl = "https://hidemisa0209.github.io/kic-quiz/index.html?v=2";

        const tweetUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`;
        window.open(tweetUrl, "_blank");
    });

    // ボタン - もう一度プレイ
    document.getElementById("retry-btn").addEventListener("click", () => {
        window.location.href = "title.html";
    });
});
