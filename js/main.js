/* ===========================
   NAV SCROLL + ACTIVE LINK
=========================== */
const nav   = document.getElementById('nav');
const toTop = document.getElementById('toTop');

window.addEventListener('scroll', () => {
    const y = window.scrollY;

    nav.classList.toggle('scrolled', y > 50);
    toTop.classList.toggle('show', y > 400);

    document.querySelectorAll('section[id]').forEach(sec => {
        const top    = sec.offsetTop - 110;
        const bottom = top + sec.offsetHeight;
        if (y >= top && y < bottom) {
            document.querySelectorAll('.nav-lnk').forEach(l => l.classList.remove('active'));
            const lnk = document.querySelector(`.nav-lnk[href="#${sec.id}"]`);
            if (lnk) lnk.classList.add('active');
        }
    });
});

/* ===========================
   HERO BG LOAD ANIMATION
=========================== */
document.getElementById('heroBg').classList.add('loaded');

/* ===========================
   MOBILE MENU
=========================== */
const mobMenu = document.getElementById('mobMenu');

document.getElementById('ham').addEventListener('click', () => {
    mobMenu.classList.add('open');
});

document.getElementById('mobClose').addEventListener('click', () => {
    mobMenu.classList.remove('open');
});

document.querySelectorAll('.mob-menu a').forEach(link => {
    link.addEventListener('click', () => {
        mobMenu.classList.remove('open');
    });
});

/* ===========================
   SCROLL TO TOP
=========================== */
toTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ===========================
   MAP BOX CLICK
=========================== */
document.getElementById('mapBox').addEventListener('click', () => {
    window.open('https://maps.google.com/?q=Sherpur,Bangladesh', '_blank');
});

/* ===========================
   SCROLL ANIMATIONS
=========================== */
const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
        if (e.isIntersecting) e.target.classList.add('vis');
    });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.fu, .fl, .fr').forEach(el => io.observe(el));

setTimeout(() => {
    document.querySelectorAll('.hero .fu').forEach(el => el.classList.add('vis'));
}, 150);

/* ===========================
   PORTFOLIO FILTER
=========================== */
document.querySelectorAll('.f-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.f-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.dataset.f;
        document.querySelectorAll('.p-item').forEach(item => {
            const show = filter === 'all' || item.dataset.c === filter;
            item.style.display = show ? '' : 'none';
        });
    });
});

/* ===========================
   LIGHTBOX
=========================== */
const lb    = document.getElementById('lb');
const lbImg = document.getElementById('lbImg');

document.querySelectorAll('.p-item').forEach(item => {
    item.addEventListener('click', () => {
        lbImg.src = item.querySelector('img').src;
        lb.classList.add('open');
        document.body.style.overflow = 'hidden';
    });
});

function closeLightbox() {
    lb.classList.remove('open');
    document.body.style.overflow = '';
}

document.getElementById('lbClose').addEventListener('click', closeLightbox);

lb.addEventListener('click', e => {
    if (e.target !== lbImg) closeLightbox();
});

document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeLightbox();
});

/* ===========================
   SMOOTH SCROLL
=========================== */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
        const href = anchor.getAttribute('href');
        if (href.length > 1) {
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                window.scrollTo({ top: target.offsetTop - 80, behavior: 'smooth' });
            }
        }
    });
});

/* ===========================
   HERO PARALLAX
=========================== */
const heroBg = document.querySelector('.hero-bg');

window.addEventListener('scroll', () => {
    if (heroBg && window.scrollY < window.innerHeight) {
        heroBg.style.transform = `translateY(${window.scrollY * 0.28}px)`;
    }
});

/* ===========================
   CONTACT FORM
=========================== */
document.getElementById('cForm').addEventListener('submit', e => {
    e.preventDefault();

    const btn = e.target.querySelector('button[type="submit"]');
    const originalHTML = btn.innerHTML;

    btn.innerHTML = '<i class="fas fa-check-circle"></i> Sent! We\'ll contact you within 24 hours.';
    btn.classList.add('btn-sent');
    btn.disabled = true;

    setTimeout(() => {
        btn.innerHTML = originalHTML;
        btn.classList.remove('btn-sent');
        btn.disabled = false;
        e.target.reset();
    }, 5000);
});
