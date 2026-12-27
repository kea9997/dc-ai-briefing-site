'use strict';

if ('IntersectionObserver' in window) {
    const steps = document.querySelectorAll('[data-td-flow-visual]');
    const toggle = document.querySelector('[data-td-workflow-toggle]');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const visible = new Set();
    let paused = false;

    function shouldPlay(step) {
        return visible.has(step) && !document.hidden && !reducedMotion.matches && !paused;
    }

    function updatePlayback() {
        if (toggle) toggle.hidden = reducedMotion.matches;
        for (const step of steps) step.classList.toggle('is-playing', shouldPlay(step));
    }

    const visibleSteps = new IntersectionObserver(entries => {
        for (const { target, isIntersecting, intersectionRatio } of entries) {
            if (isIntersecting && intersectionRatio >= .6) visible.add(target);
            else visible.delete(target);
            target.classList.toggle('is-playing', shouldPlay(target));
        }
    }, { threshold: [0, .6] });

    for (const step of steps) {
        const photo = step.querySelector('img');
        const motion = step.querySelector('.td-flow-motion');
        motion.addEventListener('animationend', event => {
            if (event.animationName !== 'td-flow-cycle' || !shouldPlay(step)) return;
            step.classList.remove('is-playing');
            // Apply the reset before starting the next CSS animation.
            void motion.getBoundingClientRect();
            step.classList.add('is-playing');
        });
        if (photo.complete && photo.naturalWidth) visibleSteps.observe(step);
        else photo.addEventListener('load', () => visibleSteps.observe(step), { once: true });
    }

    document.addEventListener('visibilitychange', updatePlayback);
    reducedMotion.addEventListener('change', updatePlayback);
    toggle?.addEventListener('click', () => {
        paused = !paused;
        toggle.setAttribute('aria-pressed', String(paused));
        updatePlayback();
    });
    updatePlayback();
}

document.addEventListener('click', async event => {
    const button = event.target.closest('[data-ai-copy]');
    if (!button) return;
    const guide = button.closest('[data-ai-guide]');
    const prompt = guide.querySelector('[data-ai-prompt]');
    const status = guide.querySelector('.td-ai-status');
    const english = document.documentElement.lang === 'en';
    try {
        await navigator.clipboard.writeText(prompt.value);
        status.textContent = english ? 'Copied.' : '복사했습니다.';
    } catch {
        guide.querySelector('[data-ai-details]').open = true;
        prompt.focus();
        prompt.select();
        status.textContent = english ? 'Copy the selected prompt.' : '선택된 요청문을 복사하세요.';
    }
});
