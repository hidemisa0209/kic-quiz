

// --- ベース --- //


const TEACHERS_DATA = {
    // 菅原先生
    sugahara: {
        id: "sugahara",
        name: "菅原 弘貴",
        shortName: "菅原",
        selectComment: "先生のこと、どれぐらい知っているか...試してみよう！", // 20〜25文字前後
        startComment: "スタートするよ〜。全問正解目指して頑張ってみて！",
        images: {
            normal: "img/character/sugahara/sugahara_normal.png",
            smile: "img/character/sugahara/sugahara_smile.png",
            sad: "img/character/sugahara/sugahara_sad.png",
            thumb: "img/select/sugahara/s_sugahara_half.png",
            selectNormal: "img/select/sugahara/s_card_sugahara_normal.png",
            selectSmile: "img/select/sugahara/s_card_sugahara_smile.png"
        },
        questions: [
            {
                question: "菅原先生の身長は？",
                choices: ["172 cm", "168 cm", "165 cm"], // 1選択肢18文字以内
                answerIndex: 2,
                hint: "170cmには、\nあと少し届かないくらい！", // 50文字前後
                correctComment: "おお、正解！よく覚えてたね！",
                IncorrectComment: "惜しい！実は168cmなんだよね。"
            },
            {
                question: "菅原先生の誕生日は？",
                choices: ["5月20日", "6月20日", "5月12日"],
                answerIndex: 1,
                hint: "5月生まれだよ！\n日にちも覚えてくれてるかな？",
                correctComment: "正解！誕生日まで覚えてくれてたんだ！",
                IncorrectComment: "平成 4 年 5 月 20 日。4 × 5 = 20で覚えてね。"
            },
            {
                question: "菅原先生の血液型は？",
                choices: ["A型", "B型", "O型"],
                answerIndex: 2,
                hint: "アルファベット\n1文字の血液型だよ！",
                correctComment: "おっ、正解！プロフィール見てくれたんかな？",
                IncorrectComment: "あれ、血液型はまだ知らなかったかな？"
            },
            {
                question: "菅原先生が休日によくしていることは？",
                choices: ["温泉巡り", "昼飲み", "絶叫系アトラクション巡り"],
                answerIndex: 2,
                hint: "お酒を楽しむなら、\n夜まで待つ必要はないみたい。",
                correctComment: "正解！休日の楽しみなんだよね〜。",
                IncorrectComment: "えー！これ結構好きなんだけどな〜！"
            },
            {
                question: "菅原先生が健康のためにしていることは？",
                choices: ["ウォーキング", "筋トレ", "毎朝野菜ジュースを飲む"],
                answerIndex: 1,
                hint: "最近は、楽しみながら体を動かすようにしているよ！",
                correctComment: "正解！ポケモンGOのおかげで歩いてるよ〜。",
                IncorrectComment: "実はポケモンGOで歩いてるんだよね！"
            },
            {
                question: "菅原先生が苦手な食べ物は？",
                choices: ["甘い食べ物", "苦い食べ物", "辛い食べ物"],
                answerIndex: 3,
                hint: "刺激が強いものは、\nちょっと苦手みたい。",
                correctComment: "正解！激辛系はちょっとね...。",
                IncorrectComment: "実は激辛系のものがあんまり得意じゃないんだ。"
            },
            {
                question: "菅原先生が年間30件以上行くものは？",
                choices: ["映画館", "音楽LIVEやフェス", "演劇・ミュージカル"],
                answerIndex: 2,
                hint: "好きなものは、画面越しだけじゃなく現地でも楽しみたい派！",
                correctComment: "正解！やっぱり音楽は最高だよね！",
                IncorrectComment: "年間30件以上！結構行ってるんだよ〜。"
            },
            {
                question: "菅原先生が最近始めたことは？",
                choices: ["MCバトル", "DTMでの作曲", "ギターの弾き語り"],
                answerIndex: 2,
                hint: "音楽を自分で作ることに挑戦中！",
                correctComment: "正解！最近ちょこちょこ勉強してるんだ〜。",
                IncorrectComment: "実はDTMで曲作りを始めたんだよね！"
            },
            {
                question: "菅原先生がいつか出したいと思っているものは？",
                choices: ["オリジナルアルバム", "論文", "ZINE"],
                answerIndex: 3,
                hint: "好きなものを集めて、\n自分だけの小さな冊子にするらしい",
                correctComment: "正解！いつかダサいボールペン図鑑を出したいな〜。",
                IncorrectComment: "ZINEだよ！ダサいボールペン図鑑を作りたいんだよね。"
            },
            {
                question: "菅原先生が推しているハグキマルのキャラクターの組み合わせは？",
                choices: ["ハグキマルとレインボー多脚", "ハグキマルとオムドッグ", "ジュンとホットケーキ丸"],
                answerIndex: 3,
                hint: "あんまりメジャーではないらしい…",
                correctComment: "正解！その2人が推しなんだよね〜！",
                IncorrectComment: "ジュンとホットケーキ丸！この2人は外せないよな〜。"
            }
        ],
        results: {
            s: {
                comment: "すご！ありがとう。\nけど、ちょっと怖いわ〜...！"
            },
            a: {
                comment: "なぜそんなに僕のことを知ってるのか...謎です。\nでもすごい...。"
            },
            b: {
                comment: "うんうん、普通はこれぐらいだと思うよ。\nガッカリしないで...。"
            },
            c: {
                comment: "卒業までにもう少し理解してほしいな〜。\nでも、ありがとう。"
            }
        }
    },



    // 祇園先生
    gion: {
        id: "gion",
        name: "祇園 博之",
        shortName: "祇園",
        selectComment: "そろそろ気づいているかもしれないけど、祇園です。",
        startComment: "はい、出席とります。",
        images: {
            normal: "img/character/gion/gion_normal.png",
            smile: "img/character/gion/gion_smile.png",
            sad: "img/character/gion/gion_sad.png",
            thumb: "img/select/gion/s_gion_half.png",
            selectNormal: "img/select/gion/s_card_gion_normal.png",
            selectSmile: "img/select/gion/s_card_gion_smile.png"
        },
        questions: [
            {
                question: "祇園先生の身長は？",
                choices: ["170 cm", "168 cm", "165 cm"],
                answerIndex: 3,
                hint: "170cmには\n届かないくらいの身長です。",
                correctComment: "正解です。よく覚えてましたね。",
                IncorrectComment: "実は165cmなんです。意外でしたか？"
            },
            {
                question: "祇園先生の誕生日は？",
                choices: ["9月4日", "9月14日", "4月9日"],
                answerIndex: 1,
                hint: "夏が終わって、\n秋が始まる頃ですね。",
                correctComment: "正解です。誕生日まで覚えているとは。",
                IncorrectComment: "9月4日です。覚えておいてくださいね。"
            },
            {
                question: "祇園先生の血液型は？",
                choices: ["A型", "B型", "O型"],
                answerIndex: 3,
                hint: "アルファベット\n1文字の血液型です。",
                correctComment: "正解です。プロフィールを見てくれたんですね。",
                IncorrectComment: "正解はO型です。まだ知らなかったですか？"
            },
            {
                question: "祇園先生の趣味・特技は？",
                choices: ["草むらでカマキリを見つけること", "公園で四つ葉のクローバーを探すこと", "山でクワガタを捕まえること"],
                answerIndex: 1,
                hint: "自然の中で、\nふと見つけるとうれしいものです。",
                correctComment: "正解です。草むらも意外と面白いですよ。",
                IncorrectComment: "カマキリを見つけることです。結構楽しいですよ。"
            },
            {
                question: "祇園先生が最近ハマっていることは？",
                choices: ["ぬか漬け作ること", "焼きナスを丁寧に作ること", "自家製味噌作ること"],
                answerIndex: 2,
                hint: "野菜をひと手間かけて、\nおいしくすることです。",
                correctComment: "正解です。丁寧に作るのがいいんですよ。",
                IncorrectComment: "焼きナスです。最近は丁寧に作っています。"
            },
            {
                question: "祇園先生が嫌いなことは？",
                choices: ["朝のゴミ出し", "食後の歯磨き", "寝る前の洗い物"],
                answerIndex: 3,
                hint: "一日の終わりに残っていると、\n少し憂鬱です。",
                correctComment: "正解です。寝る前くらいはゆっくりしたいですね。",
                IncorrectComment: "寝る前の洗い物です。翌朝に回したくなりますね。"
            },
            {
                question: "祇園先生が休日に子供とよくすることは？",
                choices: ["公園で遊ぶ", "電車に乗ってどこかへ行く", "一緒に映画を見る"],
                answerIndex: 2,
                hint: "休日は、いつもと違う\n景色を見に出かけることも。",
                correctComment: "正解です。電車で出かけるのが好きなんです。",
                IncorrectComment: "電車に乗って、どこかへ出かけます。"
            },
            {
                question: "祇園先生が先生になったきっかけは？",
                choices: ["恩師に誘われたから", "昔からの夢だったから", "友人に勧められたから"],
                answerIndex: 1,
                hint: "自分から目指したというより、\n誰かとの縁がきっかけです。",
                correctComment: "正解です。\nお世話になった先生からのお誘いでした。",
                IncorrectComment: "学生時代にお世話になった先生に誘われたんです。"
            },
            {
                question: "祇園先生が一晩中飲んでいられるものは？",
                choices: ["ビール", "ワイン", "日本酒"],
                answerIndex: 3,
                hint: "和食との相性もいい、\nあのお酒です。",
                correctComment: "正解です。これなら長い夜も過ごせますね。",
                IncorrectComment: "日本酒です。一晩中でも飲めますよ。"
            },
            {
                question: "祇園先生が学生に伝えたいことは？",
                choices: ["若いうちは色々欲張ってください", "失敗を恐れず一つのことを極めてください", "好きなことを仕事にしてください"],
                answerIndex: 1,
                hint: "今のうちに、いろいろなことに手を伸ばしてほしいそうです。",
                correctComment: "正解です。若いうちは色々欲張ってください。",
                IncorrectComment: "若いうちは色々欲張ってください。"
            }
        ],
        results: {
            s: {
                comment: "ここまで知っているとは、驚きです。\nちょっと知られすぎている気もしますが。"
            },
            a: {
                comment: "おお、なかなかですね。\nどこでそんな情報を仕入れたんですか？"
            },
            b: {
                comment: "基本は押さえていますね。\nその調子でお願いします。"
            },
            c: {
                comment: "まだまだ知らないことも多そうですね。\nこれから知っていってください。"
            }
        }
    },



    // 岡村先生
    okamura: {
        id: "okamura",
        name: "岡村 祐樹",
        shortName: "岡村",
        selectComment: "みなさん、調子はどうですか？",
        startComment: "ということで、始めましょうか。",
        images: {
            normal: "img/character/okamura/okamura_normal.png",
            smile: "img/character/okamura/okamura_smile.png",
            sad: "img/character/okamura/okamura_sad.png",
            thumb: "img/select/okamura/s_okamura_half.png",
            selectNormal: "img/select/okamura/s_card_okamura_normal.png",
            selectSmile: "img/select/okamura/s_card_okamura_smile.png"
        },
        questions: [
            {
                question: "岡村先生の身長は？",
                choices: ["168 cm", "173 cm", "178 cm"],
                answerIndex: 2,
                hint: "170cmは超えているみたい。",
                correctComment: "正解！さすがやねぇ",
                IncorrectComment: "残念！全然あかんやん"
            },
            {
                question: "岡村先生の誕生日は？",
                choices: ["1月5日", "1月15日", "5月1日"],
                answerIndex: 1,
                hint: "年が明けてすぐではあるけど、\n真冬の寒い時期ですね。",
                correctComment: "そうそう、1月5日。お正月が終わってすぐなんよ。",
                IncorrectComment: "あれ、惜しいなぁ。\n1月5日です。年明け早々やね。"
            },
            {
                question: "岡村先生の利き手は？",
                choices: ["右利き", "両利き", "左利き"],
                answerIndex: 3,
                hint: "どちらか片方の手を\nメインで使うタイプ。",
                correctComment: "正解。左利きなんよ。意外と気づかんもんですかね。",
                IncorrectComment: "そっちちゃうねんなあ。左手です。"
            },
            {
                question: "岡村先生の趣味・特技は？",
                choices: ["靴磨き", "時計集め", "料理"],
                answerIndex: 1,
                hint: "身につけるものに関係する\n趣味らしい。",
                correctComment: "靴磨き、結構好きなんよ。",
                IncorrectComment: "実は靴磨き。足元も大事ですからね。"
            },
            {
                question: "岡村先生が最近ハマっていることは？",
                choices: ["筋トレをすること", "怪談話を聞くこと", "映画館に行くこと"],
                answerIndex: 2,
                hint: "体を動かすことも好きだけど、\n最近はちょっと違う楽しみが\nあるみたい。",
                correctComment: "正解。怪談話です。",
                IncorrectComment: "ちょっと違うなあ。怪談話です。"
            },
            {
                question: "岡村先生が休日にしていることは？",
                choices: ["キャンプ・釣り・料理", "野球・トレーニング・編集", "買い物・映画鑑賞・旅行"],
                answerIndex: 2,
                hint: "外で体を動かすことも、\n家でじっくり取り組むことも\n両方あるみたい。",
                correctComment: "お、正解。\n野球にトレーニング、あとは編集もしてるね。",
                IncorrectComment: "あー、惜しい。\n少年野球をしたり、動画編集をしたりしてます。"
            },
            {
                question: "岡村先生が絶望的にできないことは？",
                choices: ["料理", "ダンス", "歌"],
                answerIndex: 2,
                hint: "運動神経とは、\nまた別の問題らしい。",
                correctComment: "正解。ダンスはちょっとなあ……。",
                IncorrectComment: "いや、ダンスはほんまに無理なんよ。"
            },
            {
                question: "岡村先生が先生になったきっかけは？",
                choices: ["映像制作の楽しさを伝えたかったから", "教師になるのが夢だったから", "学校という場所に興味があったから"],
                answerIndex: 1,
                hint: "自分が好きなことを、\n誰かに伝えたいと思ったみたい。",
                correctComment: "そうそう。\n映像制作の楽しさを若い人にも知ってほしかったんよ。",
                IncorrectComment: "動画制作の楽しさを伝えたかったんです。"
            },
            {
                question: "岡村先生が学生に言われて嬉しかった言葉は？",
                choices: ["「岡村先生しか勝たん」", "「岡村先生は神」", "「岡村先生に一生ついていきます」"],
                answerIndex: 1,
                hint: "ちょっと今っぽい、\n勢いのある褒め言葉ですね。",
                correctComment: "「岡村先生しか勝たん」は嬉しかったね。",
                IncorrectComment: "「岡村先生しか勝たん」やね。"
            },
            {
                question: "岡村先生が学生に伝えたいことは？",
                choices: ["何事も効率よく進めよう", "好きなことだけを極めよう", "ムダなこともたくさんやろう"],
                answerIndex: 3,
                hint: "すぐに役立つか分からない経験も、\n大切にしてほしいということです。",
                correctComment: "正解！\nムダだと思うことをたくさんやりましょう！",
                IncorrectComment: "ムダだと思うことをたくさんやりましょう！"
            }
        ],
        results: {
            s: {
                comment: "いや、すごいね。\nここまで知ってるとは思わんかったわ。"
            },
            a: {
                comment: "おお、かなり知っとるやん。\n普段からよく見てくれてるんやね。"
            },
            b: {
                comment: "ええ感じやけど、まだまだやね。\nこれからもよろしくお願いします。"
            },
            c: {
                comment: "あー、まだまだこれからやね。\nまた挑戦してみてください。"
            }
        }
    }
};





// 共通GSAPユーティリティ（全画面で使用可能）
const GameUI = {
    fadeInScreen() {
        gsap.from(".game-screen", {
            opacity: 0,
            scale: 0.96,
            duration: 0.4,
            ease: "power2.out"
        });
    },

    openModal(modalId) {
        const modal = document.getElementById(modalId);
        const content = modal.querySelector(".modal-content");
        modal.classList.remove("hidden");
        gsap.fromTo(modal, { opacity: 0 }, { opacity: 1, duration: 0.2 });
        gsap.fromTo(content, { scale: 0.7, y: 20 }, { scale: 1, y: 0, duration: 0.35, ease: "back.out(1.7)" });
    },

    closeModal(modalId) {
        const modal = document.getElementById(modalId);
        gsap.to(modal, {
            opacity: 0,
            duration: 0.2,
            onComplete: () => modal.classList.add("hidden")
        });
    }
};





// 効果音プロキシ（親ウィンドウのSEManagerを優先呼び出し）
window.SEManager = window.SEManager || {
    fallbackVolumes: {
        op: 0.65,
        click: 0.45,
        swipe: 0.45,
        play: 0.65,
        correct: 0.55,
        Incorrect: 0.50,
        rank: 0.70,
        cancel: 0.40
    },
    fallbackSounds: null,

    play(type) {
        if (type === "none") return;
        try {
            if (window.parent && window.parent !== window && window.parent.SEManager) {
                window.parent.SEManager.play(type);
                return;
            }
        } catch (e) { }

        // 単体起動時のフォールバック再生
        if (!this.fallbackSounds) {
            this.fallbackSounds = {
                op: new Audio("./audio/se_choice.mp3"),
                click: new Audio("./audio/se_click.mp3"),
                swipe: new Audio("./audio/se_swipe.mp3"),
                play: new Audio("./audio/se_play.wav"),
                cancel: new Audio("./audio/se_cancel.wav"),
                correct: new Audio("./audio/se_correct.mp3"),
                Incorrect: new Audio("./audio/se_Incorrect.mp3"),
                rank: new Audio("./audio/se_rank.mp3")
            };
        }

        const audio = this.fallbackSounds[type];
        if (!audio) return;

        audio.pause();
        audio.currentTime = 0;
        audio.volume = this.fallbackVolumes[type] !== undefined ? this.fallbackVolumes[type] : 0.5;
        audio.play().catch(() => { });
    }
};





// 画面共通の初期化＆待機画面（title.html）の処理
document.addEventListener("DOMContentLoaded", () => {
    if (document.querySelector(".game-screen")) {
        GameUI.fadeInScreen();
    }

    const syncViewportClass = () => {
        try {
            const parentWidth = window.parent ? window.parent.innerWidth : window.innerWidth;
            document.documentElement.classList.toggle("is-tb-pc", parentWidth >= 568);
        } catch (e) {
            document.documentElement.classList.toggle("is-tb-pc", window.innerWidth >= 568);
        }
    };

    syncViewportClass();
    window.addEventListener("resize", syncViewportClass);
    if (window.parent && window.parent !== window) {
        window.parent.addEventListener("resize", syncViewportClass);
    }

    document.querySelectorAll("button:not(#bgm-btn)").forEach((btn) => {
        btn.addEventListener("pointerdown", () => {
            const seType = btn.dataset.se || "click";
            window.SEManager.play(seType);
        });
    });

    const startBtn = document.getElementById("start-btn");
    if (startBtn) {
        startBtn.addEventListener("click", () => {
            const inputName = document.getElementById("nickname").value.trim();
            const nickname = inputName !== "" ? inputName : "名無しの学生";
            sessionStorage.setItem("quiz_nickname", nickname);

            gsap.to(".game-screen", {
                opacity: 0,
                y: -15,
                duration: 0.3,
                onComplete: () => {
                    window.location.href = "select.html";
                }
            });
        });
    }
});