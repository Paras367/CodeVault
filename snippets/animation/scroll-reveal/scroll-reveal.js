// scroll-reveal.js
export class ScrollReveal {
  constructor(options = {}) {
    this.options = {
      threshold: options.threshold || 0.1,
      rootMargin: options.rootMargin || '0px 0px -50px 0px',
      animateClass: options.animateClass || 'is-revealed',
      ...options
    };
    this.observer = null;
    this.init();
  }

  init() {
    this.observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add(this.options.animateClass);
     
          if (this.options.once !== false) this.observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: this.options.threshold,
      rootMargin: this.options.rootMargin
    });

    document.querySelectorAll('[data-scroll-reveal]').forEach(el => {
      this.observer.observe(el);
    });
  }
}

// Auto-initialize if imported directly
// new ScrollReveal();
