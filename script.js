// 您的原始 JSON 数据 (请确保数据格式正确无误)
const FLASHCARDS_DATA = {
    "flashcards": [
        {
            "front": {"text": "to live; life\nชีวิต, การใช้ชีวิต", "language": "en-US"},
            "back": {"text": "生活 shēnghuó (动, 名)", "language": "zh-CN"}
        },
        {
            "front": {"text": "nearly; almost\nเกือบจะ, เกือบ", "language": "en-US"},
            "back": {"text": "差不多 chàbuduō (副)", "language": "zh-CN"}
        },
        {
            "front": {"text": "to be accustomed to/used to; habit\nคุ้นเคย, เคยชิน; นิสัย", "language": "en-US"},
            "back": {"text": "习惯 xíguàn (动, 名)", "language": "zh-CN"}
        },
        {
            "front": {"text": "but; however\nแต่, อย่างไรก็ตาม", "language": "en-US"},
            "back": {"text": "不过 búguò (连)", "language": "zh-CN"}
        },
        {
            "front": {"text": "climate\nสภาพอากาศ, ภูมิอากาศ", "language": "en-US"},
            "back": {"text": "气候 qìhòu (名)", "language": "zh-CN"}
        },
        {
            "front": {"text": "dry; arid\nแห้งแล้ง, แห้ง", "language": "en-US"},
            "back": {"text": "干燥 gānzào (形)", "language": "zh-CN"}
        },
        {
            "front": {"text": "clean; neat and tidy\nสะอาด", "language": "en-US"},
            "back": {"text": "干净 gānjìng (形)", "language": "zh-CN"}
        },
        {
            "front": {"text": "food; dish\nอาหาร, กับข้าว", "language": "en-US"},
            "back": {"text": "菜 cài (名)", "language": "zh-CN"}
        },
        {
            "front": {"text": "oily; greasy\nมัน, เลี่ยน, ที่มีน้ำมันมาก", "language": "en-US"},
            "back": {"text": "油腻 yóunì (形)", "language": "zh-CN"}
        },
        {
            "front": {"text": "milk\nนมวัว", "language": "en-US"},
            "back": {"text": "牛奶 niúnǎi (名)", "language": "zh-CN"}
        },
        {
            "front": {"text": "break (between classes)\nช่วงพักระหว่างเรียน", "language": "en-US"},
            "back": {"text": "课间 kèjiān (名)", "language": "zh-CN"}
        },
        {
            "front": {"text": "piece; chunk; lump\nชิ้น, ก้อน (คำลักษณนาม)", "language": "en-US"},
            "back": {"text": "块 kuài (量)", "language": "zh-CN"}
        },
        {
            "front": {"text": "pastry; snack\nขนม, ของว่าง", "language": "en-US"},
            "back": {"text": "点心 diǎnxin (名)", "language": "zh-CN"}
        },
        {
            "front": {"text": "from the past to the present; always\nตั้งแต่ไหนแต่ไร, ไม่เคย...เลย", "language": "en-US"},
            "back": {"text": "从来 cónglái (副)", "language": "zh-CN"}
        },
        {
            "front": {"text": "afternoon nap\nงีบหลับตอนบ่าย", "language": "en-US"},
            "back": {"text": "午觉 wǔjiào (名)", "language": "zh-CN"}
        },
        {
            "front": {"text": "to swim\nว่ายน้ำ", "language": "en-US"},
            "back": {"text": "游泳 yóuyǒng (动)", "language": "zh-CN"}
        },
        {
            "front": {"text": "to go for a walk\nเดินเล่น", "language": "en-US"},
            "back": {"text": "散步 sàn bù (动)", "language": "zh-CN"}
        },
        {
            "front": {"text": "schoolwork; homework\nการบ้าน, งานที่ต้องเรียน", "language": "en-US"},
            "back": {"text": "功课 gōngkè (名)", "language": "zh-CN"}
        },
        {
            "front": {"text": "to remember\nจดจำ, บันทึก", "language": "en-US"},
            "back": {"text": "记 jì (动)", "language": "zh-CN"}
        },
        {
            "front": {"text": "used as the complement of a verb indicating fastness or steadiness\nอยู่กับที่, ติดแน่น (คำเสริมกริยา)", "language": "en-US"},
            "back": {"text": "住 zhù (动)", "language": "zh-CN"}
        },
        {
            "front": {"text": "usual; general; common\nทั่วไป, ปกติ", "language": "en-US"},
            "back": {"text": "一般 yìbān (副)", "language": "zh-CN"}
        },
        {
            "front": {"text": "to thank\nขอบคุณ, ซาบซึ้ง", "language": "en-US"},
            "back": {"text": "感谢 gǎnxiè (动)", "language": "zh-CN"}
        },
        {
            "front": {"text": "father and mother; parents\nบิดามารดา, พ่อแม่", "language": "en-US"},
            "back": {"text": "父母 fùmǔ (名)", "language": "zh-CN"}
        },
        {
            "front": {"text": "chance; opportunity\nโอกาส", "language": "en-US"},
            "back": {"text": "机会 jīhuì (名)", "language": "zh-CN"}
        },
        {
            "front": {"text": "original; at first\nเดิมที, แต่แรก", "language": "en-US"},
            "back": {"text": "原来 yuánlái (名, 形)", "language": "zh-CN"}
        },
        {
            "front": {"text": "to lengthen; to extend\nยืดออก, ขยายเวลา", "language": "en-US"},
            "back": {"text": "延长 yáncháng (动)", "language": "zh-CN"}
        },
        {
            "front": {"text": "to practice\nฝึกฝน, ฝึก", "language": "en-US"},
            "back": {"text": "练 liàn (动)", "language": "zh-CN"}
        },
        {
            "front": {"text": "qigong, a system of exercise\nชี่กง (การออกกำลังกายแบบหนึ่ง)", "language": "en-US"},
            "back": {"text": "气功 qìgōng (名)", "language": "zh-CN"}
        },
        {
            "front": {"text": "quite\nค่อนข้าง, พอสมควร", "language": "en-US"},
            "back": {"text": "好 hǎo (副)", "language": "zh-CN"}
        },
        {
            "front": {"text": "not sure; not regular\nไม่แน่, ไม่แน่นอน", "language": "en-US"},
            "back": {"text": "不一定 bù yídìng (名)", "language": "zh-CN"}
        },
        {
            "front": {"text": "hour\nชั่วโมง", "language": "en-US"},
            "back": {"text": "钟头 zhōngtóu (名)", "language": "zh-CN"}
        },
        {
            "front": {"text": "effect; result\nผล, ผลลัพธ์", "language": "en-US"},
            "back": {"text": "效果 xiàoguǒ (名)", "language": "zh-CN"}
        },
        {
            "front": {"text": "quite; rather\nค่อนข้าง, ทีเดียว", "language": "en-US"},
            "back": {"text": "挺 tǐng (副)", "language": "zh-CN"}
        },
        {
            "front": {"text": "benefit; advantage\nประโยชน์, ข้อดี", "language": "en-US"},
            "back": {"text": "好处 hǎochù (名)", "language": "zh-CN"}
        },
        {
            "front": {"text": "harm; disadvantage\nอันตราย, ข้อเสีย", "language": "en-US"},
            "back": {"text": "坏处 huàichù (名)", "language": "zh-CN"} 
        },
        {
            "front": {"text": "chronic disease\nโรคเรื้อรัง", "language": "en-US"},
            "back": {"text": "慢性病 mànxìngbìng (名)", "language": "zh-CN"}
        },
        {
            "front": {"text": "hypertension\nความดันโลหิตสูง", "language": "en-US"},
            "back": {"text": "高血压 gāoxuèyā (名)", "language": "zh-CN"}
        },
        {
            "front": {"text": "to suffer from insomnia\nนอนไม่หลับ", "language": "en-US"},
            "back": {"text": "失眠 shīmián (动)", "language": "zh-CN"}
        },
        {
            "front": {"text": "must; have to\nต้อง, จำเป็นต้อง", "language": "en-US"},
            "back": {"text": "必须 bìxū (副)", "language": "zh-CN"}
        },
        {
            "front": {"text": "to go fishing\nจับปลา, ตกปลา", "language": "en-US"},
            "back": {"text": "打鱼 dǎ yú (动)", "language": "zh-CN"}
        },
        {
            "front": {"text": "to dry (in the sun)\nตากแดด", "language": "en-US"},
            "back": {"text": "晒 shài (动)", "language": "zh-CN"}
        }
    ]
};

const cards = FLASHCARDS_DATA.flashcards;

// DOM 元素引用
const flashcardElement = document.getElementById('flashcard');
const questionContent = document.getElementById('question-content');
const answerContent = document.getElementById('answer-content');
const questionTypeHint = document.getElementById('question-type-hint');
const answerTypeHint = document.getElementById('answer-type-hint');
const flipButton = document.getElementById('flip-button');
const nextButton = document.getElementById('next-button');

// 当前显示的卡片数据
let currentCard = null;

// --- 游戏核心逻辑函数 ---

/**
 * 随机选择卡片，并更新 UI
 */
function loadNextCard() {
    // 1. 确保卡片是正面朝上
    flashcardElement.classList.remove('is-flipped');
    
    // 2. 随机选择一个新卡片
    currentCard = cards[Math.floor(Math.random() * cards.length)];

    // 3. 随机决定出题方向 (正面 or 背面)
    const showSide = Math.random() < 0.5 ? 'front' : 'back';

    let questionSide, answerSide;
    let questionHintText, answerHintText;

    if (showSide === 'front') {
        questionSide = currentCard.front.text;
        answerSide = currentCard.back.text;
        questionHintText = '英文/泰文释义 (Front)';
        answerHintText = '中文词汇 (Back)';
    } else {
        questionSide = currentCard.back.text;
        answerSide = currentCard.front.text;
        questionHintText = '中文词汇 (Back)';
        answerHintText = '英文/泰文释义 (Front)';
    }

    // 4. 更新卡片内容和提示
    questionTypeHint.textContent = `[问题类型: ${questionHintText}]`;
    questionContent.textContent = questionSide;
    
    answerTypeHint.textContent = `[答案类型: ${answerHintText}]`;
    answerContent.textContent = answerSide;
}

/**
 * 切换卡片的翻转状态
 */
function flipCard() {
    flashcardElement.classList.toggle('is-flipped');
}


// --- 事件监听器 ---

// 绑定按钮点击事件
flipButton.addEventListener('click', flipCard);
nextButton.addEventListener('click', loadNextCard);


// --- 游戏启动 ---
document.addEventListener('DOMContentLoaded', () => {
    loadNextCard(); // 页面加载完成后，立即加载第一张卡片
});