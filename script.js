document.addEventListener('DOMContentLoaded', () => {
    const logoContainer = document.getElementById('logo-container');
    const logoMic = document.getElementById('logo-mic');
    const loadingSpinner = document.getElementById('loading-spinner');
    const loadingText = document.getElementById('loading-text');
    const splashScreen = document.getElementById('splash-screen');
    const mainApp = document.getElementById('main-app');

    const messages = [
        "正在初始化...",
        "正在创建音频...",
        "正在启动NAR Singer..."
    ];

    setTimeout(() => {
        logoContainer.classList.add('show');
    }, 100);

    setTimeout(() => {
        logoMic.style.transition = 'opacity 1s ease';
        logoMic.style.opacity = '0';
        
        setTimeout(() => {
            logoMic.style.display = 'none';
            loadingSpinner.style.display = 'block';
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
            }, 500);
        }, 1000);
    }, 2000);

    setTimeout(() => {
        splashScreen.style.opacity = '0';
        setTimeout(() => {
            splashScreen.classList.add('hidden');
            mainApp.classList.remove('hidden');
            setTimeout(() => {
                mainApp.classList.add('show');
            }, 50);
        }, 500);
    }, 4500);
});