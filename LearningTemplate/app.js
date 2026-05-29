(function () {
    const TOTAL_ROUNDS = 10;
    let viewportListenersMounted = false;

    function esc(value) {
        return String(value == null ? '' : value).replace(/[&<>"']/g, function (char) {
            return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char];
        });
    }

    function readJson(key, fallback) {
        try {
            return JSON.parse(localStorage.getItem(key) || JSON.stringify(fallback));
        } catch (error) {
            return fallback;
        }
    }

    function shuffle(list) {
        const copy = [...list];
        for (let i = copy.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [copy[i], copy[j]] = [copy[j], copy[i]];
        }
        return copy;
    }

    function unique(list) {
        return [...new Set(list)];
    }

    function defaults(project) {
        project.labels = Object.assign({
            item: '項目',
            group: '品牌',
            name: '型號',
            groupAll: '全部',
            catalog: '圖鑑',
            quiz: '測驗',
            guide: '對照',
            combo: '品牌+型號',
            family: '分類',
            year: '年代',
            cue: '辨識重點',
            search: '搜尋名稱、分類、特徵',
            sourcePrefix: '資料',
            best: '最佳',
            round: '本輪'
        }, project.labels || {});
        project.questions = Object.assign({
            group: '這個項目屬於哪一個' + project.labels.group + '？',
            name: '這個項目的' + project.labels.name + '是什麼？',
            combo: '選出正確的' + project.labels.group + '與' + project.labels.name
        }, project.questions || {});
        project.nav = Object.assign({
            catalog: project.labels.catalog,
            quiz: project.labels.quiz,
            guide: project.labels.guide
        }, project.nav || {});
        project.difficultyLabels = Object.assign({ easy: '入門', medium: '進階', hard: '挑戰' }, project.difficultyLabels || {});
        project.storagePrefix = project.storagePrefix || project.id || 'learningProject';
        return project;
    }

    function syncViewportHeight() {
        document.documentElement.style.setProperty('--app-height', window.innerHeight + 'px');
    }

    function visualModeKey(project) {
        return project.storagePrefix + ':visualMode';
    }

    function visualMode(project) {
        try {
            const saved = localStorage.getItem(visualModeKey(project));
            return saved === 'svg' ? 'svg' : 'image';
        } catch (error) {
            return 'image';
        }
    }

    function setVisualMode(project, mode) {
        try {
            localStorage.setItem(visualModeKey(project), mode);
        } catch (error) {
            // Ignore storage failures; the current rerender still applies.
        }
    }

    function visualToggleHtml(project) {
        if (project.visualToggle === false) return '';
        const mode = visualMode(project);
        return `
            <button type="button" id="visual-mode-toggle" class="visual-toggle" data-mode="${mode}" role="switch" aria-checked="${mode === 'image'}" aria-label="圖檔與 SVG 切換">
                <span class="image-label">圖檔</span>
                <span class="svg-label">SVG</span>
            </button>
        `;
    }

    function icon(name) {
        if (name === 'quiz') {
            return '<svg class="tab-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l8 4v6c0 5-3.5 7.5-8 8-4.5-.5-8-3-8-8V7z" fill="none" stroke="currentColor" stroke-width="2"/><path d="M9 12l2 2 4-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
        }
        if (name === 'guide') {
            return '<svg class="tab-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M7 4v16M17 4v16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
        }
        return '<svg class="tab-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v14H4z" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8 9h8M8 13h5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
    }

    function renderShell(page, project) {
        const titles = {
            catalog: project.catalogTitle || project.labels.catalog,
            quiz: project.quizTitle || project.title,
            guide: project.guideTitle || project.labels.guide
        };
        const subtitles = {
            catalog: project.catalogSubtitle || project.subtitle,
            quiz: project.quizSubtitle || project.subtitle,
            guide: project.guideSubtitle || project.subtitle
        };
        document.title = titles[page] || project.title;
        document.getElementById('app').innerHTML = `
            <header class="app-header">
                <div class="header-inner">
                    <div class="app-title">
                        <strong>${esc(titles[page] || project.title)}</strong>
                        <span>${esc(subtitles[page] || '')}</span>
                    </div>
                    <div class="header-actions">
                        <div class="header-stat" id="header-stat"></div>
                        ${visualToggleHtml(project)}
                    </div>
                </div>
            </header>
            <main class="app-main">
                <div class="main-inner" id="main-inner"></div>
            </main>
            <nav class="tab-bar" aria-label="主導覽">
                <a class="tab-item ${page === 'catalog' ? 'active' : ''}" href="catalog.html">${icon('catalog')}${esc(project.nav.catalog)}</a>
                <a class="tab-item ${page === 'quiz' ? 'active' : ''}" href="quiz-challenge.html">${icon('quiz')}${esc(project.nav.quiz)}</a>
                <a class="tab-item ${page === 'guide' ? 'active' : ''}" href="brand-guide.html">${icon('guide')}${esc(project.nav.guide)}</a>
            </nav>
        `;
    }

    function setHeaderStat(html) {
        document.getElementById('header-stat').innerHTML = html;
    }

    function difficultyLabel(project, level) {
        return project.difficultyLabels[level] || level || '';
    }

    function answerText(item, mode, project) {
        if (mode === 'group') return item.group;
        if (mode === 'name') return item.name;
        return item.group + ' / ' + item.name;
    }

    function answerSub(item, mode, project) {
        if (mode === 'group') return [item.family, item.name].filter(Boolean).join(' · ');
        if (mode === 'name') return [item.group, item.family].filter(Boolean).join(' · ');
        return [item.family, item.year].filter(Boolean).join(' · ');
    }

    function modeLabel(mode, project) {
        if (mode === 'group') return project.labels.group;
        if (mode === 'name') return project.labels.name;
        return project.labels.combo;
    }

    function quizScopes(project) {
        return Array.isArray(project.quizScopes) ? project.quizScopes : [];
    }

    function itemScope(item) {
        if (item.quizScope) return item.quizScope;
        return item.art && item.art.shape === 'story' ? 'story' : 'character';
    }

    function scopeMatches(item, scope) {
        if (!scope || scope.key === 'all') return true;
        const include = scope.include || [scope.key];
        return include.includes(itemScope(item));
    }

    function scopeItems(project, scopeKey) {
        const scope = quizScopes(project).find(item => item.key === scopeKey);
        if (!scope || scope.key === 'all') return project.items;
        return project.items.filter(item => scopeMatches(item, scope));
    }

    function scopeLabel(scopeKey, project) {
        const scope = quizScopes(project).find(item => item.key === scopeKey);
        return scope ? scope.label : '';
    }

    function scopeToolbarHtml(project, activeScope) {
        const scopes = quizScopes(project);
        if (!scopes.length) return '';
        return `
            <div class="segmented" aria-label="測驗範圍">
                ${scopes.map(scope => `<button type="button" data-scope="${esc(scope.key)}" class="${scope.key === activeScope ? 'active' : ''}">${esc(scope.label)}</button>`).join('')}
            </div>
        `;
    }

    function sourceNote(project) {
        if (!project.sourceNote) return '';
        return '<p class="source-note">' + esc(project.sourceNote) + '</p>';
    }

    function sourceLinkHtml(item, project) {
        if (!item.sourceUrl) return '';
        const label = item.sourceTitle || item.name || item.sourceUrl;
        const prefix = project.labels.sourcePrefix || 'Reference';
        return `<a class="source-link" href="${esc(item.sourceUrl)}" target="_blank" rel="noreferrer">${esc(prefix)} ${esc(label)}</a>`;
    }

    function phoneticHtml(value) {
        if (!value) return '';
        return `<span class="phonetic">${esc(value)}</span>`;
    }

    function itemPhonetic(item) {
        return [item.groupTranslation || item.groupPhonetic, item.namePhonetic].filter(Boolean).join(' / ');
    }

    function groupAssist(item) {
        return item.groupTranslation || item.groupPhonetic;
    }

    function visualHtml(item, project, options = {}) {
        const svg = TemplateArt.render(item, project);
        const forceSvg = options.forceSvg || visualMode(project) === 'svg';
        const imageUrl = !forceSvg && item.imageUrl ? item.imageUrl : '';
        if (!imageUrl) return svg;
        return `
            <div class="visual-stack">
                <img class="object-image" src="${esc(imageUrl)}" alt="${esc(item.group + ' ' + item.name)}" loading="lazy" referrerpolicy="no-referrer"
                     onerror="this.closest('.visual-stack').classList.add('image-failed')">
                <div class="svg-fallback">${svg}</div>
            </div>
        `;
    }

    function mountQuiz(project) {
        const main = document.getElementById('main-inner');
        const bestKey = project.storagePrefix + ':best';
        const missedKey = project.storagePrefix + ':missed';
        const storage = {
            best: readJson(bestKey, {}),
            missed: readJson(missedKey, [])
        };
        const quiz = {
            mode: 'combo',
            scope: project.defaultQuizScope || (quizScopes(project)[0] && quizScopes(project)[0].key) || 'all',
            onlyMissed: false,
            round: 0,
            score: 0,
            answered: false,
            hintVisible: false,
            current: null,
            options: [],
            missedThisRun: []
        };

        main.innerHTML = `
            <div class="toolbar">
                <div class="segmented" aria-label="測驗模式">
                    <button type="button" data-mode="combo" class="active">${esc(project.labels.combo)}</button>
                    <button type="button" data-mode="group">${esc(project.labels.group)}</button>
                    <button type="button" data-mode="name">${esc(project.labels.name)}</button>
                </div>
                ${scopeToolbarHtml(project, quiz.scope)}
                <button type="button" id="missed-btn" class="btn ghost">錯題練習</button>
                <button type="button" id="restart-btn" class="btn secondary">重新開始</button>
            </div>
            ${sourceNote(project)}
            <div id="quiz-root"></div>
        `;
        const root = document.getElementById('quiz-root');
        const missedBtn = document.getElementById('missed-btn');

        function activeItems() {
            const items = scopeItems(project, quiz.scope);
            return items.length >= 4 ? items : project.items;
        }

        function bestId() {
            return quiz.scope ? quiz.mode + ':' + quiz.scope : quiz.mode;
        }

        function pool() {
            const items = activeItems();
            if (!quiz.onlyMissed) return items;
            const missedSet = new Set(storage.missed);
            const missedPool = items.filter(item => missedSet.has(item.id));
            return missedPool.length >= 4 ? missedPool : items;
        }

        function optionPool(target) {
            if (project.optionScope === 'sameGroup') {
                const sameGroup = activeItems().filter(item => item.id !== target.id && item.group === target.group);
                if (sameGroup.length >= 3) return sameGroup;
            }
            return activeItems().filter(item => item.id !== target.id);
        }

        function buildOptions(target) {
            if (quiz.mode === 'group') {
                let groups = unique(activeItems().map(item => item.group)).filter(group => group !== target.group);
                if (groups.length < 3) {
                    groups = unique(project.items.map(item => item.group)).filter(group => group !== target.group);
                }
                return shuffle([target.group, ...shuffle(groups).slice(0, 3)]).map(group => {
                    const sample = project.items.find(item => item.group === group);
                    return { key: group, main: group, sub: sample ? sample.family : project.labels.group };
                });
            }
            const candidates = shuffle(optionPool(target)).slice(0, 3);
            return shuffle([target, ...candidates]).map(item => ({
                key: item.id,
                main: answerText(item, quiz.mode, project),
                sub: answerSub(item, quiz.mode, project)
            }));
        }

        function quizMetaTags(item) {
            const fields = project.quizMeta || ['family', 'difficulty', 'year'];
            return fields.map(field => {
                if (field === 'difficulty') return difficultyLabel(project, item.difficulty);
                if (field === 'tag') return item.tags && item.tags[0];
                return item[field];
            }).filter(Boolean).map(value => '<span class="hint-tag">' + esc(value) + '</span>');
        }

        function quizCueHtml(item) {
            const cues = item.quizCues || [];
            if (!cues.length) return '';
            return '<ul class="cue-list quiz-cue-list">' + cues.map(cue => '<li>' + esc(cue) + '</li>').join('') + '</ul>';
        }

        function balancedPool(items) {
            const balance = project.balanceQuizScopes;
            if (!Array.isArray(balance) || quiz.scope !== 'all') return items;
            const targetScope = balance[(quiz.round - 1) % balance.length];
            const scoped = items.filter(item => itemScope(item) === targetScope);
            return scoped.length >= 4 ? scoped : items;
        }

        function correctKey() {
            return quiz.mode === 'group' ? quiz.current.group : quiz.current.id;
        }

        function updateHeader() {
            const best = storage.best[bestId()];
            setHeaderStat(`
                <span>${esc(project.labels.round)}</span><b>${Math.min(quiz.round, TOTAL_ROUNDS)}/${TOTAL_ROUNDS}</b>
                <span>${esc(project.labels.best)}</span><b>${best ? best + '/' + TOTAL_ROUNDS : '-'}</b>
            `);
            missedBtn.classList.toggle('active', quiz.onlyMissed);
            missedBtn.textContent = quiz.onlyMissed ? '全部題庫' : '錯題練習';
        }

        function rememberMiss(id) {
            storage.missed = unique([id, ...storage.missed]).slice(0, 50);
            localStorage.setItem(missedKey, JSON.stringify(storage.missed));
        }

        function startQuiz() {
            quiz.round = 0;
            quiz.score = 0;
            quiz.answered = false;
            quiz.hintVisible = false;
            quiz.current = null;
            quiz.options = [];
            quiz.missedThisRun = [];
            updateHeader();
            nextQuestion();
        }

        function nextQuestion() {
            if (quiz.round >= TOTAL_ROUNDS) {
                renderSummary();
                return;
            }
            quiz.round += 1;
            quiz.answered = false;
            quiz.hintVisible = false;
            const activePool = balancedPool(pool());
            quiz.current = activePool[Math.floor(Math.random() * activePool.length)];
            quiz.options = buildOptions(quiz.current);
            updateHeader();
            renderQuestion();
        }

        function renderQuestion() {
            const item = quiz.current;
            const hints = quizMetaTags(item);
            if (quiz.hintVisible && item.cues && item.cues[0]) {
                hints.push('<span class="hint-tag">' + esc(item.cues[0]) + '</span>');
            }
            const questionText = item.quizQuestion || project.questions[quiz.mode];
            const visualItem = project.hideQuizBadge ? { ...item, art: { ...(item.art || {}), badge: '' } } : item;
            root.innerHTML = `
                <section class="quiz-layout">
                    <div class="panel visual-stage">
                        <div>
                            <div class="question-meta">
                                <span>${esc([scopeLabel(quiz.scope, project), modeLabel(quiz.mode, project)].filter(Boolean).join(' / '))}測驗</span>
                                <span>得分 ${quiz.score}</span>
                            </div>
                            <p class="question-text">${esc(questionText)}</p>
                            ${quizCueHtml(item)}
                        </div>
                        <div class="visual-frame">${visualHtml(visualItem, project)}</div>
                        <div class="hint-row">${hints.join('')}</div>
                    </div>
                    <div class="panel answer-panel">
                        <div class="option-grid">
                            ${quiz.options.map(option => `
                                <button type="button" class="option-btn" data-answer="${esc(option.key)}">
                                    <strong>${esc(option.main)}</strong>
                                    <span>${esc(option.sub)}</span>
                                </button>
                            `).join('')}
                        </div>
                        <div id="feedback" class="feedback">
                            <strong>等待作答</strong>
                            <span>${esc(project.quizHelp || '先觀察輪廓、比例、材質與關鍵細節。')}</span>
                        </div>
                        <div class="quiz-actions">
                            <button type="button" class="btn ghost" id="hint-btn">${quiz.hintVisible ? '隱藏提示' : '顯示提示'}</button>
                            <button type="button" class="btn" id="next-btn" disabled>下一題</button>
                        </div>
                    </div>
                </section>
            `;
            document.querySelectorAll('.option-btn').forEach(button => {
                button.addEventListener('click', () => checkAnswer(button));
            });
            document.getElementById('hint-btn').addEventListener('click', () => {
                if (!quiz.answered) {
                    quiz.hintVisible = !quiz.hintVisible;
                    renderQuestion();
                }
            });
            document.getElementById('next-btn').addEventListener('click', nextQuestion);
        }

        function checkAnswer(button) {
            if (quiz.answered) return;
            quiz.answered = true;
            const expected = correctKey();
            const isCorrect = button.dataset.answer === expected;
            if (isCorrect) {
                quiz.score += 1;
            } else {
                rememberMiss(quiz.current.id);
                quiz.missedThisRun.push(quiz.current.id);
            }
            document.querySelectorAll('.option-btn').forEach(option => {
                option.disabled = true;
                if (option.dataset.answer === expected) option.classList.add('correct');
            });
            if (!isCorrect) button.classList.add('wrong');
            document.getElementById('feedback').innerHTML = isCorrect
                ? `<strong>答對</strong><span>${esc(answerText(quiz.current, 'combo', project))}</span>`
                : `<strong>答錯</strong><span>正確答案是 ${esc(answerText(quiz.current, 'combo', project))}</span>`;
            if (isCorrect) {
                setTimeout(nextQuestion, project.correctDelay || 650);
            } else {
                document.getElementById('next-btn').disabled = false;
            }
            updateHeader();
        }

        function renderSummary() {
            const key = bestId();
            if (!storage.best[key] || quiz.score > storage.best[key]) {
                storage.best[key] = quiz.score;
                localStorage.setItem(bestKey, JSON.stringify(storage.best));
            }
            updateHeader();
            const missedItems = unique(quiz.missedThisRun).map(id => project.items.find(item => item.id === id)).filter(Boolean);
            root.innerHTML = `
                <section class="panel visual-stage">
                    <div>
                        <div class="question-meta">
                            <span>${esc(modeLabel(quiz.mode, project))}測驗完成</span>
                            <span>${esc(project.labels.best)} ${storage.best[key]}/${TOTAL_ROUNDS}</span>
                        </div>
                        <p class="question-text">本輪得分 ${quiz.score}/${TOTAL_ROUNDS}</p>
                    </div>
                    <div class="summary-grid">
                        <div class="summary-cell"><span>正確</span><b>${quiz.score}</b></div>
                        <div class="summary-cell"><span>錯題</span><b>${missedItems.length}</b></div>
                        <div class="summary-cell"><span>模式</span><b>${esc(modeLabel(quiz.mode, project))}</b></div>
                    </div>
                    <div class="stack">
                        ${missedItems.length ? `
                            <div>
                                <h2 class="question-text">錯題重點</h2>
                                <ul class="cue-list">
                                    ${missedItems.map(item => `<li>${esc(item.group)} ${esc(item.name)}：${esc(item.cues[0])}</li>`).join('')}
                                </ul>
                            </div>
                        ` : '<div class="empty-state">這輪沒有錯題。</div>'}
                        <div class="quiz-actions">
                            <button type="button" class="btn" id="again-btn">再測一次</button>
                            <a class="btn ghost" href="catalog.html">查看圖鑑</a>
                        </div>
                    </div>
                </section>
            `;
            document.getElementById('again-btn').addEventListener('click', startQuiz);
        }

        document.querySelectorAll('[data-mode]').forEach(button => {
            button.addEventListener('click', () => {
                quiz.mode = button.dataset.mode;
                document.querySelectorAll('[data-mode]').forEach(item => item.classList.toggle('active', item === button));
                startQuiz();
            });
        });
        document.querySelectorAll('[data-scope]').forEach(button => {
            button.addEventListener('click', () => {
                quiz.scope = button.dataset.scope;
                document.querySelectorAll('[data-scope]').forEach(item => item.classList.toggle('active', item === button));
                startQuiz();
            });
        });
        missedBtn.addEventListener('click', () => {
            quiz.onlyMissed = !quiz.onlyMissed;
            startQuiz();
        });
        document.getElementById('restart-btn').addEventListener('click', startQuiz);
        startQuiz();
    }

    function mountCatalog(project) {
        const main = document.getElementById('main-inner');
        const state = { group: 'all', difficulty: 'all', query: '' };
        const groups = () => unique(project.items.map(item => item.group)).sort((a, b) => a.localeCompare(b));
        setHeaderStat(`
            <span>${esc(project.labels.item)}</span><b id="count-stat">0</b>
            <span>${esc(project.labels.group)}</span><b>${groups().length}</b>
        `);
        main.innerHTML = `
            <div class="toolbar">
                <input id="search-input" class="search-input" type="search" placeholder="${esc(project.labels.search)}" autocomplete="off">
                <div class="segmented" aria-label="難度篩選">
                    <button type="button" data-diff="all" class="active">全部</button>
                    <button type="button" data-diff="easy">入門</button>
                    <button type="button" data-diff="medium">進階</button>
                    <button type="button" data-diff="hard">挑戰</button>
                </div>
            </div>
            <div id="group-chips" class="chip-row"></div>
            ${sourceNote(project)}
            <div id="catalog-root" class="catalog-grid"></div>
        `;
        const root = document.getElementById('catalog-root');
        const chips = document.getElementById('group-chips');
        const countStat = document.getElementById('count-stat');

        function filteredItems() {
            const query = state.query.trim().toLowerCase();
            return project.items.filter(item => {
                if (state.group !== 'all' && item.group !== state.group) return false;
                if (state.difficulty !== 'all' && item.difficulty !== state.difficulty) return false;
                if (!query) return true;
                const haystack = [item.group, item.name, item.groupTranslation, item.groupPhonetic, item.namePhonetic, item.family, item.year, ...(item.tags || []), ...(item.cues || []), ...(item.specs || [])].join(' ').toLowerCase();
                return haystack.includes(query);
            });
        }

        function renderChips() {
            chips.innerHTML = [
                `<button type="button" class="chip ${state.group === 'all' ? 'active' : ''}" data-group="all">${esc(project.labels.groupAll)}</button>`,
                ...groups().map(group => `<button type="button" class="chip ${state.group === group ? 'active' : ''}" data-group="${esc(group)}">${esc(group)}</button>`)
            ].join('');
            chips.querySelectorAll('[data-group]').forEach(button => {
                button.addEventListener('click', () => {
                    state.group = button.dataset.group;
                    render();
                });
            });
        }

        function renderCard(item) {
            return `
                <article class="panel item-card">
                    <div class="visual-frame">${visualHtml(item, project)}</div>
                    <div class="item-title">
                        <div>
                            <h2 class="name-line"><span>${esc(item.group)} ${esc(item.name)}</span>${phoneticHtml(itemPhonetic(item))}</h2>
                            <p>${esc(item.family)} · ${esc(item.year)}</p>
                        </div>
                        <span class="badge ${item.difficulty === 'hard' ? 'warn' : 'dark'}">${esc(difficultyLabel(project, item.difficulty))}</span>
                    </div>
                    <div class="hint-row">${(item.tags || []).map(tag => `<span class="hint-tag">${esc(tag)}</span>`).join('')}</div>
                    <ul class="cue-list">${(item.cues || []).map(cue => `<li>${esc(cue)}</li>`).join('')}</ul>
                    ${sourceLinkHtml(item, project)}
                </article>
            `;
        }

        function render() {
            renderChips();
            const items = filteredItems();
            countStat.textContent = items.length;
            root.innerHTML = items.length
                ? items.map(renderCard).join('')
                : '<div class="panel empty-state">找不到符合條件的資料。</div>';
        }

        document.getElementById('search-input').addEventListener('input', event => {
            state.query = event.target.value;
            render();
        });
        document.querySelectorAll('[data-diff]').forEach(button => {
            button.addEventListener('click', () => {
                state.difficulty = button.dataset.diff;
                document.querySelectorAll('[data-diff]').forEach(item => item.classList.toggle('active', item === button));
                render();
            });
        });
        render();
    }

    function mountGuide(project) {
        const main = document.getElementById('main-inner');
        const grouped = project.items.reduce((acc, item) => {
            if (!acc[item.group]) acc[item.group] = [];
            acc[item.group].push(item);
            return acc;
        }, {});
        const entries = Object.entries(grouped).sort((a, b) => a[0].localeCompare(b[0]));
        setHeaderStat(`
            <span>${esc(project.labels.group)}</span><b>${entries.length}</b>
            <span>${esc(project.labels.item)}</span><b>${project.items.length}</b>
        `);
        main.innerHTML = `${sourceNote(project)}<div id="guide-root" class="guide-grid"></div>`;
        const root = document.getElementById('guide-root');

        function groupCue(items) {
            return items.flatMap(item => item.cues || []).slice(0, 3).map(cue => `<li>${esc(cue)}</li>`).join('');
        }

        root.innerHTML = entries.map(([group, items]) => {
            const sample = items[0];
            return `
                <section class="panel group-panel">
                    <div class="group-head">
                        <h2 class="name-line"><span>${esc(group)}</span>${phoneticHtml(groupAssist(sample))}</h2>
                        <span class="badge dark">${items.length} ${esc(project.labels.item)}</span>
                    </div>
                    <div class="visual-frame">${visualHtml(sample, project)}</div>
                    <ul class="cue-list">${groupCue(items)}</ul>
                    <table class="model-table">
                        <thead>
                            <tr>
                                <th>${esc(project.labels.name)}</th>
                                <th>${esc(project.labels.family)}</th>
                                <th>${esc(project.labels.cue)}</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${items.map(item => `
                                <tr>
                                    <td><strong class="name-line table-name"><span>${esc(item.name)}</span>${phoneticHtml(item.namePhonetic)}</strong></td>
                                    <td>${esc(item.family)}</td>
                                    <td>${esc(item.cues && item.cues[0])}</td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </section>
            `;
        }).join('');
    }

    function mount(page) {
        syncViewportHeight();
        if (!viewportListenersMounted) {
            window.addEventListener('resize', syncViewportHeight);
            window.addEventListener('orientationchange', syncViewportHeight);
            viewportListenersMounted = true;
        }
        const project = defaults(window.LEARNING_PROJECT);
        renderShell(page, project);
        const visualToggle = document.getElementById('visual-mode-toggle');
        if (visualToggle) {
            visualToggle.addEventListener('click', () => {
                setVisualMode(project, visualMode(project) === 'image' ? 'svg' : 'image');
                mount(page);
            });
        }
        if (page === 'catalog') mountCatalog(project);
        else if (page === 'guide') mountGuide(project);
        else mountQuiz(project);
    }

    window.LearningTemplate = { mount };
})();
