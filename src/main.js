import './styles/acsd.css'
import './components/acsd-card.js'
import './components/acsd-tabs.js'
import './components/acsd-carousel.js'

document.querySelector('#app').innerHTML = `
  <div class="container" style="padding-block: 4rem">
    <h1>ACSD Web Components</h1>

    <acsd-card variant="info">
      <h3 slot="header">Account Ready</h3>
      <p>Your new project has been created successfully!</p>
      <div slot="footer">
        <button class="btn btn--primary">Open Project</button>
      </div>
    </acsd-card>

    <acsd-tabs>
      <acsd-tab>HTML</acsd-tab>
      <acsd-tab>CSS</acsd-tab>
      <acsd-tab>JS</acsd-tab>

      <acsd-tab-panel>Content for HTML...</acsd-tab-panel>
      <acsd-tab-panel>CSS is awesome...</acsd-tab-panel>
      <acsd-tab-panel>JavaScript powers the web</acsd-tab-panel>
    </acsd-tabs>

    <acsd-carousel autoplay>
      <img src="https://picsum.photos/800/400?1" alt="Slide 1">
      <img src="https://picsum.photos/800/400?2" alt="Slide 2">
      <img src="https://picsum.photos/800/400?3" alt="Slide 3">
    </acsd-carousel>
  </div>
`
