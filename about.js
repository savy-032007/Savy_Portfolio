/* ============================================================
   ABOUT SECTION — about.js
   Handles:
     1. Scroll-triggered progress bar fill via IntersectionObserver
     2. Animated number counter for stat boxes
     3. Typed terminal command effect in the footer
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── 1. PROGRESS BARS ──────────────────────────────────────
     Fills progress bars when they scroll into view.
     Uses CSS custom property --target set on each .progress-fill.
  ───────────────────────────────────────────────────────────── */
  const progressFills = document.querySelectorAll('.progress-fill');

  const progressObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = getComputedStyle(el).getPropertyValue('--target').trim();
        // Small delay so the user sees the animation
        setTimeout(() => {
          el.style.width = target;
        }, 300);
        progressObserver.unobserve(el);
      }
    });
  }, { threshold: 0.4 });

  progressFills.forEach(fill => progressObserver.observe(fill));


  /* ── 2. STAT NUMBER COUNTER ────────────────────────────────
     Counts up from 0 to the displayed value when the stat
     boxes scroll into view. Handles trailing '+' or '~' chars.
  ───────────────────────────────────────────────────────────── */
  const statNums = document.querySelectorAll('.stat-num');

  function animateCounter(el) {
    const raw     = el.textContent.trim();              // e.g. "4+", "10+", "5"
    const prefix  = raw.startsWith('~') ? '~' : '';
    const suffix  = raw.endsWith('+')  ? '+' : '';
    const target  = parseInt(raw.replace(/[^0-9]/g, ''), 10);

    if (isNaN(target)) return;

    const duration = 1200; // ms
    const steps    = 40;
    const interval = duration / steps;
    let   current  = 0;

    el.textContent = prefix + '0' + suffix;

    const timer = setInterval(() => {
      current += Math.ceil(target / steps);
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      el.textContent = prefix + current + suffix;
    }, interval);
  }

  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        statsObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.6 });

  statNums.forEach(num => statsObserver.observe(num));


  /* ── 3. TYPED TERMINAL COMMAND ─────────────────────────────
     Replaces the static command text in .terminal-footer .cmd
     with a character-by-character typing effect once it's
     scrolled into view.
  ───────────────────────────────────────────────────────────── */
  const terminalCmd = document.querySelector('.terminal-footer .cmd');

  if (terminalCmd) {
    const fullText    = terminalCmd.textContent.trim();
    terminalCmd.textContent = '';

    let charIndex = 0;

    function typeNext() {
      if (charIndex < fullText.length) {
        terminalCmd.textContent += fullText[charIndex];
        charIndex++;
        setTimeout(typeNext, 55);
      }
    }

    const terminalObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          // Wait for the footer's CSS fadeUp animation to finish first
          setTimeout(typeNext, 1100);
          terminalObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.8 });

    terminalObserver.observe(terminalCmd.closest('.terminal-footer'));
  }


  /* ── 4. PANEL HOVER SOUND (optional subtle effect) ─────────
     Adds a very faint cyan flash to panel borders on hover
     without needing extra CSS classes — purely JS-driven.
     Remove this block if you don't want any JS hover effects.
  ───────────────────────────────────────────────────────────── */
  const panels = document.querySelectorAll('.panel');

  panels.forEach(panel => {
    panel.addEventListener('mouseenter', () => {
      panel.style.boxShadow = '0 0 20px rgba(0, 240, 255, 0.08), inset 0 0 30px rgba(0, 240, 255, 0.02)';
    });
    panel.addEventListener('mouseleave', () => {
      panel.style.boxShadow = 'none';
    });
  });

});
