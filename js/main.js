// AI 實戰應用公開班 - 課程重點回顧
// 阿峰老師（黃敬峰）

document.addEventListener('DOMContentLoaded', function() {
    // 平滑滾動處理
    initSmoothScroll();

    // 導覽列高亮
    initNavHighlight();

    // 儲存待辦清單狀態
    initActionCheckboxes();
});

// 平滑滾動
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                const navHeight = document.querySelector('.sticky-nav').offsetHeight;
                const targetPosition = targetElement.offsetTop - navHeight - 20;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// 導覽列高亮當前區塊
function initNavHighlight() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-list a');

    function highlightNav() {
        const scrollPosition = window.scrollY + 150;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === '#' + sectionId) {
                        link.classList.add('active');
                        link.style.background = '#e0e7ff';
                        link.style.color = '#2563eb';
                    } else {
                        link.style.background = '';
                        link.style.color = '';
                    }
                });
            }
        });
    }

    window.addEventListener('scroll', highlightNav);
    highlightNav();
}

// 待辦清單狀態儲存
function initActionCheckboxes() {
    const checkboxes = document.querySelectorAll('.action-checkbox input');
    const storageKey = 'ai-course-actions';

    // 載入儲存的狀態
    const savedState = JSON.parse(localStorage.getItem(storageKey) || '{}');
    checkboxes.forEach(checkbox => {
        if (savedState[checkbox.id]) {
            checkbox.checked = true;
        }
    });

    // 監聽變化並儲存
    checkboxes.forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            const state = JSON.parse(localStorage.getItem(storageKey) || '{}');
            state[this.id] = this.checked;
            localStorage.setItem(storageKey, JSON.stringify(state));

            // 添加完成動畫
            if (this.checked) {
                const actionItem = this.closest('.action-item');
                actionItem.style.transform = 'scale(1.02)';
                setTimeout(() => {
                    actionItem.style.transform = '';
                }, 200);
            }
        });
    });
}

// 卡片進場動畫
function initCardAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    const cards = document.querySelectorAll('.concept-card, .tool-card, .case-card, .action-item');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = `opacity 0.5s ease ${index * 0.1}s, transform 0.5s ease ${index * 0.1}s`;
        observer.observe(card);
    });
}
