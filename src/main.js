import './styles/acsd.css'
import './components/acsd-card.js'
import './components/acsd-tabs.js'
import './components/acsd-carousel.js'

document.querySelector('#app').innerHTML = `
  <div class="container" style="padding-block: 4rem">
    <h1 style="margin-bottom: var(--space-2xl)">ACSD Web Components</h1>
    <p style="margin-bottom: var(--space-3xl); color: var(--color-muted); font-size: var(--font-size-lg);">
      A collection of custom web components built with modern web standards.
    </p>

    <!-- Card Component Section -->
    <div style="margin-bottom: var(--space-3xl)">
      <acsd-card>
        <h2 slot="header">acsd-card</h2>
        <p>A flexible card component with header, body, and footer slots. Supports multiple variants for different contexts.</p>
      </acsd-card>
    </div>

    <div style="display: grid; gap: var(--space-xl); margin-bottom: var(--space-3xl);">
      <acsd-card>
        <h3 slot="header">Default Card</h3>
        <p>This is a basic card with no variant. Perfect for general content display.</p>
        <div slot="footer">
          <button class="btn btn--secondary">Learn More</button>
        </div>
      </acsd-card>

      <acsd-card variant="info">
        <h3 slot="header">Info Card</h3>
        <p>Use the <code>variant="info"</code> attribute for informational messages. Great for tips and helpful content.</p>
        <div slot="footer">
          <button class="btn btn--primary">Got it</button>
        </div>
      </acsd-card>

      <acsd-card variant="success">
        <h3 slot="header">Success Card</h3>
        <p>Perfect for success messages and confirmations. Use <code>variant="success"</code> to highlight positive outcomes.</p>
        <div slot="footer">
          <button class="btn btn--primary">Continue</button>
        </div>
      </acsd-card>
    </div>

    <!-- Tabs Component Section -->
    <div style="margin-bottom: var(--space-3xl)">
      <acsd-card>
        <h2 slot="header">acsd-tabs</h2>
        <p>A tabbed interface component. Use <code>&lt;acsd-tab&gt;</code> for tab buttons and <code>&lt;acsd-tab-panel&gt;</code> for panel content. Fully keyboard accessible.</p>
      </acsd-card>
    </div>

    <div style="display: grid; gap: var(--space-xl); margin-bottom: var(--space-3xl);">
      <acsd-card>
        <h3 slot="header">Basic Tabs</h3>
        <acsd-tabs>
          <acsd-tab>Overview</acsd-tab>
          <acsd-tab>Features</acsd-tab>
          <acsd-tab>Pricing</acsd-tab>

          <acsd-tab-panel>
            <p>Welcome to the overview section. This demonstrates basic tab functionality.</p>
          </acsd-tab-panel>
          <acsd-tab-panel>
            <p>Here are the key features of our product. Tabs help organize content into digestible sections.</p>
          </acsd-tab-panel>
          <acsd-tab-panel>
            <p>Pricing information goes here. Users can navigate between tabs using keyboard arrows.</p>
          </acsd-tab-panel>
        </acsd-tabs>
      </acsd-card>

      <acsd-card>
        <h3 slot="header">Code Examples Tabs</h3>
        <acsd-tabs>
          <acsd-tab>HTML</acsd-tab>
          <acsd-tab>CSS</acsd-tab>
          <acsd-tab>JavaScript</acsd-tab>

          <acsd-tab-panel>
            <pre><code>&lt;acsd-card variant="info"&gt;
  &lt;h3 slot="header"&gt;Title&lt;/h3&gt;
  &lt;p&gt;Content here&lt;/p&gt;
&lt;/acsd-card&gt;</code></pre>
          </acsd-tab-panel>
          <acsd-tab-panel>
            <pre><code>.card {
  background: var(--color-surface);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-sm);
}</code></pre>
          </acsd-tab-panel>
          <acsd-tab-panel>
            <pre><code>class AcsdCard extends HTMLElement {
  connectedCallback() {
    // Component logic
  }
}</code></pre>
          </acsd-tab-panel>
        </acsd-tabs>
      </acsd-card>
    </div>

    <!-- Carousel Component Section -->
    <div style="margin-bottom: var(--space-3xl)">
      <acsd-card>
        <h2 slot="header">acsd-carousel</h2>
        <p>An image carousel component with navigation controls. Add the <code>autoplay</code> attribute for automatic sliding. Supports keyboard navigation and touch gestures.</p>
      </acsd-card>
    </div>

    <div style="display: grid; gap: var(--space-xl); margin-bottom: var(--space-3xl);">
      <acsd-card>
        <h3 slot="header">Carousel with Autoplay</h3>
        <acsd-carousel autoplay>
          <img src="https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/61dc4bb8-e845-41d3-a8b9-cd853d7a685f/daxog51-599b013e-07f6-48b9-b879-dfab11029de6.jpg/v1/fill/w_1280,h_768,q_75,strp/wandersail___way_of_kings_stormlight_archives_by_8_bitpunch_daxog51-fullview.jpg?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7ImhlaWdodCI6Ijw9NzY4IiwicGF0aCI6IlwvZlwvNjFkYzRiYjgtZTg0NS00MWQzLWE4YjktY2Q4NTNkN2E2ODVmXC9kYXhvZzUxLTU5OWIwMTNlLTA3ZjYtNDhiOS1iODc5LWRmYWIxMTAyOWRlNi5qcGciLCJ3aWR0aCI6Ijw9MTI4MCJ9XV0sImF1ZCI6WyJ1cm46c2VydmljZTppbWFnZS5vcGVyYXRpb25zIl19.WGYKOwTEwy1LnNtng-yDSnkEdxH4n0FtrW33CJIfDdU" alt="Nature scene 1">
          <img src="https://static.wikia.nocookie.net/mistborn/images/d/d3/Kredikshaw_luthadel01.jpg/revision/latest?cb=20130207182449" alt="Nature scene 2">
          <img src="https://www.muddycolors.com/wp-content/uploads/2020/02/wb_endpaper_6a-1.jpg" alt="Nature scene 3">
        </acsd-carousel>
      </acsd-card>

      <acsd-card>
        <h3 slot="header">Manual Carousel</h3>
        <p style="margin-bottom: var(--space-md);">This carousel requires manual navigation using the arrow buttons.</p>
        <acsd-carousel>
          <img src="https://picsum.photos/800/400?random=5" alt="Cityscape 1">
          <img src="https://picsum.photos/800/400?random=6" alt="Cityscape 2">
          <img src="https://picsum.photos/800/400?random=7" alt="Cityscape 3">
        </acsd-carousel>
      </acsd-card>
    </div>
  </div>
`
