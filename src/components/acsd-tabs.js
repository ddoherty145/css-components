class AcsdTabs extends HTMLElement {
  connectedCallback() {
    if (this.children.length === 0) return

    const tabs = [...this.querySelectorAll('acsd-tab')]
    const panels = [...this.querySelectorAll('acsd-tab-panel')]

    tabs.forEach((tab, i) => {
      tab.setAttribute('role', 'tab')
      tab.setAttribute('aria-selected', i === 0)
      tab.setAttribute('tabindex', i === 0 ? '0' : '-1')

      tab.addEventListener('click', () => this.selectTab(i))
      tab.addEventListener('keydown', e => {
        if (e.key === 'ArrowRight') this.selectTab((i + 1) % tabs.length)
        if (e.key === 'ArrowLeft') this.selectTab((i - 1 + tabs.length) % tabs.length)
      })
    })

    this.selectTab(0)
  }

  selectTab(index) {
    const tabs = this.querySelectorAll('acsd-tab')
    const panels = this.querySelectorAll('acsd-tab-panel')

    tabs.forEach((t, i) => {
      const selected = i === index
      t.setAttribute('aria-selected', selected)
      t.tabIndex = selected ? 0 : -1
      panels[i].hidden = !selected
    })

    this.dispatchEvent(new CustomEvent('tabchange', { detail: { index } }))
  }
}

customElements.define('acsd-tabs', AcsdTabs)