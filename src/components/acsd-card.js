import { css } from '../styles/acsd.css' // or just rely on global if already imported

class AcsdCard extends HTMLElement {
  constructor() {
    super()
    this.attachShadow({ mode: 'open' })
  }

  connectedCallback() {
    const variant = this.getAttribute('variant') || 'default'

    this.shadowRoot.innerHTML = `
      <style>
        @import url('/src/styles/acsd.css');
        :host {
          display: block;
        }
        .card {
          background: var(--color-surface);
          border-radius: var(--radius-lg);
          overflow: hidden;
          box-shadow: var(--shadow-sm);
        }
        .card--info { border-left: 4px solid var(--color-info); }
        .card--success { border-left: 4px solid var(--color-success); }
        .card--warning { border-left: 4px solid var(--color-warning); }
        .card--danger { border-left: 4px solid var(--color-danger); }

        ::slotted([slot="header"]) {
          padding: var(--space-lg);
          border-bottom: 1px solid var(--color-border);
          font-weight: 600;
          margin: 0;
        }
        ::slotted([slot="footer"]) {
          padding: var(--space-lg);
          border-top: 1px solid var(--color-border);
          margin: 0;
        }
        .body { padding: var(--space-lg); }
      </style>

      <div class="card card--${variant}">
        <slot name="header"></slot>
        <div class="body"><slot></slot></div>
        <slot name="footer"></slot>
      </div>
    `
  }
}

customElements.define('acsd-card', AcsdCard)
export default AcsdCard
