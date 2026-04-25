document.addEventListener('DOMContentLoaded', () => {
    // 1. スムーススクロール (Smooth scroll)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                window.scrollTo({
                    top: target.offsetTop - 40,
                    behavior: 'smooth'
                });
            }
        });
    });

    // 2. よくある質問のアコーディオン (FAQ Accordion)
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        question.addEventListener('click', () => {
            // 排他的なアコーディオン（他を開いたら閉じる）
            faqItems.forEach(i => {
                if (i !== item) {
                    i.classList.remove('active');
                    if (i.querySelector('.toggle-icon')) i.querySelector('.toggle-icon').textContent = '+';
                }
            });

            const isActive = item.classList.contains('active');
            const icon = item.querySelector('.toggle-icon');

            if (isActive) {
                item.classList.remove('active');
                if (icon) icon.textContent = '+';
            } else {
                item.classList.add('active');
                if (icon) icon.textContent = '−';
            }
        });
    });

    // 3. スクロール時のフェードインアニメーション (Intersection Observer)
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.animate-element').forEach(el => {
        observer.observe(el);
    });

    // 4. 固定CTA（フローティングボタン）の表示制御
    const floatingCta = document.getElementById('floatingCta');
    const heroSection = document.querySelector('.fv');

    if (floatingCta && heroSection) {
        const handleScroll = () => {
            // ファーストビューのCTAボタンを過ぎた辺りで表示
            if (window.scrollY > heroSection.offsetHeight * 0.7) {
                floatingCta.classList.add('visible');
            } else {
                floatingCta.classList.remove('visible');
            }
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll(); // 初期状態の判定
    }
});
