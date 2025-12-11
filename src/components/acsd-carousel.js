class AcsdCarousel extends HTMLElement {
    constructor() {
      super()
      this.attachShadow({ mode: 'open' })
      this.index = 0
      this.autoplay = this.hasAttribute('autoplay')
      this.interval = null
    }
  
    connectedCallback() {
      this.shadowRoot.innerHTML = /* html */`
        <style>
          @import url('/src/styles/acsd.css');
          :host { display: block; position: relative; }
          .slides { display: flex; overflow: hidden; border-radius: var(--radius-lg); }
          .slide { min-width: 100%; transition: transform 0.4s ease; }
          .dots { display: flex; justify-content: center; gap: var(--space-xs); margin-top: var(--space-md); }
          .dot { width: 10px; height: 10px; border-radius: 2px solid var(--color-border); border-radius: 50%; }
          .dot.active { background: var(--color-primary); }
          button { position: absolute; top: 50%; transform: translateY(-50%); background: rgba(0,0,0,0.5); color: white; border: none; width: 44px; height: 44px; border-radius: 50%; }
        </style>
  
        <div class="slides" part="slides">
          <slot></slot>
        </div>
        <div class="dots" part="dots"></div>
        <button part="prev" aria-label="Previous">←</button>
        <button part="next" aria-label="Next">→</button>
      `
  
      this.slides = this.shadowRoot.querySelector('.slides')
      this.dotsContainer = this.shadowRoot.querySelector('.dots')
      this.updateDots()
  
      this.shadowRoot.querySelector('[part="next"]').onclick = () => this.next()
      this.shadowRoot.querySelector('[part="prev"]').onclick = () => this.prev()
  
      if (this.autoplay) {
        this.interval = setInterval(() => this.next(), 5000)
      }
    }
  
    next() {
      this.index = (this.index + 1) % this.children.length
      this.update()
    }
  
    prev() {
      this.index = (this.index - 1 + this.children.length) % this.children.length
      this.update()
    }
  
    update() {
      this.slides.style.transform = `translateX(-${this.index * 100}%)`
      this.updateDots()
    }
  
    updateDots() {
      // create dots if not exist
      // highlight active
    }
  
    disconnectedCallback() {
      if (this.interval) clearInterval(this.interval)
    }
  }
  
  customElements.define('acsd-carousel', AcsdCarousel)