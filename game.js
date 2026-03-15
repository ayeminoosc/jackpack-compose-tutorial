class ComposeQuest {
    constructor() {
        this.state = {
            totalPoints: 0,
            streak: 0,
            level: 1,
            currentChapter: null,
            currentStep: 0,
            currentQuizIndex: 0,
            quizCorrect: 0,
            unlockedChapters: [1],
            completedChapters: [],
            badges: [],
            hintsUsed: 0
        };
        
        this.loadState();
        this.init();
    }
    
    init() {
        this.renderChapterList();
        this.bindEvents();
        this.updateStats();
    }
    
    loadState() {
        const saved = localStorage.getItem('composeQuestState');
        if (saved) {
            this.state = { ...this.state, ...JSON.parse(saved) };
        }
    }
    
    saveState() {
        localStorage.setItem('composeQuestState', JSON.stringify(this.state));
    }
    
    updateStats() {
        document.getElementById('total-points').textContent = this.state.totalPoints;
        document.getElementById('streak').textContent = this.state.streak;
        document.getElementById('level').textContent = this.state.level;
    }
    
    addPoints(points) {
        this.state.totalPoints += points;
        this.state.level = Math.floor(this.state.totalPoints / 200) + 1;
        this.updateStats();
        this.saveState();
    }
    
    renderChapterList() {
        const container = document.getElementById('chapter-list');
        container.innerHTML = chaptersData.map(chapter => {
            const isUnlocked = this.state.unlockedChapters.includes(chapter.id);
            const isCompleted = this.state.completedChapters.includes(chapter.id);
            const isActive = this.state.currentChapter === chapter.id;
            
            let statusIcon = '🔒';
            if (isCompleted) statusIcon = '✅';
            else if (isUnlocked) statusIcon = '📖';
            
            const classes = ['chapter-item'];
            if (!isUnlocked) classes.push('locked');
            if (isCompleted) classes.push('completed');
            if (isActive) classes.push('active');
            
            return `
                <div class="${classes.join(' ')}" data-chapter="${chapter.id}">
                    <div class="chapter-item-header">
                        <span class="chapter-number">Chapter ${chapter.id}</span>
                        <span class="chapter-status">${statusIcon}</span>
                    </div>
                    <div class="chapter-item-title">${chapter.title}</div>
                    <div class="chapter-item-xp">⭐ ${chapter.xp} XP</div>
                </div>
            `;
        }).join('');
    }
    
    showScreen(screenId) {
        document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
        document.getElementById(screenId).classList.add('active');
    }
    
    startChapter(chapterId) {
        const chapter = chaptersData.find(c => c.id === chapterId);
        if (!chapter || !this.state.unlockedChapters.includes(chapterId)) return;
        
        this.state.currentChapter = chapterId;
        this.state.currentStep = 0;
        this.state.currentQuizIndex = 0;
        this.state.quizCorrect = 0;
        this.state.hintsUsed = 0;
        
        this.showLesson();
        this.renderChapterList();
        this.saveState();
    }
    
    showLesson() {
        const chapter = chaptersData.find(c => c.id === this.state.currentChapter);
        const lesson = chapter.lessons[this.state.currentStep];
        
        document.getElementById('lesson-title').textContent = lesson.title;
        document.getElementById('lesson-content').innerHTML = lesson.content;
        document.getElementById('lesson-step').textContent = this.state.currentStep + 1;
        document.getElementById('lesson-total').textContent = chapter.lessons.length;
        
        const progress = ((this.state.currentStep + 1) / chapter.lessons.length) * 100;
        document.getElementById('lesson-progress-fill').style.width = `${progress}%`;
        
        document.getElementById('prev-btn').style.display = this.state.currentStep === 0 ? 'none' : 'block';
        document.getElementById('next-btn').textContent = this.state.currentStep === chapter.lessons.length - 1 ? 'Start Quiz →' : 'Next →';
        
        this.showScreen('lesson-screen');
    }
    
    showQuiz() {
        const chapter = chaptersData.find(c => c.id === this.state.currentChapter);
        const quiz = chapter.quiz[this.state.currentQuizIndex];
        
        document.getElementById('quiz-current').textContent = this.state.quizCorrect;
        document.getElementById('quiz-total').textContent = chapter.quiz.length;
        
        const quizContent = `
            <div class="quiz-question">${quiz.question}</div>
            <div class="quiz-options">
                ${quiz.options.map((option, index) => `
                    <button class="quiz-option" data-index="${index}">${option}</button>
                `).join('')}
            </div>
            <div class="quiz-explanation" style="display: none;"></div>
        `;
        
        document.getElementById('quiz-content').innerHTML = quizContent;
        document.getElementById('submit-quiz-btn').disabled = true;
        document.getElementById('submit-quiz-btn').textContent = 'Check Answer';
        document.getElementById('submit-quiz-btn').dataset.checked = 'false';
        this.showScreen('quiz-screen');
    }
    
    selectQuizOption(index) {
        document.querySelectorAll('.quiz-option').forEach(btn => btn.classList.remove('selected'));
        document.querySelector(`.quiz-option[data-index="${index}"]`).classList.add('selected');
        document.getElementById('submit-quiz-btn').disabled = false;
    }
    
    checkQuizAnswer() {
        const chapter = chaptersData.find(c => c.id === this.state.currentChapter);
        const quiz = chapter.quiz[this.state.currentQuizIndex];
        const selectedBtn = document.querySelector('.quiz-option.selected');
        const selectedIndex = parseInt(selectedBtn.dataset.index);
        const isCorrect = selectedIndex === quiz.correct;
        
        document.querySelectorAll('.quiz-option').forEach((btn, idx) => {
            btn.classList.add('disabled');
            if (idx === quiz.correct) {
                btn.classList.add('correct');
            } else if (idx === selectedIndex && !isCorrect) {
                btn.classList.add('incorrect');
            }
        });
        
        if (isCorrect) {
            this.state.quizCorrect++;
            this.addPoints(10);
            document.getElementById('quiz-current').textContent = this.state.quizCorrect;
        }
        
        const explanationDiv = document.querySelector('.quiz-explanation');
        explanationDiv.innerHTML = `<p><strong>${isCorrect ? '✅ Correct!' : '❌ Incorrect'}</strong></p><p>${quiz.explanation}</p>`;
        explanationDiv.style.display = 'block';
        
        const submitBtn = document.getElementById('submit-quiz-btn');
        submitBtn.textContent = this.state.currentQuizIndex === chapter.quiz.length - 1 ? 'Continue to Code Challenge →' : 'Next Question →';
        submitBtn.dataset.checked = 'true';
    }
    
    nextQuizQuestion() {
        const chapter = chaptersData.find(c => c.id === this.state.currentChapter);
        this.state.currentQuizIndex++;
        
        if (this.state.currentQuizIndex >= chapter.quiz.length) {
            this.showCodeChallenge();
        } else {
            this.showQuiz();
        }
    }
    
    showCodeChallenge() {
        const chapter = chaptersData.find(c => c.id === this.state.currentChapter);
        const challenge = chapter.codeChallenge;
        
        document.getElementById('code-challenge').innerHTML = `
            <h3>${challenge.title}</h3>
            <p>${challenge.description}</p>
            <div class="requirements">
                <strong>Requirements:</strong>
                <ul>
                    ${challenge.requirements.map(req => `<li>${req}</li>`).join('')}
                </ul>
            </div>
        `;
        
        document.getElementById('code-editor').value = challenge.starterCode;
        document.getElementById('preview-area').innerHTML = '<div class="phone-preview"><div class="text">Run your code to see preview</div></div>';
        document.getElementById('submit-code-btn').disabled = true;
        
        this.showScreen('code-screen');
    }
    
    runCode() {
        const code = document.getElementById('code-editor').value;
        const chapter = chaptersData.find(c => c.id === this.state.currentChapter);
        const challenge = chapter.codeChallenge;
        
        let score = 0;
        let feedback = [];
        
        if (code.includes('@Composable')) {
            score += 25;
            feedback.push('✅ Uses @Composable annotation');
        } else {
            feedback.push('❌ Missing @Composable annotation');
        }
        
        const functionName = chapter.id === 1 ? 'WelcomeCard' : chapter.id === 2 ? 'ProfileCard' : 'TodoItem';
        if (code.includes(`fun ${functionName}`)) {
            score += 25;
            feedback.push('✅ Correct function name');
        } else {
            feedback.push(`❌ Function should be named ${functionName}`);
        }
        
        if (code.includes('Modifier') && (code.includes('padding') || code.includes('size'))) {
            score += 25;
            feedback.push('✅ Uses modifiers properly');
        } else {
            feedback.push('❌ Missing or incorrect modifier usage');
        }
        
        if (code.includes('Text(') || code.includes('Text(')) {
            score += 25;
            feedback.push('✅ Contains Text composable');
        } else {
            feedback.push('❌ Missing Text composable');
        }
        
        const preview = document.getElementById('preview-area');
        preview.innerHTML = `
            <div class="phone-preview">
                <div class="text">Preview</div>
                ${chapter.id === 1 ? '<div class="text" style="padding: 20px; background: #f0f0f0; border-radius: 8px;">Welcome to Compose!</div>' : ''}
                ${chapter.id === 2 ? '<div class="box"></div><div class="text">John Doe</div><div class="row"><div class="text">Posts: 42</div><div class="text">Followers: 100</div></div>' : ''}
                ${chapter.id === 3 ? '<div class="row"><input type="checkbox" /> <span style="text-decoration: line-through;">Learn Compose</span></div>' : ''}
            </div>
        `;
        
        const feedbackHtml = `
            <div style="margin-top: 10px; padding: 10px; background: ${score >= 75 ? 'rgba(76, 175, 80, 0.2)' : 'rgba(255, 152, 0, 0.2)'}; border-radius: 8px;">
                <div style="font-weight: bold; margin-bottom: 5px;">Score: ${score}/100</div>
                ${feedback.map(f => `<div style="font-size: 0.9rem;">${f}</div>`).join('')}
            </div>
        `;
        
        preview.innerHTML += feedbackHtml;
        
        document.getElementById('submit-code-btn').disabled = score < 50;
        document.getElementById('submit-code-btn').dataset.score = score;
    }
    
    submitCode() {
        const score = parseInt(document.getElementById('submit-code-btn').dataset.score);
        this.completeChapter(score);
    }
    
    showHint() {
        if (this.state.totalPoints < 5) {
            this.showAchievement('Not enough XP for hint!', '💡');
            return;
        }
        
        this.addPoints(-5);
        this.state.hintsUsed++;
        
        const hints = {
            1: 'Try using Card composable with padding modifier, then add a Text inside.',
            2: 'Start with a Column, add a Box for the avatar, then Text for name, and a Row for stats.',
            3: 'Use state hoisting: pass completed state and onToggle callback as parameters.'
        };
        
        alert(`💡 Hint: ${hints[this.state.currentChapter]}`);
    }
    
    completeChapter(codeScore) {
        const chapter = chaptersData.find(c => c.id === this.state.currentChapter);
        
        const baseXP = chapter.xp;
        const quizBonus = this.state.quizCorrect * 10;
        const codeBonus = Math.floor(codeScore / 10);
        const hintPenalty = this.state.hintsUsed * 5;
        const totalXP = baseXP + quizBonus + codeBonus - hintPenalty;
        
        this.addPoints(totalXP);
        
        if (!this.state.completedChapters.includes(chapter.id)) {
            this.state.completedChapters.push(chapter.id);
            this.state.streak++;
            
            if (chapter.badge && !this.state.badges.includes(chapter.badge.name)) {
                this.state.badges.push(chapter.badge.name);
                this.showAchievement(`Badge Earned: ${chapter.badge.name}!`, chapter.badge.icon);
            }
        }
        
        const nextChapter = chaptersData.find(c => c.id === this.state.currentChapter + 1);
        if (nextChapter && !this.state.unlockedChapters.includes(nextChapter.id)) {
            this.state.unlockedChapters.push(nextChapter.id);
        }
        
        if (this.state.quizCorrect === chapter.quiz.length) {
            this.addPoints(25);
            if (!this.state.badges.includes('Perfect Score')) {
                this.state.badges.push('Perfect Score');
                this.showAchievement('Badge Earned: Perfect Score!', '💎');
            }
        }
        
        const accuracy = Math.round((this.state.quizCorrect / chapter.quiz.length) * 100);
        document.getElementById('earned-xp').textContent = `+${totalXP}`;
        document.getElementById('accuracy').textContent = `${accuracy}%`;
        
        const badgeDiv = document.getElementById('badge-earned');
        if (chapter.badge) {
            badgeDiv.innerHTML = `
                <div class="badge">
                    <span>${chapter.badge.icon}</span>
                    <span>${chapter.badge.name}</span>
                </div>
            `;
        } else {
            badgeDiv.innerHTML = '';
        }
        
        const nextBtn = document.getElementById('next-chapter-btn');
        if (nextChapter) {
            nextBtn.style.display = 'inline-block';
            nextBtn.textContent = `Next: ${nextChapter.title} →`;
        } else {
            nextBtn.style.display = 'none';
        }
        
        this.renderChapterList();
        this.saveState();
        this.showScreen('complete-screen');
    }
    
    showAchievement(text, icon = '🏆') {
        const popup = document.getElementById('achievement-popup');
        popup.querySelector('.achievement-text').textContent = text;
        popup.querySelector('.achievement-icon').textContent = icon;
        popup.classList.add('show');
        
        setTimeout(() => {
            popup.classList.remove('show');
        }, 3000);
    }
    
    resetCode() {
        const chapter = chaptersData.find(c => c.id === this.state.currentChapter);
        document.getElementById('code-editor').value = chapter.codeChallenge.starterCode;
        document.getElementById('submit-code-btn').disabled = true;
    }
    
    bindEvents() {
        document.getElementById('start-btn').addEventListener('click', () => {
            if (this.state.currentChapter && this.state.unlockedChapters.includes(this.state.currentChapter)) {
                this.startChapter(this.state.currentChapter);
            } else {
                this.startChapter(1);
            }
        });
        
        document.getElementById('chapter-list').addEventListener('click', (e) => {
            const chapterItem = e.target.closest('.chapter-item');
            if (chapterItem && !chapterItem.classList.contains('locked')) {
                this.startChapter(parseInt(chapterItem.dataset.chapter));
            }
        });
        
        document.getElementById('prev-btn').addEventListener('click', () => {
            if (this.state.currentStep > 0) {
                this.state.currentStep--;
                this.showLesson();
            }
        });
        
        document.getElementById('next-btn').addEventListener('click', () => {
            const chapter = chaptersData.find(c => c.id === this.state.currentChapter);
            if (this.state.currentStep < chapter.lessons.length - 1) {
                this.state.currentStep++;
                this.showLesson();
            } else {
                this.showQuiz();
            }
        });
        
        document.getElementById('quiz-content').addEventListener('click', (e) => {
            if (e.target.classList.contains('quiz-option') && !e.target.classList.contains('disabled')) {
                this.selectQuizOption(parseInt(e.target.dataset.index));
            }
        });
        
        document.getElementById('submit-quiz-btn').addEventListener('click', () => {
            const btn = document.getElementById('submit-quiz-btn');
            if (btn.dataset.checked === 'true') {
                this.nextQuizQuestion();
            } else {
                this.checkQuizAnswer();
            }
        });
        
        document.getElementById('run-code-btn').addEventListener('click', () => this.runCode());
        document.getElementById('submit-code-btn').addEventListener('click', () => this.submitCode());
        document.getElementById('reset-code-btn').addEventListener('click', () => this.resetCode());
        document.getElementById('hint-btn').addEventListener('click', () => this.showHint());
        
        document.getElementById('next-chapter-btn').addEventListener('click', () => {
            const nextChapter = this.state.currentChapter + 1;
            if (this.state.unlockedChapters.includes(nextChapter)) {
                this.startChapter(nextChapter);
            }
        });
        
        document.getElementById('back-to-menu-btn').addEventListener('click', () => {
            this.state.currentChapter = null;
            this.renderChapterList();
            this.showScreen('welcome-screen');
        });
    }
}

const game = new ComposeQuest();