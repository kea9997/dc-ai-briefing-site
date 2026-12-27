(() => {
    'use strict';

    const canvas = document.querySelector('[data-td-particles]');
    const toggle = document.querySelector('[data-td-motion-toggle]');
    const photo = canvas?.parentElement.querySelector('img');
    if (!photo || !toggle) return;

    // Cable centerlines in the 1200 × 900 device-rack photo.
    const routes = [
        'M 424 743 C 392 746 361 753 341 735 C 325 721 320 698 316 675 L 310 601',
        'M 455 733 C 473 711 465 691 455 672 C 449 660 447 646 446 628 L 444 589',
        'M 586 721 C 603 701 597 680 586 655 C 580 642 578 629 578 616 L 575 580',
        'M 715 710 C 733 685 721 664 712 645 C 707 634 704 621 704 611 L 701 572',
        'M 844 700 C 857 676 844 653 836 635 C 832 624 832 613 832 604 L 830 569',
        'M 861 702 C 892 701 929 701 945 690 C 965 676 962 653 953 630 C 948 619 946 609 945 599 L 944 563',
        'M 424 742 C 556 730 727 713 904 699',
    ];
    const clips = [[425, 468], [554, 601], [687, 733], [819, 862]];
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const svgNS = 'http://www.w3.org/2000/svg';
    const fullCircle = Math.PI * 2;
    let context;
    let tracks;
    let inView = !('IntersectionObserver' in window);
    let paused = false;
    let frame = 0;
    let previous = null;
    let seconds = 0;

    function sampleRoutes() {
        const svg = document.createElementNS(svgNS, 'svg');
        svg.setAttribute('width', '0');
        svg.setAttribute('height', '0');
        svg.setAttribute('aria-hidden', 'true');
        const path = document.createElementNS(svgNS, 'path');
        svg.appendChild(path);
        document.body.appendChild(svg);
        try {
            return routes.map((route, index) => {
                path.setAttribute('d', route);
                const length = Math.floor(path.getTotalLength());
                const points = Array.from({ length: length + 1 }, (_, distance) => path.getPointAtLength(distance));
                return { length, points, phase: index * .43, bundle: index === routes.length - 1 };
            });
        } finally {
            svg.remove();
        }
    }

    function drawPacket(track) {
        const speed = track.bundle ? 168 : 122;
        const travelTime = track.length / speed;
        const leg = travelTime + .22;
        const time = (seconds + track.phase) % (2 * leg);
        const outbound = time < leg;
        const travel = (outbound ? time : time - leg) * speed;
        const direction = outbound ? 1 : -1;
        const head = outbound ? travel : track.length - travel;
        const color = outbound ? '220, 249, 125' : '131, 243, 202';

        for (let tail = 4; tail >= 0; tail--) {
            const distance = Math.round(head - tail * 6 * direction);
            if (distance <= 0 || distance >= track.length) continue;
            const { x, y } = track.points[distance];
            let opacity = Math.min(1, distance / 12, (track.length - distance) / 12);
            if (track.bundle) {
                for (const [start, end] of clips) {
                    opacity = Math.min(opacity, Math.max(0, (start - x) / 5, (x - end) / 5));
                }
            }
            if (opacity === 0) continue;

            if (tail === 0) {
                const glow = context.createRadialGradient(x, y, 0, x, y, 13);
                glow.addColorStop(0, `rgba(${color}, .77)`);
                glow.addColorStop(.36, `rgba(${color}, .3)`);
                glow.addColorStop(1, `rgba(${color}, 0)`);
                context.globalAlpha = opacity;
                context.fillStyle = glow;
                context.fillRect(x - 13, y - 13, 26, 26);
            }

            context.globalAlpha = opacity * (1 - tail * .17);
            context.fillStyle = tail === 0 ? '#f3ffdc' : `rgb(${color})`;
            context.beginPath();
            context.arc(x, y, 3.7 - tail * .55, 0, fullCircle);
            context.fill();
        }
    }

    function paint() {
        context.clearRect(0, 0, 1200, 900);
        for (const track of tracks) drawPacket(track);
        context.globalAlpha = 1;
    }

    function resize() {
        if (!tracks) return;
        const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
        const width = Math.max(1, Math.round(canvas.clientWidth * ratio));
        const height = Math.max(1, Math.round(canvas.clientHeight * ratio));
        if (canvas.width !== width) canvas.width = width;
        if (canvas.height !== height) canvas.height = height;
        context.setTransform(width / 1200, 0, 0, height / 900, 0, 0);
        if (!reduced.matches && inView && !document.hidden) paint();
    }

    function animate(now) {
        if (previous === null || now - previous >= 1000 / 30 - 1) {
            if (previous !== null) seconds += Math.min((now - previous) / 1000, .08);
            previous = now;
            paint();
        }
        frame = requestAnimationFrame(animate);
    }

    function update() {
        const visible = inView && !document.hidden;
        if (visible && !reduced.matches && photo.naturalWidth && context === undefined) {
            context = canvas.getContext('2d');
            if (context) {
                tracks = sampleRoutes();
                resize();
            }
        }
        toggle.hidden = !tracks || reduced.matches;
        if (visible && tracks && !reduced.matches && !paused) {
            if (!frame) frame = requestAnimationFrame(animate);
            return;
        }
        if (frame) cancelAnimationFrame(frame);
        frame = 0;
        previous = null;
        if (reduced.matches) context?.clearRect(0, 0, 1200, 900);
        else if (visible && paused && tracks) paint();
    }

    if ('ResizeObserver' in window) new ResizeObserver(resize).observe(canvas);
    else window.addEventListener('resize', resize, { passive: true });

    if ('IntersectionObserver' in window) {
        new IntersectionObserver(([entry]) => {
            inView = entry.isIntersecting;
            update();
        }).observe(canvas);
    }
    photo.addEventListener('load', update);
    document.addEventListener('visibilitychange', update);
    reduced.addEventListener('change', update);
    toggle.addEventListener('click', () => {
        paused = !paused;
        toggle.setAttribute('aria-pressed', String(paused));
        update();
    });
    update();
})();
