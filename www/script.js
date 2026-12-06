document.addEventListener('DOMContentLoaded', () => {
    const logoContainer = document.getElementById('logo-container');
    const logoCanvas = document.getElementById('logo-canvas');
    const logoMic = document.getElementById('logo-mic');
    const loadingSpinner = document.getElementById('loading-spinner');
    const loadingText = document.getElementById('loading-text');
    const splashScreen = document.getElementById('splash-screen');
    const mainApp = document.getElementById('main-app');
    const agreementModal = document.getElementById('agreement-modal');
    const btnAgree = document.getElementById('btn-agree');
    const checkboxAgree = document.getElementById('checkbox-agree');
    const btnScrollBottom = document.getElementById('btn-scroll-bottom');
    const agreementScroll = document.getElementById('agreement-scroll');
    const agreementEnd = document.getElementById('agreement-end');
    const mainContent = document.getElementById('main-content');
    const iconSettings = document.getElementById('icon-settings');
    const eggToast = document.getElementById('egg-toast');

    const messages = [
        "正在初始化...",
        "正在创建音频...",
        "正在启动NAR Singer..."
    ];

    setTimeout(() => {
        logoContainer.classList.add('show');
    }, 100);

    setTimeout(() => {
        logoMic.classList.add('leaving');

        setTimeout(() => {
            logoMic.style.display = 'none';
            loadingSpinner.style.display = 'block';

            requestAnimationFrame(() => {
                requestAnimationFrame(() => loadingSpinner.classList.add('in'));
            });
            setTimeout(() => loadingSpinner.classList.add('in'), 60);
            loadingText.classList.add('show');

            let msgIndex = 0;
            loadingText.innerText = messages[msgIndex];

            const msgInterval = setInterval(() => {
                msgIndex++;
                if (msgIndex < messages.length) {
                    loadingText.innerText = messages[msgIndex];
                } else {
                    clearInterval(msgInterval);
                }
            }, 666);
        }, 220);
    }, 2100);

    setTimeout(() => {
        splashScreen.style.opacity = '0';

        setTimeout(() => {
            splashScreen.classList.add('hidden');

            const isAgreed = localStorage.getItem('nar_agreed');
            if (!isAgreed) {
                openAgreement();
            } else {
                showMainApp();
            }
        }, 500);

    }, 3600);

    function openAgreement() {
        agreementModal.classList.remove('hidden');
        checkboxAgree.checked = false;
        checkboxAgree.disabled = true;
        btnAgree.disabled = true;
        agreementScroll.scrollTop = 0;

        setTimeout(tryUnlock, 80);
    }

    function showMainApp() {
        mainApp.classList.remove('hidden');
        setTimeout(() => {
            mainApp.classList.add('show');
        }, 50);
    }

    function unlockAgree() {
        if (!checkboxAgree.disabled) return;
        checkboxAgree.disabled = false;
        btnScrollBottom.style.display = 'none';
        btnScrollBottom.dataset.done = '1';
    }

    function isAtBottom() {
        return agreementScroll.scrollTop + agreementScroll.clientHeight >= agreementScroll.scrollHeight - 4;
    }

    function tryUnlock() {
        if (isAtBottom()) unlockAgree();
    }

    if ('IntersectionObserver' in window) {
        const io = new IntersectionObserver(() => tryUnlock(), {
            root: agreementScroll,
            rootMargin: '0px 0px -1px 0px',
            threshold: 0
        });
        io.observe(agreementEnd);
    }

    agreementScroll.addEventListener('scroll', tryUnlock, { passive: true });

    btnScrollBottom.addEventListener('click', () => {

        agreementScroll.scrollTop = agreementScroll.scrollHeight;
        unlockAgree();
        agreementScroll.scrollTo({
            top: agreementScroll.scrollHeight,
            behavior: 'smooth'
        });
    });

    checkboxAgree.addEventListener('change', (e) => {
        btnAgree.disabled = !e.target.checked;
    });

    btnAgree.addEventListener('click', () => {
        localStorage.setItem('nar_agreed', 'true');
        agreementModal.classList.add('hidden');
        showMainApp();
    });

    const settingsModal = document.getElementById('settings-modal');
    const aboutModal = document.getElementById('about-modal');

    iconSettings.addEventListener('click', () => {
        settingsModal.classList.remove('hidden');
    });

    document.getElementById('btn-open-agreement').addEventListener('click', () => {
        settingsModal.classList.add('hidden');
        openAgreement();
        btnAgree.innerText = '关闭协议';
        btnAgree.disabled = false;
        checkboxAgree.checked = true;
    });

    document.getElementById('btn-open-about').addEventListener('click', () => {
        settingsModal.classList.add('hidden');
        aboutModal.classList.remove('hidden');
    });

    document.getElementById('btn-close-settings').addEventListener('click', () => {
        settingsModal.classList.add('hidden');
    });

    document.getElementById('btn-close-about').addEventListener('click', () => {
        aboutModal.classList.add('hidden');
    });

    const welcome = document.getElementById('welcome');
    const emptyCard = document.getElementById('empty-card');
    const btnNewProject = document.getElementById('btn-new-project');

    welcome.addEventListener('click', () => {
        alert('🎉 恭喜你发现了彩蛋！NAR Singer 正在努力开发中，敬请期待。');
    });

    const projectPlaceholder = () => {
        alert('项目功能将在 V1.3 内测版上线，敬请期待。');
    };

    emptyCard.addEventListener('click', projectPlaceholder);
    btnNewProject.addEventListener('click', projectPlaceholder);

    const EGG_ITEMS = [
        { text: 'NAR————Singer', icon: 'assets/logo-nar.svg' },
        { text: 'PAPE NARSH STUDIO', icon: 'assets/pape-narsh.png' }
    ];

    const EGG_EMOJIS = ['😀', '😂', '😅', '😑', '😥', '😭', '😡', '🧊', '❤', '💙'];

    function pickEmojis(n) {
        const pool = EGG_EMOJIS.slice();
        const picked = [];
        while (picked.length < n && pool.length) {
            picked.push(pool.splice(Math.floor(Math.random() * pool.length), 1)[0]);
        }
        return picked;
    }

    function spawnEggEmoji(x, y, faces) {
        const n = faces.length;
        faces.forEach((face, i) => {
            const el = document.createElement('div');
            el.className = 'float-emoji';
            el.textContent = face;
            el.style.left = (x + (i - (n - 1) / 2) * 26) + 'px';
            el.style.top = y + 'px';
            document.body.appendChild(el);
            setTimeout(() => el.remove(), 1200);
        });
    }

    function spawnEggIcon(x, y, src) {
        const img = document.createElement('img');
        img.className = 'float-icon';
        img.src = src;
        img.alt = '';
        img.style.left = x + 'px';
        img.style.top = y + 'px';
        document.body.appendChild(img);
        setTimeout(() => img.remove(), 1200);
    }

    function pickItem() {
        let i = lastEggIndex;
        while (i === lastEggIndex) {
            i = Math.floor(Math.random() * EGG_ITEMS.length);
        }
        lastEggIndex = i;
        return EGG_ITEMS[i];
    }

    function showEggToast(text) {
        eggToast.textContent = text;
        eggToast.classList.add('show');
        clearTimeout(showEggToast._t);
        showEggToast._t = setTimeout(() => eggToast.classList.remove('show'), 2200);
    }

    let eggCooldownUntil = 0;
    let lastEggIndex = -1;
    let eggClickCount = 0;

    agreementScroll.addEventListener('click', (e) => {
        const now = performance.now();
        if (now < eggCooldownUntil) return;
        eggCooldownUntil = now + 100;

        eggClickCount += 1;

        const isIce = eggClickCount % 5 === 0;
        const x = e.clientX || window.innerWidth / 2;
        const y = e.clientY || window.innerHeight / 2;

        if (isIce) {
            spawnEggEmoji(x, y, ['🧊', '🧊', '🧊']);
            showEggToast('冰冰冰！');
        } else {
            const item = pickItem();
            spawnEggIcon(x, y, item.icon);
            showEggToast(item.text);
        }
    });
});





