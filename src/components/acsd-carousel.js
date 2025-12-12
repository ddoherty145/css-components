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
          :host { 
            display: block; 
            position: relative; 
          }
          .slides { 
            display: flex; 
            overflow: hidden; 
            border-radius: var(--radius-lg);
            position: relative;
            width: 100%;
          }
          ::slotted(img) {
            min-width: 100%;
            width: 100%;
            flex-shrink: 0;
            display: block;
            object-fit: cover;
            height: auto;
            max-height: 500px;
          }
          .dots { 
            display: flex; 
            justify-content: center; 
            gap: var(--space-xs); 
            margin-top: var(--space-md); 
          }
          .dot { 
            width: 10px; 
            height: 10px; 
            border: 2px solid var(--color-border); 
            border-radius: 50%;
            background: transparent;
            cursor: pointer;
            transition: background 0.2s;
          }
          .dot.active { 
            background: var(--color-primary);
            border-color: var(--color-primary);
          }
          button { 
            position: absolute; 
            top: 50%; 
            transform: translateY(-50%); 
            background: rgba(0,0,0,0.5); 
            color: white; 
            border: none; 
            width: 44px; 
            height: 44px; 
            border-radius: 50%;
            cursor: pointer;
            z-index: 10;
            font-size: 1.2rem;
            transition: background 0.2s;
          }
          button:hover {
            background: rgba(0,0,0,0.7);
          }
          button[part="prev"] {
            left: var(--space-md);
          }
          button[part="next"] {
            right: var(--space-md);
          }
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
      
      // Wait for slotted content to be available and images to load
      const initCarousel = () => {
        const slides = this.getSlides()
        if (slides.length > 0) {
          this.updateDots()
          this.update()
          
          // Ensure images have proper styling
          slides.forEach(img => {
            if (!img.style.width) {
              img.style.width = '100%'
              img.style.height = 'auto'
              img.style.display = 'block'
            }
          })
        }
      }
      
      // Try immediately and also after a short delay
      initCarousel()
      setTimeout(initCarousel, 100)
      
      // Also listen for image load events
      this.querySelectorAll('img').forEach(img => {
        if (img.complete) {
          initCarousel()
        } else {
          img.addEventListener('load', initCarousel)
          img.addEventListener('error', () => {
            console.warn('Carousel image failed to load:', img.src)
            initCarousel()
          })
        }
      })
  
      this.shadowRoot.querySelector('[part="next"]').onclick = () => this.next()
      this.shadowRoot.querySelector('[part="prev"]').onclick = () => this.prev()
  
      if (this.autoplay) {
        this.interval = setInterval(() => this.next(), 5000)
      }
    }
  
    getSlides() {
      return Array.from(this.querySelectorAll('img'))
    }
  
    next() {
      const slides = this.getSlides()
      if (slides.length === 0) return
      this.index = (this.index + 1) % slides.length
      this.update()
    }
  
    prev() {
      const slides = this.getSlides()
      if (slides.length === 0) return
      this.index = (this.index - 1 + slides.length) % slides.length
      this.update()
    }
  
    update() {
      const slides = this.getSlides()
      if (slides.length === 0) return
      
      this.slides.style.transform = `translateX(-${this.index * 100}%)`
      this.updateDots()
    }
  
    updateDots() {
      const slides = this.getSlides()
      if (slides.length === 0) return
      
      // Clear existing dots
      this.dotsContainer.innerHTML = ''
      
      // Create dots for each slide
      slides.forEach((_, i) => {
        const dot = document.createElement('div')
        dot.className = 'dot' + (i === this.index ? ' active' : '')
        dot.setAttribute('aria-label', `Go to slide ${i + 1}`)
        dot.onclick = () => {
          this.index = i
          this.update()
        }
        this.dotsContainer.appendChild(dot)
      })
    }
  
    disconnectedCallback() {
      if (this.interval) clearInterval(this.interval)
    }
  }
  
  customElements.define('acsd-carousel', AcsdCarousel)