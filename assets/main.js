(function () {
    'use strict';

    var header = document.querySelector('.site-header');
    var navToggle = document.querySelector('.nav-toggle');
    var navLinks = document.getElementById('navLinks');
    var navMore = document.querySelector('.nav-more');
    var moreBtn = document.querySelector('.more-btn');

    if (navMore && navMore.querySelector('[aria-current="page"]')) {
        navMore.classList.add('current');
    }

    function setMenu(open) {
        if (!navToggle || !navLinks) {
            return;
        }
        navLinks.classList.toggle('open', open);
        navToggle.classList.toggle('active', open);
        navToggle.setAttribute('aria-expanded', String(open));
        navToggle.setAttribute('aria-label', open ? '关闭导航菜单' : '打开导航菜单');
        document.body.classList.toggle('menu-open', open);
    }

    function setMore(open) {
        if (!navMore || !moreBtn) {
            return;
        }
        navMore.classList.toggle('open', open);
        moreBtn.setAttribute('aria-expanded', String(open));
    }

    if (navToggle && navLinks) {
        navToggle.addEventListener('click', function () {
            setMenu(!navLinks.classList.contains('open'));
        });
    }

    if (moreBtn) {
        moreBtn.addEventListener('click', function (event) {
            event.stopPropagation();
            setMore(!navMore.classList.contains('open'));
        });
    }

    if (navLinks) {
        navLinks.addEventListener('click', function (event) {
            if (event.target.closest('a')) {
                setMore(false);
                if (window.innerWidth <= 980) {
                    setMenu(false);
                }
            }
        });
    }

    document.addEventListener('click', function (event) {
        if (navMore && navMore.classList.contains('open') && !navMore.contains(event.target)) {
            setMore(false);
        }
    });

    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape') {
            setMenu(false);
            setMore(false);
        }
    });

    window.addEventListener('resize', function () {
        if (window.innerWidth > 980) {
            setMenu(false);
        }
    });

    if (header) {
        var onScroll = function () {
            header.classList.toggle('scrolled', window.scrollY > 6);
        };
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
    }

    /* 点击联系方式复制 */
    var toast = document.getElementById('toast');
    var toastTimer;

    function showToast(message) {
        if (!toast) {
            return;
        }
        toast.textContent = message;
        toast.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(function () {
            toast.classList.remove('show');
        }, 1800);
    }

    function fallbackCopy(text) {
        var area = document.createElement('textarea');
        area.value = text;
        area.setAttribute('readonly', '');
        area.style.position = 'fixed';
        area.style.top = '-9999px';
        document.body.appendChild(area);
        area.select();
        try {
            document.execCommand('copy');
            showToast('已复制：' + text);
        } catch (err) {
            showToast('复制失败，请手动复制');
        }
        document.body.removeChild(area);
    }

    Array.prototype.forEach.call(document.querySelectorAll('[data-copy]'), function (button) {
        button.addEventListener('click', function () {
            var text = button.getAttribute('data-copy');
            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(text).then(function () {
                    showToast('已复制：' + text);
                }, function () {
                    fallbackCopy(text);
                });
            } else {
                fallbackCopy(text);
            }
        });
    });

    /* 滚动出现动画 */
    var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var revealTargets = document.querySelectorAll('[data-reveal]');

    if ('IntersectionObserver' in window && !reduceMotion) {
        var observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('in');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.08, rootMargin: '0px 0px -6% 0px' });

        Array.prototype.forEach.call(revealTargets, function (element) {
            element.classList.add('reveal');
            observer.observe(element);
        });
    }
})();
