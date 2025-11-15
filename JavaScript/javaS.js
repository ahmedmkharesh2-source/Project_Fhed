  
        // بيانات اللعبة
        const gameData = {
            currentCategory: '',
            currentQuestion: 1,
            score: 0,
            totalScore: 0,
            streak: 0,
            questions: [],
            language: 'ar',
            progress: {
                addition: 0,
                subtraction: 0,
                multiplication: 0,
                division: 0,
                variables: 0,
                mixed: 0
            },
            timer: null,
            timeLeft: 10,
            selectedAnswer: null
        };
        
        // نقاط كل قسم
        const points = {
            addition: 1,
            subtraction: 2,
            multiplication: 3,
            division: 5,
            variables: 6,
            mixed: 10
        };
        
        // نصوص متعددة اللغات
        const translations = {
            ar: {
                mainTitle: "رياضياتي - تطوير مهارات الرياضيات",
                mainDescription: "اختر أحد الأقسام لتبدأ رحلتك في تطوير مهاراتك الرياضية! كل قسم يحتوي على 500 سؤال تبدأ سهلة وتزداد صعوبة تدريجياً. تعلم الرياضيات بطريقة ممتعة وتفاعلية!",
                additionTitle: "الجمع",
                additionDesc: "تحديات في عمليات الجمع تبدأ بالأعداد الصغيرة وتصل إلى العمليات المعقدة",
                subtractionTitle: "الطرح",
                subtractionDesc: "تمارين طرح تبدأ بسيطة وتتطور إلى مسائل متقدمة مع أعداد سالبة",
                multiplicationTitle: "الضرب",
                multiplicationDesc: "تدريبات الضرب من الأساسيات وحتى الضرب في أعداد كبيرة وكسور",
                divisionTitle: "القسمة",
                divisionDesc: "تمارين قسمة تبدأ بقسمة بسيطة وتتقدم إلى قسمة طويلة وكسور",
                variablesTitle: "المتغيرات",
                variablesDesc: "حل معادلات بمتغير واحد، من المعادلات البسيطة إلى المعقدة",
                mixedTitle: "المختلط",
                mixedDesc: "أسئلة متعددة العمليات تجمع بين الجمع والطرح والضرب والقسمة والمتغيرات",
                currentLabel: "السؤال الحالي",
                scoreLabel: "النقاط",
                streakLabel: "التوالي",
                checkLabel: "تحقق",
                backLabel: "العودة",
                nextLabel: "التالي",
                themeDark: "وضع الليل",
                themeLight: "وضع النهار",
                languageEn: "English",
                languageAr: "العربية",
                completeTitle: "أحسنت! لقد أكملت جميع الأسئلة!",
                completeScore: "نقاطك النهائية:",
                errorTitle: "لقد أخطأت!",
                errorMessage: "الإجابة الصحيحة هي: ",
                totalPoints: "نقاط إجمالية"
            },
            en: {
                mainTitle: "Math Master - Improve Your Math Skills",
                mainDescription: "Choose one of the sections to start your journey in developing your math skills! Each section contains 500 questions that start easy and gradually increase in difficulty. Learn math in a fun and interactive way!",
                additionTitle: "Addition",
                additionDesc: "Addition challenges starting with small numbers and progressing to complex operations",
                subtractionTitle: "Subtraction",
                subtractionDesc: "Subtraction exercises starting simple and advancing to complex problems with negative numbers",
                multiplicationTitle: "Multiplication",
                multiplicationDesc: "Multiplication drills from basics to multiplying large numbers and fractions",
                divisionTitle: "Division",
                divisionDesc: "Division exercises starting with simple division and progressing to long division and fractions",
                variablesTitle: "Variables",
                variablesDesc: "Solving equations with one variable, from simple to complex equations",
                mixedTitle: "Mixed Operations",
                mixedDesc: "Questions combining addition, subtraction, multiplication, division, and variables",
                currentLabel: "Current Question",
                scoreLabel: "Score",
                streakLabel: "Streak",
                checkLabel: "Check",
                backLabel: "Back",
                nextLabel: "Next",
                themeDark: "Dark Mode",
                themeLight: "Light Mode",
                languageEn: "English",
                languageAr: "Arabic",
                completeTitle: "Well done! You've completed all questions!",
                completeScore: "Your final score:",
                errorTitle: "Wrong Answer!",
                errorMessage: "The correct answer is: ",
                totalPoints: "Total Points"
            }
        };
        
        // حفظ البيانات في localStorage
        function saveGameData() {
            localStorage.setItem('mathMasterData', JSON.stringify({
                progress: gameData.progress,
                totalScore: gameData.totalScore
            }));
        }
        
        // تحميل البيانات من localStorage
        function loadGameData() {
            const savedData = localStorage.getItem('mathMasterData');
            if (savedData) {
                const data = JSON.parse(savedData);
                gameData.progress = data.progress || gameData.progress;
                gameData.totalScore = data.totalScore || 0;
                
                // تحديث واجهة المستخدم بالبيانات المحفوظة
                document.getElementById('totalPoints').textContent = gameData.totalScore;
                updateProgressBars();
            }
        }
        
        // تحديث أشرطة التقدم
        function updateProgressBars() {
            for (const category in gameData.progress) {
                const progress = gameData.progress[category];
                const percent = (progress / 500) * 100;
                
                document.getElementById(`${category}ProgressBar`).style.width = `${percent}%`;
                document.getElementById(`${category}Progress`).textContent = progress;
            }
        }
        
        // التبديل بين وضعي الليل والنهار
        function toggleTheme() {
            document.body.classList.toggle('light-mode');
            const themeIcon = document.querySelector('#themeToggle i');
            const themeText = document.querySelector('#themeToggle span');
            
            if (document.body.classList.contains('light-mode')) {
                themeIcon.className = 'fas fa-sun';
                themeText.textContent = translations[gameData.language].themeLight;
            } else {
                themeIcon.className = 'fas fa-moon';
                themeText.textContent = translations[gameData.language].themeDark;
            }
        }
        
        // التبديل بين اللغات
        function toggleLanguage() {
            gameData.language = gameData.language === 'ar' ? 'en' : 'ar';
            applyLanguage();
            
            // تحديث نص زر اللغة
            const langText = document.querySelector('#languageToggle span');
            langText.textContent = gameData.language === 'ar' ? 
                translations[gameData.language].languageEn : 
                translations[gameData.language].languageAr;
        }
        
        // تطبيق اللغة المحددة
        function applyLanguage() {
            const lang = gameData.language;
            const t = translations[lang];
              // 🔥 أهم شيء: جعل الصفحة من اليمين لليسار أو العكس
    document.documentElement.dir = (lang === 'ar') ? 'rtl' : 'ltr';
    document.body.style.direction = (lang === 'ar') ? 'rtl' : 'ltr';

    for (const key in translations[lang]) {
    const el = document.getElementById(key);
    if (el) el.innerHTML = translations[lang][key];
}

            
            // تحديث النصوص الرئيسية
            document.getElementById('mainTitle').textContent = t.mainTitle;
            document.getElementById('mainDescription').textContent = t.mainDescription;
            document.getElementById('totalPoints').textContent = gameData.totalScore;
            document.getElementById('totalPoints').nextSibling.textContent = ` ${t.totalPoints}`;
            
            // تحديث عناوين الأقسام
            document.getElementById('additionTitle').textContent = t.additionTitle;
            document.getElementById('additionDesc').textContent = t.additionDesc;
            document.getElementById('subtractionTitle').textContent = t.subtractionTitle;
            document.getElementById('subtractionDesc').textContent = t.subtractionDesc;
            document.getElementById('multiplicationTitle').textContent = t.multiplicationTitle;
            document.getElementById('multiplicationDesc').textContent = t.multiplicationDesc;
            document.getElementById('divisionTitle').textContent = t.divisionTitle;
            document.getElementById('divisionDesc').textContent = t.divisionDesc;
            document.getElementById('variablesTitle').textContent = t.variablesTitle;
            document.getElementById('variablesDesc').textContent = t.variablesDesc;
            document.getElementById('mixedTitle').textContent = t.mixedTitle;
            document.getElementById('mixedDesc').textContent = t.mixedDesc;
            
            // تحديث النصوص في واجهة اللعبة
            if (document.getElementById('gameContainer').style.display === 'block') {
                document.getElementById('currentLabel').textContent = t.currentLabel;
                document.getElementById('scoreLabel').textContent = t.scoreLabel;
                document.getElementById('streakLabel').textContent = t.streakLabel;
                document.getElementById('checkLabel').textContent = t.checkLabel;
                document.getElementById('backLabel').textContent = t.backLabel;
                document.getElementById('nextLabel').textContent = t.nextLabel;
                
                // تحديث اسم اللعبة
                const categoryNames = {
                    addition: t.additionTitle,
                    subtraction: t.subtractionTitle,
                    multiplication: t.multiplicationTitle,
                    division: t.divisionTitle,
                    variables: t.variablesTitle,
                    mixed: t.mixedTitle
                };
                
                if (gameData.currentCategory) {
                    document.getElementById('gameName').textContent = categoryNames[gameData.currentCategory];
                }
            }
            
            // تحديث لوحة الخطأ
            document.getElementById('errorTitle').textContent = t.errorTitle;
            document.getElementById('errorMessage').textContent = t.errorMessage;
            
            // تحديث نص زر الثيم
            const themeText = document.querySelector('#themeToggle span');
            if (document.body.classList.contains('light-mode')) {
                themeText.textContent = t.themeLight;
            } else {
                themeText.textContent = t.themeDark;
            }

 

        }
        
        // بدء المؤقت
        function startTimer() {
            clearInterval(gameData.timer);
            gameData.timeLeft = 10;
            document.getElementById('timer').textContent = gameData.timeLeft;
            
            gameData.timer = setInterval(() => {
                gameData.timeLeft--;
                document.getElementById('timer').textContent = gameData.timeLeft;
                
                if (gameData.timeLeft <= 0) {
                    clearInterval(gameData.timer);
                    
                    // خصم النقاط عند انتهاء الوقت
                    const question = gameData.questions[gameData.currentQuestion - 1];
                    const questionPoints = points[question.category];
                    gameData.score = Math.max(0, gameData.score - questionPoints);
                    gameData.totalScore = Math.max(0, gameData.totalScore - questionPoints);
                    gameData.streak = 0;
                    
                    document.getElementById('score').textContent = gameData.score;
                    document.getElementById('streak').textContent = '0';
                    document.getElementById('totalPoints').textContent = gameData.totalScore;
                    
                    document.getElementById('feedback').textContent = gameData.language === 'ar' ? 
                        'انتهى الوقت! حاول مرة أخرى' : 
                        'Time is up! Try again';
                    document.getElementById('feedback').className = 'feedback incorrect';
                    
                    // عرض تغيير النقاط
                    showPointsChange(questionPoints, false);
                    
                    // تمكين زر التالي للانتقال إلى نفس السؤال
                    document.getElementById('nextButton').disabled = false;
                }
            }, 1000);
        }
        
        // عرض تغيير النقاط
        function showPointsChange(value, isPositive) {
            const pointsChange = document.getElementById('pointsChange');
            pointsChange.textContent = (isPositive ? '+' : '-') + value;
            
            if (isPositive) {
                pointsChange.className = 'points-change points-gain';
            } else {
                pointsChange.className = 'points-change points-loss';
            }
            
            // إظهار العنصر
            pointsChange.style.display = 'block';
            
            // إخفاء العنصر بعد انتهاء الأنيميشن
            setTimeout(() => {
                pointsChange.style.display = 'none';
            }, 1500);
        }
        
        // تحديث شريط التقدم
        function updateProgress() {
            const progress = gameData.progress[gameData.currentCategory];
            const percent = (progress / 500) * 100;
            
            // تحديث شريط التقدم
            document.getElementById(`${gameData.currentCategory}ProgressBar`).style.width = `${percent}%`;
            document.getElementById(`${gameData.currentCategory}Progress`).textContent = progress;
        }
        
        // إظهار واجهة الأقسام
        function showCategories() {
            document.getElementById('gameContainer').style.display = 'none';
            document.querySelector('.categories').style.display = 'grid';
            clearInterval(gameData.timer);
            
            // تحديث النقاط الإجمالية
            document.getElementById('totalPoints').textContent = gameData.totalScore;
            
            // حفظ البيانات عند العودة للواجهة الرئيسية
            saveGameData();
        }
        
        // بدء اللعبة عند اختيار قسم
        function startGame(category) {
            gameData.currentCategory = category;
            gameData.currentQuestion = 1;
            gameData.score = 0;
            gameData.streak = 0;
            gameData.questions = generateQuestions(category);
            gameData.selectedAnswer = null;
            
            // تحديث واجهة اللعبة
            document.querySelector('.categories').style.display = 'none';
            const gameContainer = document.getElementById('gameContainer');
            gameContainer.style.display = 'block';
            gameContainer.className = `game-container ${category}-game`;
            
            // تحديث الأيقونة واسم اللعبة
            const categoryNames = {
                addition: translations[gameData.language].additionTitle,
                subtraction: translations[gameData.language].subtractionTitle,
                multiplication: translations[gameData.language].multiplicationTitle,
                division: translations[gameData.language].divisionTitle,
                variables: translations[gameData.language].variablesTitle,
                mixed: translations[gameData.language].mixedTitle
            };
            
            const categoryIcons = {
                addition: 'fa-plus-circle',
                subtraction: 'fa-minus-circle',
                multiplication: 'fa-times-circle',
                division: 'fa-divide',
                variables: 'fa-variable',
                mixed: 'fa-random'
            };
            
            document.getElementById('gameName').textContent = categoryNames[category];
            document.getElementById('gameIcon').className = `fas ${categoryIcons[category]}`;
            
            // تحديث النصوص في واجهة اللعبة
            document.getElementById('currentLabel').textContent = translations[gameData.language].currentLabel;
            document.getElementById('scoreLabel').textContent = translations[gameData.language].scoreLabel;
            document.getElementById('streakLabel').textContent = translations[gameData.language].streakLabel;
            document.getElementById('checkLabel').textContent = translations[gameData.language].checkLabel;
            document.getElementById('backLabel').textContent = translations[gameData.language].backLabel;
            document.getElementById('nextLabel').textContent = translations[gameData.language].nextLabel;
            
            // تعطيل زر التالي في البداية
            document.getElementById('nextButton').disabled = true;
            
            // عرض السؤال الأول
            displayQuestion();
            
            // بدء المؤقت
            startTimer();
        }
        
        // توليد الأسئلة (500 سؤال لكل قسم)
        function generateQuestions(category) {
            const questions = [];
            const categories = ['addition', 'subtraction', 'multiplication', 'division', 'variables'];
            
            for (let i = 1; i <= 500; i++) {
                let question = '';
                let answer = 0;
                let options = [];
                let selectedCategory = category;
                
                // إذا كان قسم "المختلط"، نختار نوع السؤال عشوائياً
                if (category === 'mixed') {
                    selectedCategory = categories[Math.floor(Math.random() * categories.length)];
                }
                
                // مستوى الصعوبة يعتمد على رقم السؤال
                const difficulty = Math.min(10, Math.floor(i / 50) + 1);
                
                switch(selectedCategory) {
                    case 'addition':
                        // أسئلة جمع
                        const maxNum = 10 + (difficulty * 10);
                        const a = Math.floor(Math.random() * maxNum) + 1;
                        const b = Math.floor(Math.random() * maxNum) + 1;
                        question = `${a} + ${b} = ?`;
                        answer = a + b;
                        break;
                        
                    case 'subtraction':
                        // أسئلة طرح
                        const maxNumSub = 10 + (difficulty * 5);
                        const c = Math.floor(Math.random() * maxNumSub) + 1;
                        const d = Math.floor(Math.random() * maxNumSub) + 1;
                        const larger = Math.max(c, d);
                        const smaller = Math.min(c, d);
                        question = `${larger} - ${smaller} = ?`;
                        answer = larger - smaller;
                        break;
                        
                    case 'multiplication':
                        // أسئلة ضرب
                        const maxNumMul = 5 + difficulty;
                        const e = Math.floor(Math.random() * maxNumMul) + 1;
                        const f = Math.floor(Math.random() * maxNumMul) + 1;
                        question = `${e} × ${f} = ?`;
                        answer = e * f;
                        break;
                        
                    case 'division':
                        // أسئلة قسمة
                        const divisor = Math.floor(Math.random() * (5 + difficulty)) + 1;
                        const quotient = Math.floor(Math.random() * (5 + difficulty)) + 1;
                        const dividend = divisor * quotient;
                        question = `${dividend} ÷ ${divisor} = ?`;
                        answer = quotient;
                        break;
                        
                    case 'variables':
                        // أسئلة متغيرات
                        const coefficient = Math.floor(Math.random() * difficulty) + 1;
                        const constant = Math.floor(Math.random() * 20) - 10;
                        const solution = Math.floor(Math.random() * 20) - 10;
                        const result = coefficient * solution + constant;
                        question = `${coefficient}x + ${constant} = ${result}`;
                        answer = solution;
                        break;
                }
                
                // توليد خيارات متعددة للإجابة
                options = generateOptions(answer, difficulty);
                
                questions.push({
                    text: question,
                    answer: answer,
                    options: options,
                    category: selectedCategory
                });
            }
            
            return questions;
        }
        
        // توليد خيارات متعددة للإجابة
        function generateOptions(correct, difficulty) {
            const options = [correct];
            const range = 2 + Math.floor(difficulty / 2);
            
            while (options.length < 4) {
                // توليد إجابة خاطئة قريبة من الإجابة الصحيحة
                let offset = Math.floor(Math.random() * range) + 1;
                if (Math.random() > 0.5) offset = -offset;
                
                const wrongOption = correct + offset;
                
                // تجنب التكرار والقيم السالبة في بعض الأقسام
                if (!options.includes(wrongOption) && 
                    (gameData.currentCategory !== 'subtraction' || wrongOption >= 0) &&
                    (gameData.currentCategory !== 'division' || wrongOption !== 0)) {
                    options.push(wrongOption);
                }
            }
            
            // خلط الخيارات
            return shuffleArray(options);
        }
        
        // خلط مصفوفة
        function shuffleArray(array) {
            for (let i = array.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [array[i], array[j]] = [array[j], array[i]];
            }
            return array;
        }
        
        // عرض السؤال الحالي
        function displayQuestion() {
            const question = gameData.questions[gameData.currentQuestion - 1];
            
            // تحديث واجهة المستخدم
            document.getElementById('question').textContent = question.text;
            document.getElementById('currentQuestion').textContent = gameData.currentQuestion;
            document.getElementById('score').textContent = gameData.score;
            document.getElementById('streak').textContent = gameData.streak;
            document.getElementById('feedback').textContent = '';
            document.getElementById('feedback').className = 'feedback';
            document.getElementById('answerInput').value = '';
            document.getElementById('nextButton').disabled = true;
            gameData.selectedAnswer = null;
            
            // إعادة تعيين المؤقت
            startTimer();
            
            // عرض خيارات الإجابة أو حقل الإدخال
            const answerOptions = document.getElementById('answerOptions');
            const inputAnswer = document.getElementById('inputAnswer');
            
            if (gameData.currentQuestion < 100 || 
                gameData.currentCategory === 'variables' || 
                gameData.currentCategory === 'mixed') {
                // استخدام خيارات متعددة للأسئلة الأسهل
                answerOptions.style.display = 'flex';
                inputAnswer.style.display = 'none';
                
                // توليد خيارات الإجابة
                answerOptions.innerHTML = '';
                question.options.forEach(option => {
                    const optionElement = document.createElement('div');
                    optionElement.className = 'answer-option';
                    optionElement.textContent = option;
                    optionElement.onclick = () => selectOption(option, optionElement);
                    answerOptions.appendChild(optionElement);
                });
            } else {
                // استخدام حقل إدخال للأسئلة الأصعب
                answerOptions.style.display = 'none';
                inputAnswer.style.display = 'flex';
                document.getElementById('answerInput').focus();
            }
        }
        
        // اختيار خيار إجابة
        function selectOption(option, element) {
            // إزالة التحديد من جميع الخيارات
            document.querySelectorAll('.answer-option').forEach(el => {
                el.style.border = '2px solid transparent';
            });
            
            // تحديد الخيار المختار
            element.style.border = '2px solid var(--primary)';
            
            // تخزين الإجابة المختارة
            gameData.selectedAnswer = option;
            
            // تمكين زر التالي
            document.getElementById('nextButton').disabled = false;
        }
        
        // التحقق من الإجابة
        function checkAnswer() {
            const userAnswer = parseFloat(document.getElementById('answerInput').value);
            if (isNaN(userAnswer)) {
                document.getElementById('feedback').textContent = gameData.language === 'ar' ? 
                    'الرجاء إدخال إجابة صحيحة' : 
                    'Please enter a valid answer';
                document.getElementById('feedback').className = 'feedback incorrect';
                return;
            }
            
            // تخزين الإجابة المختارة
            gameData.selectedAnswer = userAnswer;
            
            // تمكين زر التالي
            document.getElementById('nextButton').disabled = false;
        }
        
        // الانتقال إلى السؤال التالي
        function nextQuestion() {
            const question = gameData.questions[gameData.currentQuestion - 1];
            const questionPoints = points[question.category];
            
            if (gameData.selectedAnswer === question.answer) {
                // إجابة صحيحة
                document.getElementById('feedback').textContent = gameData.language === 'ar' ? 'إجابة صحيحة! أحسنت!' : 'Correct answer! Well done!';
                document.getElementById('feedback').className = 'feedback correct';
                gameData.score += questionPoints;
                gameData.totalScore += questionPoints;
                gameData.streak++;
                
                // تحديث النتيجة
                document.getElementById('score').textContent = gameData.score;
                document.getElementById('streak').textContent = gameData.streak;
                document.getElementById('totalPoints').textContent = gameData.totalScore;
                
                // عرض تغيير النقاط
                showPointsChange(questionPoints, true);
                
                // تحديث التقدم
                if (gameData.currentQuestion > gameData.progress[gameData.currentCategory]) {
                    gameData.progress[gameData.currentCategory] = gameData.currentQuestion;
                    updateProgress();
                }
                
                // احتفال للإجابة الصحيحة
                if (gameData.streak % 5 === 0) {
                    createConfetti();
                }
                
                // الانتقال للسؤال التالي
                if (gameData.currentQuestion < 500) {
                    gameData.currentQuestion++;
                    displayQuestion();
                } else {
                    // نهاية الأسئلة
                    const t = translations[gameData.language];
                    document.getElementById('question').innerHTML = `
                        <div style="text-align: center; padding: 20px;">
                            <h2 style="font-size: 2.5rem; margin-bottom: 20px;">${t.completeTitle}</h2>
                            <p style="font-size: 1.8rem; margin-bottom: 30px;">${t.completeScore} ${gameData.score}</p>
                            <button style="font-size: 1.2rem; padding: 15px 40px;" onclick="showCategories()">
                                ${t.backLabel}
                            </button>
                        </div>
                    `;
                    
                    document.getElementById('answerOptions').style.display = 'none';
                    document.getElementById('inputAnswer').style.display = 'none';
                    document.querySelector('.buttons').style.display = 'none';
                    document.getElementById('feedback').style.display = 'none';
                    
                    // احتفال كبير عند الانتهاء
                    createConfetti();
                    
                    // حفظ البيانات عند الانتهاء
                    saveGameData();
                }
            } else {
                // إجابة خاطئة
                document.getElementById('feedback').textContent = gameData.language === 'ar' ? 
                    'إجابة خاطئة!' : 
                    'Wrong answer!';
                document.getElementById('feedback').className = 'feedback incorrect';
                gameData.streak = 0;
                gameData.score = Math.max(0, gameData.score - questionPoints);
                gameData.totalScore = Math.max(0, gameData.totalScore - questionPoints);
                document.getElementById('streak').textContent = '0';
                document.getElementById('score').textContent = gameData.score;
                document.getElementById('totalPoints').textContent = gameData.totalScore;
                
                // عرض تغيير النقاط
                showPointsChange(questionPoints, false);
                
                // إظهار لوحة الخطأ
                document.getElementById('correctAnswer').textContent = question.answer;
                document.getElementById('errorPanel').style.display = 'flex';
            }
        }
        
        // إنشاء احتفال
        function createConfetti() {
            const celebration = document.getElementById('celebration');
            celebration.style.display = 'block';
            
            // إنشاء 100 قطعة احتفال
            for (let i = 0; i < 100; i++) {
                const confetti = document.createElement('div');
                confetti.className = 'confetti';
                confetti.style.left = `${Math.random() * 100}%`;
                confetti.style.animationDuration = `${Math.random() * 3 + 2}s`;
                confetti.style.backgroundColor = getRandomColor();
                confetti.style.width = `${Math.random() * 10 + 5}px`;
                confetti.style.height = confetti.style.width;
                celebration.appendChild(confetti);
                
                // إزالة القطعة بعد انتهاء الرسوم المتحركة
                setTimeout(() => {
                    confetti.remove();
                }, 5000);
            }
            
            // إخفاء الاحتفال بعد 3 ثوان
            setTimeout(() => {
                celebration.style.display = 'none';
                celebration.innerHTML = '';
            }, 3000);
        }
        
        // الحصول على لون عشوائي
        function getRandomColor() {
            const colors = [
                '#3b82f6', '#8b5cf6', '#ec4899', '#f59e0b', 
                '#10b981', '#ef4444', '#22d3ee', '#a855f7'
            ];
            return colors[Math.floor(Math.random() * colors.length)];
        }
        
        // إعادة تشغيل القسم
        function restartCategory() {
            document.getElementById('errorPanel').style.display = 'none';
            startGame(gameData.currentCategory);
        }
        
        // فتح/إغلاق استراتيجية الحل
        function toggleStrategy(element) {
            element.classList.toggle('active');
        }
        
        // تهيئة الصفحة عند التحميل
        window.onload = function() {
            // تحميل البيانات المحفوظة
            loadGameData();
            
            // إظهار الواجهة الرئيسية
            showCategories();
            
            // إضافة معالجي الأحداث للأزرار
            document.getElementById('themeToggle').addEventListener('click', toggleTheme);
            document.getElementById('languageToggle').addEventListener('click', toggleLanguage);
            
            // تطبيق اللغة
            applyLanguage();
        };
  
        