// Data for "What kind of programmer are you?" quiz
const programmerQuiz = {
    id: 'programmer',
    title: 'أي نوع من المبرمجين أنت؟',
    questions: [
        {
            text: 'عندما تبدأ في مشروع جديد، ما هو أول شيء تفكر فيه؟',
            options: [
                { id: 'opt1', text: 'كيف سيبدو التصميم وتجربة المستخدم.', type: 'frontend', icon: 'fa-palette' },
                { id: 'opt2', text: 'هيكلة قواعد البيانات وسرعة الخادم.', type: 'backend', icon: 'fa-database' },
                { id: 'opt3', text: 'كيفية تدريب نموذج ليقوم بالعمل بدلاً مني.', type: 'ai', icon: 'fa-brain' }
            ]
        },
        {
            text: 'ما هو الخطأ (Bug) الذي يزعجك أكثر؟',
            options: [
                { id: 'opt1', text: 'عنصر غير متحاذي بـ 1 بيكسل في الشاشة.', type: 'frontend', icon: 'fa-border-none' },
                { id: 'opt2', text: 'استعلام SQL يستغرق وقتاً طويلاً.', type: 'backend', icon: 'fa-stopwatch' },
                { id: 'opt3', text: 'النموذج يهلوس وبدقة ضعيفة.', type: 'ai', icon: 'fa-robot' }
            ]
        },
        {
            text: 'أداتك المفضلة للعمل؟',
            options: [
                { id: 'opt1', text: 'Figma و Chrome DevTools.', type: 'frontend', icon: 'fa-chrome' },
                { id: 'opt2', text: 'Docker, Postman أو Terminal.', type: 'backend', icon: 'fa-terminal' },
                { id: 'opt3', text: 'Jupyter Notebook و Google Colab.', type: 'ai', icon: 'fa-python' }
            ]
        },
        {
            text: 'لو كنت تستطيع إضافة ميزة سحرية لكودك، ستكون:',
            options: [
                { id: 'opt1', text: 'حركات (Animations) تعمل بسلاسة دائماً.', type: 'frontend', icon: 'fa-wand-magic-sparkles' },
                { id: 'opt2', text: 'خوادم لا تتوقف أبداً (100% Uptime).', type: 'backend', icon: 'fa-server' },
                { id: 'opt3', text: 'خوارزمية تتوقع المشكلة قبل حدوثها.', type: 'ai', icon: 'fa-lightbulb' }
            ]
        },
        {
            text: 'كيف تصف بيئة عملك المثالية؟',
            options: [
                { id: 'opt1', text: 'ألوان متناسقة وإبداع بصري مستمر.', type: 'frontend', icon: 'fa-images' },
                { id: 'opt2', text: 'شاشة سوداء ومخططات معمارية للأنظمة.', type: 'backend', icon: 'fa-diagram-project' },
                { id: 'opt3', text: 'كميات هائلة من البيانات وحواسيب فائقة.', type: 'ai', icon: 'fa-microchip' }
            ]
        }
    ],
    results: {
        'frontend': {
            title: 'مهندس السعادة البصرية 🎨',
            desc: 'أنت تعشق الجمال والتفاصيل. تحب أن ترى نتائج عملك فوراً وتستمتع بتصميم واجهات تسحر المستخدمين.',
            strengths: ['حس إبداعي عالي', 'فهم ممتاز لتجربة المستخدم (UX)', 'الاهتمام بأدق التفاصيل'],
            weaknesses: ['قد تستغرق وقتاً طويلاً لضبط "البيكسل"', 'تنزعج من المتصفحات القديمة'],
            learning: ['تعلم Three.js للرسومات ثلاثية الأبعاد', 'إتقان TypeScript']
        },
        'backend': {
            title: 'بطل الكواليس ⚙️',
            desc: 'أنت بطل الظل. تعشق المنطق القوي وهيكلة الأنظمة، وتهتم بالأداء والأمان أكثر من الألوان.',
            strengths: ['تفكير منطقي وتحليلي', 'قدرة على حل المعضلات المعقدة', 'الاهتمام بالأمان والأداء'],
            weaknesses: ['لا تحب التعامل مع CSS أبداً', 'تصميماتك المبدئية تبدو وكأنها من التسعينات'],
            learning: ['تعميق المعرفة بـ DevOps', 'تعلم بنية الخدمات المصغرة (Microservices)']
        },
        'ai': {
            title: 'عالم المستقبل 🤖',
            desc: 'أنت لا تبرمج القواعد، بل تجعل الآلة تبرمجها! تعشق البيانات والاحتمالات، وتؤمن أن الذكاء الاصطناعي هو الحل.',
            strengths: ['مهارات رياضية وإحصائية ممتازة', 'نظرة مستقبلية', 'القدرة على استخراج قيمة من البيانات'],
            weaknesses: ['كودك قد يكون عشوائياً', 'تعتمد بشكل كبير على المكتبات الجاهزة وتنسى الأساسيات'],
            learning: ['تعميق المعرفة بالرياضيات وراء النماذج', 'تحسين هندسة البرمجيات لتنظيم الكود']
        }
    }
};

// Application State
let currentQuiz = null;
let currentQuestionIndex = 0;
let scores = { frontend: 0, backend: 0, ai: 0 };

// DOM Elements
const landingSection = document.getElementById('landing');
const quizSection = document.getElementById('quiz');
const resultsSection = document.getElementById('results');

// Quiz Elements
const progressBar = document.getElementById('progress-bar');
const questionCounter = document.getElementById('question-counter');
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');

// Result Elements
const resultIcon = document.getElementById('result-icon');
const resultName = document.getElementById('result-name');
const resultDesc = document.getElementById('result-desc');
const resultStrengths = document.getElementById('result-strengths');
const resultWeaknesses = document.getElementById('result-weaknesses');
const resultLearning = document.getElementById('result-learning');

// Initialize
function startQuiz(quizId) {
    if (quizId === 'programmer') {
        currentQuiz = programmerQuiz;
    }
    
    // Reset state
    currentQuestionIndex = 0;
    scores = { frontend: 0, backend: 0, ai: 0 };
    
    // Switch views smoothly
    switchView(landingSection, quizSection);
    
    // Load first question
    setTimeout(loadQuestion, 400); // delay to let transition happen
}

function loadQuestion() {
    const question = currentQuiz.questions[currentQuestionIndex];
    
    // Update progress
    const progress = ((currentQuestionIndex) / currentQuiz.questions.length) * 100;
    progressBar.style.width = `${progress}%`;
    questionCounter.textContent = `السؤال ${currentQuestionIndex + 1} من ${currentQuiz.questions.length}`;
    
    // Prepare for animation
    questionText.style.opacity = '0';
    
    setTimeout(() => {
        renderQuestionContent(question);
        questionText.style.opacity = '1';
    }, 200);
}

function renderQuestionContent(question) {
    questionText.textContent = question.text;
    optionsContainer.innerHTML = '';
    
    question.options.forEach((option, index) => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.innerHTML = `
            <div class="option-icon"><i class="fa-solid ${option.icon}"></i></div>
            ${option.text}
        `;
        // Cascading animation
        btn.style.opacity = '0';
        btn.style.transform = 'translateY(10px) translateX(0)'; // reset X for hover later
        btn.style.transition = 'opacity 0.3s ease, transform 0.3s ease, border-color 0.3s ease, background 0.3s ease';
        
        btn.onclick = () => selectOption(option.type);
        optionsContainer.appendChild(btn);
        
        // Delay each button's appearance
        setTimeout(() => {
            btn.style.opacity = '1';
            btn.style.transform = 'translateY(0) translateX(0)';
        }, 150 + (100 * index));
    });
}

function selectOption(type) {
    scores[type]++;
    currentQuestionIndex++;
    
    // Fade out current content
    questionText.style.opacity = '0';
    const buttons = optionsContainer.querySelectorAll('.option-btn');
    buttons.forEach(btn => {
        btn.style.opacity = '0';
        btn.style.transform = 'translateY(-10px)';
    });
    
    setTimeout(() => {
        if (currentQuestionIndex < currentQuiz.questions.length) {
            loadQuestion();
        } else {
            showResults();
        }
    }, 300);
}

function getWinner() {
    let maxScore = -1;
    let winner = 'frontend'; // default
    
    for (const [type, score] of Object.entries(scores)) {
        if (score > maxScore) {
            maxScore = score;
            winner = type;
        }
    }
    return winner;
}

function showResults() {
    // Update final progress
    progressBar.style.width = '100%';
    
    const winnerType = getWinner();
    const resultData = currentQuiz.results[winnerType];
    
    // Populate Results DOM
    resultName.textContent = resultData.title;
    resultDesc.textContent = resultData.desc;
    
    // Set appropriate icon based on winner
    const icons = {
        'frontend': 'fa-palette',
        'backend': 'fa-server',
        'ai': 'fa-robot'
    };
    resultIcon.className = `fa-solid ${icons[winnerType]}`;
    
    populateList(resultStrengths, resultData.strengths);
    populateList(resultWeaknesses, resultData.weaknesses);
    populateList(resultLearning, resultData.learning);
    
    // Switch View
    switchView(quizSection, resultsSection);
    
    // Trigger Confetti
    setTimeout(fireConfetti, 600);
}

function populateList(element, items) {
    element.innerHTML = items.map(item => `<li>${item}</li>`).join('');
}

function resetApp() {
    switchView(resultsSection, landingSection);
}

function shareResult() {
    const winnerType = getWinner();
    const title = currentQuiz.results[winnerType].title;
    const shareText = `أخذت اختبار "نوع المبرمجين" في مختبر الشخصيات التفاعلي ونتيجتي كانت: ${title}! جرب الاختبار الآن!`;
    
    if (navigator.share) {
        navigator.share({
            title: 'نتيجة اختبار الشخصية',
            text: shareText,
            url: window.location.href,
        }).catch(console.error);
    } else {
        alert('يمكنك نسخ هذا النص لمشاركته:\n\n' + shareText);
    }
}

function switchView(fromElement, toElement) {
    fromElement.classList.remove('active');
    
    setTimeout(() => {
        fromElement.classList.add('hidden');
        toElement.classList.remove('hidden');
        
        // Timeout to allow display:block to apply before animating opacity
        setTimeout(() => {
            toElement.classList.add('active');
        }, 50);
    }, 400); // Wait for fade out
}

function fireConfetti() {
    // Make sure confetti is loaded
    if (typeof confetti !== 'function') return;
    
    var duration = 3000;
    var animationEnd = Date.now() + duration;
    var defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 100 };

    function randomInRange(min, max) {
      return Math.random() * (max - min) + min;
    }

    var interval = setInterval(function() {
      var timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      var particleCount = 50 * (timeLeft / duration);
      // since particles fall down, start a bit higher than random
      confetti(Object.assign({}, defaults, { particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 }
      }));
      confetti(Object.assign({}, defaults, { particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 }
      }));
    }, 250);
}
