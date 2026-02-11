// ============================================
//  DARK PSYCHOLOGY QUIZ – SELF IMPROVEMENT
//  2026 Digital Style
// ============================================

// ============================================
// 1. QUIZ DATA — 5 ROUNDS × 8 QUESTIONS = 40
// ============================================

const quizData = [
    // ══════ ROUND 1: SELF-AWARENESS ══════
    {
        round: 1,
        roundName: "Self-Awareness",
        roundIcon: "🔍",
        questions: [
            {
                q: "How often do you feel stressed without any clear reason?",
                options: [
                    { en: "Rarely — I stay calm", ur: "شاذ و نادر — میں پرسکون رہتا ہوں" },
                    { en: "Sometimes — depends on the day", ur: "کبھی کبھی — دن پر منحصر ہے" },
                    { en: "Often — it sneaks up on me", ur: "اکثر — خود بخود آ جاتا ہے" },
                    { en: "Almost always — constant weight", ur: "تقریباً ہمیشہ — مسلسل بوجھ" }
                ]
            },
            {
                q: "Do you know what truly makes you happy versus what you think should?",
                options: [
                    { en: "Yes — I've thought deeply about it", ur: "ہاں — میں نے گہرائی سے سوچا ہے" },
                    { en: "Somewhat — still figuring it out", ur: "کسی حد تک — ابھی سمجھ رہا ہوں" },
                    { en: "Not really — I follow what others value", ur: "نہیں — جو دوسرے اہم سمجھتے ہیں وہ کرتا ہوں" },
                    { en: "I have no idea what makes me happy", ur: "مجھے نہیں پتا کیا مجھے خوش کرتا ہے" }
                ]
            },
            {
                q: "When you look in the mirror, do you see who you actually are?",
                options: [
                    { en: "Yes — I accept myself fully", ur: "ہاں — میں خود کو مکمل قبول کرتا ہوں" },
                    { en: "Mostly — with some doubts", ur: "زیادہ تر — کچھ شکوک کے ساتھ" },
                    { en: "I see a mask I've built", ur: "ایک نقاب نظر آتا ہے جو میں نے بنایا" },
                    { en: "I avoid looking too closely", ur: "قریب سے دیکھنے سے بچتا ہوں" }
                ]
            },
            {
                q: "Can you identify when someone is manipulating you?",
                options: [
                    { en: "Yes — I spot patterns quickly", ur: "ہاں — میں فوراً نمونے پہچان لیتا ہوں" },
                    { en: "Sometimes — after some time", ur: "کبھی کبھی — کچھ وقت بعد" },
                    { en: "Rarely — I realize too late", ur: "شاذ و نادر — بہت دیر سے سمجھ آتا ہے" },
                    { en: "I don't think anyone manipulates me", ur: "مجھے نہیں لگتا کوئی مجھے جوڑ توڑ کرتا ہے" }
                ]
            },
            {
                q: "Do you understand why you react the way you do in conflicts?",
                options: [
                    { en: "Yes — I've analyzed my patterns", ur: "ہاں — میں نے اپنے نمونے جانچے ہیں" },
                    { en: "Partially — some reactions confuse me", ur: "جزوی طور پر — کچھ ردعمل مجھے الجھاتے ہیں" },
                    { en: "Not really — I just react", ur: "نہیں — بس ردعمل دے دیتا ہوں" },
                    { en: "I avoid conflicts entirely", ur: "تصادم سے بالکل بچتا ہوں" }
                ]
            },
            {
                q: "How aware are you of your daily thought patterns?",
                options: [
                    { en: "Very — I observe my thoughts regularly", ur: "بہت — باقاعدگی سے خیالات کا مشاہدہ کرتا ہوں" },
                    { en: "Somewhat — I notice the big ones", ur: "کسی حد تک — بڑے خیالات نوٹ کرتا ہوں" },
                    { en: "Barely — thoughts just flow", ur: "مشکل سے — خیالات بس بہتے ہیں" },
                    { en: "I never pay attention to my thoughts", ur: "اپنے خیالات پر کبھی توجہ نہیں دیتا" }
                ]
            },
            {
                q: "Do you know the difference between your needs and your wants?",
                options: [
                    { en: "Clearly — I prioritize needs first", ur: "واضح طور پر — ضروریات پہلے ہیں" },
                    { en: "Usually — but wants sneak in", ur: "عام طور پر — مگر خواہشات آ جاتی ہیں" },
                    { en: "They blur together often", ur: "اکثر ایک دوسرے میں مل جاتی ہیں" },
                    { en: "I chase wants and ignore needs", ur: "خواہشات پیچھے بھاگتا ہوں ضروریات نظرانداز" }
                ]
            },
            {
                q: "When was the last time you honestly evaluated yourself?",
                options: [
                    { en: "Today or this week", ur: "آج یا اس ہفتے" },
                    { en: "Within the past month", ur: "پچھلے مہینے میں" },
                    { en: "Months ago — can't remember", ur: "مہینے پہلے — یاد نہیں" },
                    { en: "I never evaluate myself", ur: "کبھی اپنا جائزہ نہیں لیتا" }
                ]
            }
        ]
    },

    // ══════ ROUND 2: BEHAVIORAL PATTERNS ══════
    {
        round: 2,
        roundName: "Behavioral Patterns",
        roundIcon: "🧩",
        questions: [
            {
                q: "Do you repeat the same mistakes even after recognizing them?",
                options: [
                    { en: "Rarely — I learn and adapt", ur: "شاذ و نادر — سیکھتا اور ڈھلتا ہوں" },
                    { en: "Sometimes — old habits die hard", ur: "کبھی کبھی — پرانی عادتیں مشکل سے جاتی ہیں" },
                    { en: "Often — I know but can't stop", ur: "اکثر — جانتا ہوں مگر رک نہیں پاتا" },
                    { en: "I don't even notice repeating them", ur: "دہرانا نوٹ بھی نہیں ہوتا" }
                ]
            },
            {
                q: "How do you handle uncomfortable silence in conversations?",
                options: [
                    { en: "I'm comfortable with silence", ur: "خاموشی میں آرام محسوس کرتا ہوں" },
                    { en: "I wait for the other person", ur: "دوسرے شخص کا انتظار کرتا ہوں" },
                    { en: "I fill it with random talk", ur: "بے ترتیب باتوں سے بھر دیتا ہوں" },
                    { en: "I panic and leave the situation", ur: "گھبرا جاتا ہوں اور نکل جاتا ہوں" }
                ]
            },
            {
                q: "When someone gives you unsolicited advice, what do you do?",
                options: [
                    { en: "Listen, evaluate, then decide", ur: "سنتا ہوں، جانچتا ہوں، پھر فیصلہ" },
                    { en: "Nod politely but ignore it", ur: "ادب سے سر ہلاتا ہوں مگر نظرانداز" },
                    { en: "Get annoyed or defensive", ur: "چڑ جاتا ہوں یا دفاعی ہو جاتا ہوں" },
                    { en: "Follow it without thinking", ur: "بنا سوچے عمل کر لیتا ہوں" }
                ]
            },
            {
                q: "Do you procrastinate on tasks that matter most?",
                options: [
                    { en: "Never — important things come first", ur: "کبھی نہیں — اہم چیزیں پہلے" },
                    { en: "Occasionally — but I catch myself", ur: "کبھی کبھار — مگر خود کو پکڑ لیتا ہوں" },
                    { en: "Frequently — I work under last-minute panic", ur: "بار بار — آخری لمحے کی گھبراہٹ میں کام کرتا ہوں" },
                    { en: "Always — I avoid them completely", ur: "ہمیشہ — مکمل طور پر ٹال دیتا ہوں" }
                ]
            },
            {
                q: "How do you behave when you know no one is watching?",
                options: [
                    { en: "Exactly the same as always", ur: "بالکل ویسا ہی جیسے ہمیشہ" },
                    { en: "Slightly more relaxed", ur: "تھوڑا زیادہ آرام سے" },
                    { en: "Very different — I drop the act", ur: "بہت مختلف — نقاب اتار دیتا ہوں" },
                    { en: "I become a completely different person", ur: "بالکل مختلف شخص بن جاتا ہوں" }
                ]
            },
            {
                q: "Do you say yes to things you actually want to say no to?",
                options: [
                    { en: "No — I'm honest about boundaries", ur: "نہیں — حدود کے بارے میں ایمانداری سے" },
                    { en: "Occasionally — to keep peace", ur: "کبھی کبھار — امن کے لیے" },
                    { en: "Often — I can't disappoint people", ur: "اکثر — لوگوں کو مایوس نہیں کر سکتا" },
                    { en: "Always — saying no terrifies me", ur: "ہمیشہ — نہیں کہنا خوفزدہ کرتا ہے" }
                ]
            },
            {
                q: "What do you do when you're emotionally overwhelmed?",
                options: [
                    { en: "I pause, breathe, and process", ur: "رکتا ہوں، سانس لیتا ہوں، سوچتا ہوں" },
                    { en: "I distract myself temporarily", ur: "عارضی طور پر توجہ بٹا لیتا ہوں" },
                    { en: "I shut down and isolate", ur: "بند ہو جاتا ہوں اور الگ ہو جاتا ہوں" },
                    { en: "I lash out at others", ur: "دوسروں پر غصہ نکال دیتا ہوں" }
                ]
            },
            {
                q: "Are your daily habits aligned with your long-term goals?",
                options: [
                    { en: "Yes — every habit is intentional", ur: "ہاں — ہر عادت ارادی ہے" },
                    { en: "Some are, some aren't", ur: "کچھ ہیں، کچھ نہیں" },
                    { en: "Not really — I'm on autopilot", ur: "نہیں — آٹو پائلٹ پر ہوں" },
                    { en: "I don't have long-term goals", ur: "طویل مدتی اہداف نہیں ہیں" }
                ]
            }
        ]
    },

    // ══════ ROUND 3: PROMISE & GROWTH ══════
    {
        round: 3,
        roundName: "Promise & Growth",
        roundIcon: "🌱",
        questions: [
            {
                q: "Do you believe people can genuinely change?",
                options: [
                    { en: "Yes — with effort and awareness", ur: "ہاں — کوشش اور آگاہی سے" },
                    { en: "Sometimes — depends on the person", ur: "کبھی کبھی — شخص پر منحصر" },
                    { en: "Rarely — most people stay the same", ur: "شاذ و نادر — لوگ ویسے ہی رہتے ہیں" },
                    { en: "No — people never change", ur: "نہیں — لوگ کبھی نہیں بدلتے" }
                ]
            },
            {
                q: "What's the hardest promise to keep?",
                options: [
                    { en: "Promises to yourself", ur: "اپنے آپ سے وعدے" },
                    { en: "Promises to family", ur: "خاندان سے وعدے" },
                    { en: "Promises to friends", ur: "دوستوں سے وعدے" },
                    { en: "All promises are equally hard", ur: "سب وعدے برابر مشکل ہیں" }
                ]
            },
            {
                q: "If your future self could send you one message, what would it say?",
                options: [
                    { en: "Keep going — it gets better", ur: "جاری رکھو — بہتر ہوگا" },
                    { en: "Stop wasting time on wrong things", ur: "غلط چیزوں پر وقت ضائع کرنا بند کرو" },
                    { en: "Trust yourself more", ur: "اپنے آپ پر زیادہ بھروسہ کرو" },
                    { en: "Take care of your health", ur: "اپنی صحت کا خیال رکھو" }
                ]
            },
            {
                q: "What's the one habit you wish you could build permanently?",
                options: [
                    { en: "Consistent discipline", ur: "مستقل نظم" },
                    { en: "Better emotional control", ur: "بہتر جذباتی قابو" },
                    { en: "Reading and learning daily", ur: "روزانہ پڑھنا اور سیکھنا" },
                    { en: "Waking up early", ur: "جلدی جاگنا" }
                ]
            },
            {
                q: "Do you forgive yourself as easily as you forgive others?",
                options: [
                    { en: "Yes — self-compassion matters", ur: "ہاں — خود پر رحم ضروری ہے" },
                    { en: "I try to, but it's harder", ur: "کوشش کرتا ہوں مگر مشکل ہے" },
                    { en: "No — I'm very hard on myself", ur: "نہیں — اپنے آپ پر بہت سخت ہوں" },
                    { en: "I don't forgive either easily", ur: "کسی کو آسانی سے معاف نہیں کرتا" }
                ]
            },
            {
                q: "Pata hai aaj kaunsa din tha? (Do you know what day it was today?)",
                options: [
                    { en: "Promise Day!", ur: "وعدے کا دن!" },
                    { en: "Just another day", ur: "بس ایک اور دن" },
                    { en: "I don't track these days", ur: "ان دنوں کا حساب نہیں رکھتا" },
                    { en: "Self Improvement Day!", ur: "خود اصلاحی دن!" }
                ]
            },
            {
                q: "What would you promise to your past self?",
                options: [
                    { en: "I'll make every struggle worth it", ur: "ہر مشکل کو قابلِ قدر بناؤں گا" },
                    { en: "I'll stop repeating your mistakes", ur: "تمہاری غلطیاں دہرانا بند کروں گا" },
                    { en: "I'll become who you dreamed of", ur: "وہ بنوں گا جس کا تم نے خواب دیکھا" },
                    { en: "I'll protect your peace", ur: "تمہارے سکون کی حفاظت کروں گا" }
                ]
            },
            {
                q: "Are you ready to promise yourself real growth?",
                options: [
                    { en: "Absolutely — starting now", ur: "بالکل — ابھی سے شروع" },
                    { en: "I think so — let me try", ur: "لگتا ہے — کوشش کرتا ہوں" },
                    { en: "I need more time to decide", ur: "فیصلے کے لیے مزید وقت چاہیے" },
                    { en: "I'm not sure I can", ur: "مجھے یقین نہیں کہ کر سکتا ہوں" }
                ]
            }
        ]
    },

    // ══════ ROUND 4: PSYCHOLOGICAL TEASING ══════
    {
        round: 4,
        roundName: "Mind Games",
        roundIcon: "🎭",
        questions: [
            {
                q: "Do you sometimes feel confused about who you really are?",
                options: [
                    { en: "Never — I know myself deeply", ur: "کبھی نہیں — اپنے آپ کو گہرائی سے جانتا ہوں" },
                    { en: "Occasionally — normal confusion", ur: "کبھی کبھار — عام الجھن" },
                    { en: "Often — identity feels like a puzzle", ur: "اکثر — شناخت پہیلی لگتی ہے" },
                    { en: "Always — who even am I?", ur: "ہمیشہ — میں ہوں بھی کون؟" }
                ]
            },
            {
                q: "If I told you this quiz knows you better than you know yourself…",
                options: [
                    { en: "I'd say prove it", ur: "کہوں گا ثابت کرو" },
                    { en: "I'd be slightly nervous", ur: "تھوڑا گھبرا جاؤں گا" },
                    { en: "I'd believe it — this is scary accurate", ur: "مان جاؤں گا — خوفناک حد تک درست ہے" },
                    { en: "Nothing can know me better than me", ur: "مجھ سے بہتر مجھے کوئی نہیں جان سکتا" }
                ]
            },
            {
                q: "You're reading this question but are you actually thinking about it?",
                options: [
                    { en: "Yes — deeply analyzing every word", ur: "ہاں — ہر لفظ کا گہرا تجزیہ" },
                    { en: "Kind of — half attention", ur: "کسی حد تک — آدھی توجہ" },
                    { en: "Not really — just clicking options", ur: "نہیں — بس آپشن دبا رہا ہوں" },
                    { en: "Wait, what was the question?", ur: "رکو، سوال کیا تھا؟" }
                ]
            },
            {
                q: "Do you think other people see through your 'confident' persona?",
                options: [
                    { en: "I don't have a persona — I'm genuine", ur: "میرا کوئی بناوٹی روپ نہیں — اصلی ہوں" },
                    { en: "Maybe some observant ones", ur: "شاید کچھ ذہین لوگ" },
                    { en: "Probably — but I can't stop acting", ur: "شاید — مگر اداکاری بند نہیں کر سکتا" },
                    { en: "Everyone sees through everyone", ur: "سب سب کو دیکھ لیتے ہیں" }
                ]
            },
            {
                q: "How many of your social media posts are actually how you feel?",
                options: [
                    { en: "All of them — I'm authentic online", ur: "سب — آن لائن بھی اصلی ہوں" },
                    { en: "Most of them — with small filters", ur: "زیادہ تر — چھوٹے فلٹرز کے ساتھ" },
                    { en: "Few of them — it's a highlight reel", ur: "کم — یہ بہترین لمحات کی ریل ہے" },
                    { en: "None — my online self is a character", ur: "کوئی نہیں — آن لائن شخصیت ایک کردار ہے" }
                ]
            },
            {
                q: "Right now at this moment, are you being completely honest with yourself?",
                options: [
                    { en: "Yes — raw and unfiltered", ur: "ہاں — بالکل سچا اور بے نقاب" },
                    { en: "Mostly — small lies here and there", ur: "زیادہ تر — چھوٹے جھوٹ یہاں وہاں" },
                    { en: "Not sure — self-deception is tricky", ur: "یقین نہیں — خود فریبی مشکل ہے" },
                    { en: "Probably not — but does anyone?", ur: "شاید نہیں — مگر کوئی ہوتا ہے کیا؟" }
                ]
            },
            {
                q: "If this quiz could reveal one truth about you, would you want to know?",
                options: [
                    { en: "Yes — truth is always better", ur: "ہاں — سچ ہمیشہ بہتر ہے" },
                    { en: "Depends on the truth", ur: "سچ پر منحصر ہے" },
                    { en: "No — some things should stay hidden", ur: "نہیں — کچھ چیزیں چھپی رہنی چاہئیں" },
                    { en: "I already know my truths", ur: "اپنے سچ پہلے سے جانتا ہوں" }
                ]
            },
            {
                q: "Do you think answering these questions is changing how you feel right now?",
                options: [
                    { en: "Yes — I feel more reflective", ur: "ہاں — زیادہ سوچنے لگا ہوں" },
                    { en: "Slightly — something shifted", ur: "تھوڑا — کچھ بدلا ہے" },
                    { en: "No — it's just a quiz", ur: "نہیں — یہ صرف ایک کوئز ہے" },
                    { en: "I didn't expect it to, but it is", ur: "توقع نہیں تھی مگر ہو رہا ہے" }
                ]
            }
        ]
    },

    // ══════ ROUND 5: TWIST & REVELATION ══════
    {
        round: 5,
        roundName: "The Revelation",
        roundIcon: "✨",
        questions: [
            {
                q: "What do you think is the real purpose of this quiz?",
                options: [
                    { en: "To make me think about myself", ur: "مجھے اپنے بارے میں سوچنے پر مجبور کرنا" },
                    { en: "Entertainment with a message", ur: "پیغام کے ساتھ تفریح" },
                    { en: "To collect my psychological data", ur: "نفسیاتی ڈیٹا جمع کرنا" },
                    { en: "I have no idea", ur: "مجھے کوئی اندازہ نہیں" }
                ]
            },
            {
                q: "Which emotion did you feel most while taking this quiz?",
                options: [
                    { en: "Curiosity — I wanted to know more", ur: "تجسس — مزید جاننا چاہتا تھا" },
                    { en: "Discomfort — some questions hit hard", ur: "بے آرامی — کچھ سوالات تکلیف دہ تھے" },
                    { en: "Calm — it felt therapeutic", ur: "سکون — علاج جیسا لگا" },
                    { en: "Nothing special — just clicking", ur: "کچھ خاص نہیں — بس کلک کر رہا تھا" }
                ]
            },
            {
                q: "Would you share your honest answers with someone you trust?",
                options: [
                    { en: "Yes — vulnerability is strength", ur: "ہاں — کمزوری دکھانا طاقت ہے" },
                    { en: "Some answers, not all", ur: "کچھ جوابات، سب نہیں" },
                    { en: "No — these stay with me", ur: "نہیں — یہ میرے پاس رہیں گے" },
                    { en: "I don't have anyone I trust that much", ur: "اتنا اعتماد کسی پر نہیں" }
                ]
            },
            {
                q: "If you could redesign your personality today, what would you change first?",
                options: [
                    { en: "My patience — I need more of it", ur: "صبر — مجھے اس کی زیادہ ضرورت ہے" },
                    { en: "My confidence — make it unshakable", ur: "اعتماد — اسے ناقابلِ شکست بنانا" },
                    { en: "My discipline — make it consistent", ur: "نظم — اسے مستقل بنانا" },
                    { en: "Nothing — I'd accept myself as I am", ur: "کچھ نہیں — جیسا ہوں قبول کروں گا" }
                ]
            },
            {
                q: "The person who made this quiz — what do you think they're like?",
                options: [
                    { en: "Creative and thoughtful", ur: "تخلیقی اور سوچنے والا" },
                    { en: "Probably overthinker themselves", ur: "شاید خود زیادہ سوچنے والا" },
                    { en: "Someone who cares about growth", ur: "کوئی جو ترقی کی فکر کرتا ہے" },
                    { en: "Just a programmer having fun", ur: "بس ایک پروگرامر مزے کر رہا ہے" }
                ]
            },
            {
                q: "What's the most powerful form of self-improvement?",
                options: [
                    { en: "Brutal self-honesty", ur: "بے رحم خود ایمانداری" },
                    { en: "Consistent small actions", ur: "مستقل چھوٹے عمل" },
                    { en: "Learning from mistakes", ur: "غلطیوں سے سیکھنا" },
                    { en: "All of the above", ur: "مندرجہ بالا سب" }
                ]
            },
            {
                q: "After 40 questions, do you feel like you know yourself better?",
                options: [
                    { en: "Yes — this was a mirror", ur: "ہاں — یہ آئینہ تھا" },
                    { en: "A little — it sparked something", ur: "تھوڑا — کچھ جگا دیا" },
                    { en: "Not sure yet — need to process", ur: "ابھی یقین نہیں — سوچنا ہے" },
                    { en: "No — but I enjoyed the journey", ur: "نہیں — مگر سفر اچھا لگا" }
                ]
            },
            {
                q: "Do you know what I like the most?",
                options: [
                    { en: "Coding 💻", ur: "کوڈنگ 💻" },
                    { en: "Designing 🎨", ur: "ڈیزائننگ 🎨" },
                    { en: "Colors 🌈", ur: "رنگ 🌈" },
                    { en: "Animations ✨", ur: "اینیمیشنز ✨" }
                ],
                isFinal: true
            }
        ]
    }
];

// Feedback tips per round
const roundFeedback = {
    1: {
        title: "Self-Awareness Analysis",
        tips: [
            { icon: "🔍", text: "Self-awareness is the foundation of all growth. The fact that you're here means you've already started." },
            { icon: "💡", text: "Try journaling for 5 minutes daily — it dramatically increases self-understanding." },
            { icon: "🧠", text: "Your patterns reveal your priorities. Watch what you do, not what you say." }
        ]
    },
    2: {
        title: "Behavioral Pattern Insights",
        tips: [
            { icon: "🔄", text: "Recognizing patterns is the first step. Breaking them requires consistent micro-decisions." },
            { icon: "⚡", text: "Your autopilot behaviors consume 40% of your day. Make them work FOR you." },
            { icon: "🎯", text: "Align one small daily habit with your biggest goal. That's where change starts." }
        ]
    },
    4: {
        title: "Psychological Mirror",
        tips: [
            { icon: "🪞", text: "If any question made you uncomfortable — that's exactly where growth lives." },
            { icon: "🧩", text: "The gap between who you show and who you are is your growth opportunity." },
            { icon: "💪", text: "Being honest with yourself is the hardest and most rewarding skill." }
        ]
    }
};


// ============================================
// 2. STATE
// ============================================

let currentMode = 'normal';
let currentRound = 0;
let currentQ = 0;
let totalAnswered = 0;
let answered = false;
let soundEnabled = false;
let audioCtx = null;


// ============================================
// 3. PARTICLE CANVAS
// ============================================

const canvas = document.getElementById('bgCanvas');
const ctx = canvas.getContext('2d');
let particles = [];

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

class Particle {
    constructor() { this.reset(); }
    reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 1.5 + 0.3;
        this.vx = (Math.random() - 0.5) * 0.25;
        this.vy = (Math.random() - 0.5) * 0.25;
        this.opacity = Math.random() * 0.35 + 0.05;
        this.pulse = Math.random() * 0.006 + 0.002;
        this.growing = Math.random() > 0.5;
    }
    update() {
        this.x += this.vx;
        this.y += this.vy;
        this.growing ? (this.opacity += this.pulse) : (this.opacity -= this.pulse);
        if (this.opacity >= 0.5) this.growing = false;
        if (this.opacity <= 0.03) this.growing = true;
        if (this.x < -5 || this.x > canvas.width + 5 || this.y < -5 || this.y > canvas.height + 5) this.reset();
    }
    draw() {
        ctx.save();
        ctx.globalAlpha = this.opacity;
        const style = getComputedStyle(document.documentElement);
        ctx.fillStyle = style.getPropertyValue('--particle-color').trim() || '#a78bfa';
        ctx.shadowColor = ctx.fillStyle;
        ctx.shadowBlur = 6;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    }
}

for (let i = 0; i < 70; i++) particles.push(new Particle());

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => { p.update(); p.draw(); });
    requestAnimationFrame(animateParticles);
}
animateParticles();


// ============================================
// 4. SOUND
// ============================================

function initAudio() {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
}

function playTone(freq, dur, type, vol) {
    if (!soundEnabled || !audioCtx) return;
    try {
        const o = audioCtx.createOscillator();
        const g = audioCtx.createGain();
        o.connect(g); g.connect(audioCtx.destination);
        o.type = type || 'sine';
        o.frequency.value = freq;
        g.gain.setValueAtTime(vol || 0.06, audioCtx.currentTime);
        g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + dur);
        o.start(audioCtx.currentTime);
        o.stop(audioCtx.currentTime + dur);
    } catch(e) {}
}

function playClick() { playTone(500, 0.12, 'sine', 0.05); }
function playSelect() {
    playTone(440, 0.12, 'sine', 0.05);
    setTimeout(() => playTone(554, 0.12, 'sine', 0.04), 80);
}
function playComplete() {
    [440, 554, 659, 880].forEach((f, i) =>
        setTimeout(() => playTone(f, 0.3, 'sine', 0.05), i * 120)
    );
}

function toggleSound() {
    initAudio();
    soundEnabled = !soundEnabled;
    document.getElementById('soundBtn').textContent = soundEnabled ? '🔊' : '🔇';
    if (soundEnabled) playTone(520, 0.12, 'sine', 0.04);
}


// ============================================
// 5. CONFETTI
// ============================================

function launchConfetti(count) {
    const layer = document.getElementById('confettiLayer');
    const colors = ['#a78bfa', '#f9a8d4', '#67e8f9', '#fde68a', '#86efac', '#c4b5fd', '#fca5a5'];
    for (let i = 0; i < (count || 50); i++) {
        setTimeout(() => {
            const p = document.createElement('div');
            p.className = 'confetti-piece';
            p.style.left = Math.random() * 100 + '%';
            p.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            p.style.width = (Math.random() * 8 + 4) + 'px';
            p.style.height = (Math.random() * 8 + 4) + 'px';
            p.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
            p.style.animationDuration = (Math.random() * 2 + 2) + 's';
            layer.appendChild(p);
            setTimeout(() => p.remove(), 4500);
        }, i * 40);
    }
}


// ============================================
// 6. MODE SELECTION
// ============================================

function selectMode(mode) {
    currentMode = mode;
    document.documentElement.setAttribute('data-mode', mode);

    document.querySelectorAll('.mode-card').forEach(c => c.classList.remove('active'));
    document.querySelector('.mode-card[data-mode="' + mode + '"]').classList.add('active');

    const labels = { soft: 'Soft Mode', normal: 'Normal Mode', relaxing: 'Relaxing Mode' };
    document.getElementById('modeLabel').textContent = labels[mode];

    playClick();
}


// ============================================
// 7. SCREEN MANAGEMENT
// ============================================

function showScreen(id) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    setTimeout(() => document.getElementById(id).classList.add('active'), 120);
}


// ============================================
// 8. BEGIN JOURNEY
// ============================================

function beginJourney() {
    initAudio();
    playClick();

    currentRound = 0;
    currentQ = 0;
    totalAnswered = 0;

    showScreen('quizScreen');
    loadQuestion();
    launchConfetti(30);
}


// ============================================
// 9. LOAD QUESTION
// ============================================

function loadQuestion() {
    answered = false;

    const round = quizData[currentRound];
    const question = round.questions[currentQ];
    const totalQuestions = 40;
    const globalQ = totalAnswered + 1;

    // Header
    document.getElementById('roundValue').textContent = round.round + ' / 5';
    document.getElementById('qValue').textContent = globalQ + ' / ' + totalQuestions;
    document.getElementById('progressFill').style.width = ((totalAnswered / totalQuestions) * 100) + '%';
    document.getElementById('answeredCount').textContent = totalAnswered;

    // Round title
    document.getElementById('rtbIcon').textContent = round.roundIcon;
    document.getElementById('rtbText').textContent = 'Round ' + round.round + ': ' + round.roundName;

    // Question
    document.getElementById('qNumber').textContent = 'Q' + globalQ;
    document.getElementById('qText').textContent = question.q;

    // Options
    const container = document.getElementById('optionsContainer');
    container.innerHTML = '';

    const letters = ['A', 'B', 'C', 'D'];

    question.options.forEach(function(opt, i) {
        const item = document.createElement('div');
        item.className = 'option-item';

        // Main clickable area
        const main = document.createElement('button');
        main.className = 'opt-main';
        main.innerHTML =
            '<span class="opt-letter">' + letters[i] + '</span>' +
            '<span class="opt-label">' + opt.en + '</span>';
        main.addEventListener('click', function() { selectAnswer(i, main); });

        // Urdu button
        const urduBtn = document.createElement('button');
        urduBtn.className = 'opt-urdu-btn';
        urduBtn.innerHTML = 'اُ <span class="urdu-tooltip">' + opt.ur + '</span>';
        urduBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            // Close all other tooltips
            document.querySelectorAll('.opt-urdu-btn').forEach(b => {
                if (b !== urduBtn) b.classList.remove('show-urdu');
            });
            urduBtn.classList.toggle('show-urdu');
            playClick();
        });

        item.appendChild(main);
        item.appendChild(urduBtn);
        container.appendChild(item);
    });

    // Animate
    const card = document.getElementById('questionCard');
    card.classList.remove('slide-in');
    container.classList.remove('slide-in');
    setTimeout(() => {
        card.classList.add('slide-in');
        container.classList.add('slide-in');
    }, 10);
}


// ============================================
// 10. SELECT ANSWER
// ============================================

function selectAnswer(idx, btn) {
    if (answered) return;
    answered = true;

    playSelect();

    // Highlight selected
    document.querySelectorAll('.opt-main').forEach(b => b.classList.add('disabled'));
    btn.classList.add('selected');
    btn.classList.remove('disabled');

    totalAnswered++;
    document.getElementById('answeredCount').textContent = totalAnswered;

    // Next
    setTimeout(function() {
        currentQ++;

        if (currentQ >= quizData[currentRound].questions.length) {
            // Round complete
            currentQ = 0;
            const justFinishedRound = quizData[currentRound].round;

            currentRound++;

            // Check if it was round 3 → show Promise screen
            if (justFinishedRound === 3) {
                showPromiseScreen();
                return;
            }

            // Check if we should show feedback (after round 1, 2, or 4)
            if (roundFeedback[justFinishedRound]) {
                showFeedbackScreen(justFinishedRound);
                return;
            }

            // Check if quiz is over
            if (currentRound >= quizData.length) {
                showFinalScreen();
                return;
            }

            loadQuestion();
        } else {
            // Check if this is the final question
            const q = quizData[currentRound].questions[currentQ - 1];
            if (q && q.isFinal) {
                showFinalScreen();
                return;
            }
            loadQuestion();
        }
    }, 1000);
}


// ============================================
// 11. FEEDBACK SCREEN
// ============================================

function showFeedbackScreen(roundNum) {
    const fb = roundFeedback[roundNum];
    showScreen('feedbackScreen');

    document.getElementById('fbSubtitle').textContent = fb.title;

    const tipsContainer = document.getElementById('fbTips');
    tipsContainer.innerHTML = '';

    fb.tips.forEach(function(tip, i) {
        const div = document.createElement('div');
        div.className = 'fb-tip';
        div.style.animationDelay = (0.3 + i * 0.15) + 's';
        div.innerHTML =
            '<span class="fb-tip-icon">' + tip.icon + '</span>' +
            '<span class="fb-tip-text">' + tip.text + '</span>';
        tipsContainer.appendChild(div);
    });
}

function continueFromFeedback() {
    playClick();

    if (currentRound >= quizData.length) {
        showFinalScreen();
    } else {
        showScreen('quizScreen');
        loadQuestion();
    }
}


// ============================================
// 12. PROMISE SCREEN
// ============================================

function showPromiseScreen() {
    showScreen('promiseScreen');
    launchConfetti(60);
    playComplete();

    const charL = document.getElementById('charLeft');
    const charR = document.getElementById('charRight');
    const heart = document.getElementById('mergeHeart');
    const title = document.getElementById('promiseTitle');

    // Reset
    charL.className = 'character char-left';
    charR.className = 'character char-right';
    heart.className = 'merge-heart';
    title.className = 'promise-title';

    // Step 1: Characters appear
    setTimeout(() => {
        charL.classList.add('visible');
        charR.classList.add('visible');
    }, 500);

    // Step 2: Characters merge
    setTimeout(() => {
        charL.classList.add('merged');
        charR.classList.add('merged');
    }, 2000);

    // Step 3: Heart appears
    setTimeout(() => {
        heart.classList.add('visible');
    }, 2800);

    // Step 4: Title appears
    setTimeout(() => {
        title.classList.add('visible');
        launchConfetti(40);
    }, 3500);
}

function continueFromPromise() {
    playClick();

    if (currentRound >= quizData.length) {
        showFinalScreen();
    } else {
        showScreen('quizScreen');
        loadQuestion();
    }
}


// ============================================
// 13. FINAL SCREEN
// ============================================

function showFinalScreen() {
    showScreen('finalScreen');
    playComplete();
    launchConfetti(80);

    const modeNames = { soft: 'Soft', normal: 'Normal', relaxing: 'Relaxing' };
    document.getElementById('fTotal').textContent = totalAnswered;
    document.getElementById('fMode').textContent = modeNames[currentMode];

    setTimeout(() => launchConfetti(40), 1500);
    setTimeout(() => launchConfetti(30), 3000);
}


// ============================================
// 14. RESTART
// ============================================

function restartQuiz() {
    playClick();
    currentRound = 0;
    currentQ = 0;
    totalAnswered = 0;
    showScreen('welcomeScreen');
}


// ============================================
// 15. INIT — WELCOME ALERT
// ============================================

window.addEventListener('load', function() {
    setTimeout(function() {
        alert('Welcome! 🧠\n\nExplore your mind safely and learn to improve yourself.\n\nThis is your journey of self-awareness.');
    }, 500);
    launchConfetti(25);
});