const track = document.querySelector('#project-track');
if (track) {
    const cards = [...track.querySelectorAll('.project-card')];
    const controls = document.querySelector('.project-controls');
    const [previous, next] = controls.querySelectorAll('button');
    const position = document.querySelector('#project-position');
    const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
    const photo = track.querySelector('.drone-image img');
    if (photo) {
        const checkPhoto = () => photo.parentElement.classList.toggle('missing', !photo.naturalWidth);
        photo.addEventListener('error', checkPhoto);
        photo.addEventListener('load', checkPhoto);
        if (photo.complete) checkPhoto();
    }

    const format = number => String(number).padStart(2, '0');
    const visible = () => Number(getComputedStyle(track).getPropertyValue('--visible'));
    const stride = () => cards[0].getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap);
    const last = () => Math.max(0, cards.length - visible());
    const clamp = i => Math.max(0, Math.min(last(), i));
    const current = () => clamp(Math.round(track.scrollLeft / stride()));

    function update() {
        const start = current();
        const end = Math.min(cards.length, start + visible());
        const range = format(start + 1) + (end > start + 1 ? '–' + format(end) : '');
        const label = range + ' / ' + format(cards.length);
        if (position.textContent !== label) position.textContent = label;
        controls.hidden = !last();
        previous.disabled = start === 0;
        next.disabled = start === last();
    }

    function move(index) {
        track.scrollTo({left: clamp(index) * stride(), behavior: reduceMotion.matches ? 'instant' : 'smooth'});
    }

    if (cards.length) {
        previous.addEventListener('click', () => move(current() - 1));
        next.addEventListener('click', () => move(current() + 1));
        track.addEventListener('keydown', event => {
            if (event.target !== track || event.altKey || event.ctrlKey || event.metaKey) return;
            const keys = {ArrowLeft: current() - 1, ArrowRight: current() + 1, Home: 0, End: last()};
            if (Object.hasOwn(keys, event.key)) {
                event.preventDefault();
                move(keys[event.key]);
            }
        });
        track.addEventListener('scroll', update, {passive: true});
        new ResizeObserver(update).observe(track);
        update();
    }
}
