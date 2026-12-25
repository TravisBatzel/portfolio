// Shared card layout for the home carousel and the project archive.
(() => {
    const archive = document.getElementById('archive-grid');
    const grid = archive || document.getElementById('project-track');
    if (!grid) return;
    const prefix = archive ? '../' : '';
    function add(parent, tag, css, text) {
        const node = document.createElement(tag);
        if (css) node.className = css;
        if (text) node.textContent = text;
        parent.append(node);
        return node;
    }
    const list = portfolioProjects.filter(project => archive || project.featured);
    const cards = list.map((project, i) => {
        const card = add(grid, project.page ? 'a' : 'article', 'project-card');
        card.id = project.id;
        if (project.page) {
            card.classList.add('case-link');
            card.href = prefix + project.page;
            card.setAttribute('aria-label', 'View ' + project.title + ' project');
            card.addEventListener('click', () => {
                try {
                    if (archive) sessionStorage.setItem('archiveOrigin', project.id);
                    else sessionStorage.removeItem('archiveOrigin');
                } catch {}
            });
        }
        const media = add(card, 'div', 'project-image');
        if (project.images.length > 1) {
            card.classList.add('swoolly-card');
            media.classList.add('swoolly-images');
        }
        for (const image of project.images) {
            const img = add(media, 'img', image.type);
            img.alt = image.alt;
            img.src = prefix + image.src;
        }
        const content = add(card, 'div', 'project-content');
        const meta = [String(i + 1).padStart(2, '0')];
        if (archive) meta.push(project.year, project.role);
        add(content, 'p', 'project-number', meta.filter(Boolean).join(' / '));
        const title = add(content, 'h3', '', project.title);
        if (project.page) {
            const arrow = add(title, 'span', '');
            arrow.setAttribute('aria-hidden', 'true');
            arrow.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19 19 5M6 5h13v13"/></svg>';
        }
        add(content, 'p', '', project.description);
        if (project.credit) add(content, 'p', 'project-credit', project.credit);
        const tags = add(content, 'div', 'tags');
        project.tags.forEach(tag => add(tags, 'span', '', tag));
        return card;
    });

    // Existing detail pages return to index.html#project-id.
    const hash = location.hash.slice(1);
    if (!archive) {
        let fromArchive = false;
        try {
            fromArchive = sessionStorage.getItem('archiveOrigin') === hash;
            sessionStorage.removeItem('archiveOrigin');
        } catch {}
        const target = portfolioProjects.find(p => p.id === hash);
        if (target && (!target.featured || fromArchive)) {
            location.replace('projects/index.html#' + hash);
        }
        if (!cards.length) grid.hidden = true;
        return;
    }
    const filters = document.getElementById('categories');
    const categories = ['All', ...new Set(list.flatMap(p => p.categories || []))];
    function show(category) {
        let count = 0;
        cards.forEach((card, i) => {
            card.hidden = category !== 'All' && !list[i].categories?.includes(category);
            if (!card.hidden) count++;
        });
        for (const btn of filters.children)
            btn.setAttribute('aria-pressed', String(btn.textContent === category));
        document.getElementById('total').textContent = count + (count === 1 ? ' project' : ' projects');
    }
    categories.forEach(category => {
        const btn = add(filters, 'button', '', category);
        btn.type = 'button';
        btn.onclick = () => show(category);
    });
    show('All');
})();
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
