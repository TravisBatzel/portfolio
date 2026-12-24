// Each gallery reads its photographs and captions directly from the page.
document.querySelectorAll('.gallery').forEach(gallery => {
    const track = gallery.querySelector('.slides');
    const photos = [...track.querySelectorAll('img')];
    if (!photos.length) return;
    const thumbs = gallery.querySelector('.thumbnails');
    const controls = gallery.querySelector('figcaption');
    const [back, next] = controls.querySelectorAll('button');
    const expand = gallery.querySelector('.expand');
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    let active = -1;

    const viewer = document.createElement('dialog');
    viewer.className = 'viewer';
    viewer.setAttribute('aria-label','Enlarged photograph');
    viewer.innerHTML = '<button aria-label="Close photograph" autofocus>×</button><img alt=""><div><button aria-label="Previous photograph">←</button><p aria-live="polite"></p><button aria-label="Next photograph">→</button></div>';
    document.body.append(viewer);
    const [close, prevLarge, nextLarge] = viewer.querySelectorAll('button');
    const large = viewer.querySelector('img');
    const number = n => String(n).padStart(2,'0');
    const selectors = photos.map((photo, i) => {
        const button = document.createElement('button');
        button.setAttribute('aria-label','Show ' + photo.dataset.label);
        const thumbnail = new Image();
        thumbnail.src = photo.src;
        thumbnail.alt = '';
        button.append(thumbnail);
        button.onclick = () => go(i);
        thumbs.append(button);
        return button;
    });

    function display(index) {
        active = index;
        const photo = photos[active];
        const count = number(active + 1) + ' / ' + number(photos.length);
        controls.querySelector('.counter').textContent = count;
        controls.querySelector('.caption').textContent = photo.alt;
        selectors.forEach((button,i) => button.setAttribute('aria-pressed',i === active));
        if (viewer.open) {
            large.src = photo.src;
            large.alt = photo.alt;
            viewer.querySelector('p').textContent = count + ' · ' + photo.alt;
        }
    }
    function go(index) {
        const target = (index + photos.length) % photos.length;
        track.scrollTo({left:target * track.getBoundingClientRect().width,
            behavior: viewer.open || motion.matches ? 'instant' : 'smooth'});
        display(target);
    }
    function sync() {
        const index = Math.round(track.scrollLeft / track.getBoundingClientRect().width);
        if (!viewer.open && photos[index] && active !== index) display(index);
    }
    let timer;
    track.addEventListener('scroll', () => {
        clearTimeout(timer);
        timer = setTimeout(sync, 110);
    });
    new ResizeObserver(() => track.scrollLeft = active * track.getBoundingClientRect().width).observe(track);
    back.onclick = prevLarge.onclick = () => go(active-1);
    next.onclick = nextLarge.onclick = () => go(active+1);
    function openPhoto() {
        viewer.showModal();
        display(active);
    }
    expand.onclick = openPhoto;
    track.onclick = openPhoto;
    close.onclick = () => viewer.close();
    for (const el of [viewer,gallery]) {
        el.addEventListener('keydown', e => {
            if (e.key === 'Enter' && e.target === track) openPhoto();
            if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
            e.preventDefault();
            go(active + (e.key === 'ArrowRight' ? 1 : -1));
        });
    }
    let start;
    large.ontouchstart = e => start = e.touches.length === 1 ? e.touches[0].clientX : null;
    large.ontouchend = e => {
        if (start == null) return;
        const delta = start - e.changedTouches[0].clientX;
        if (Math.abs(delta) > 55) go(active + Math.sign(delta));
        start = null;
    };
    display(0);
    controls.hidden = expand.hidden = false;
    gallery.classList.add('ready');
});
