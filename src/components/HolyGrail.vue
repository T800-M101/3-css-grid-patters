<script setup>
import { ref } from 'vue'

const sidebarRight = ref(false)

const toggleSidebarPosition = () => {
  sidebarRight.value = !sidebarRight.value
}
</script>

<template>
  <div>
    <div class="pattern-header">
      <h1>👑 Holy Grail Dashboard</h1>
      <p>Classic application shell: Header + Sidebar + Main Content + Footer. Perfectly stable, dynamic heights.</p>
    </div>

    <!-- Toggle Control for Sidebar Position -->
    <div class="control-panel">
      <button @click="toggleSidebarPosition" class="toggle-button" :class="{ active: sidebarRight }">
        🔄 Toggle Sidebar: {{ sidebarRight ? 'Right Side' : 'Left Side' }}
      </button>
      <p class="control-hint">💡 Click to change grid-template-areas without touching HTML!</p>
    </div>

    <div class="code-snippet">
      <pre>current grid-template-areas:
  "{{ sidebarRight ? 'header header' : 'header header' }}"
  "{{ sidebarRight ? 'main sidebar' : 'sidebar main' }}"
  "footer footer"</pre>
    </div>

    <!-- Live Dashboard Demo -->
    <div class="demo-container">
      <div class="live-dashboard" :class="{ 'sidebar-right': sidebarRight }">
        <header class="dashboard-header">
          <div class="header-content">
            <span class="logo">📊 Dashboard</span>
            <span class="badge-demo">grid-template-areas</span>
          </div>
        </header>

        <aside class="dashboard-sidebar">
          <nav>
            <a href="#" class="nav-item" @click.prevent>📈 Analytics</a>
            <a href="#" class="nav-item" @click.prevent>👥 Users</a>
            <a href="#" class="nav-item" @click.prevent>⚙️ Settings</a>
            <a href="#" class="nav-item" @click.prevent>📁 Projects</a>
            <a href="#" class="nav-item" @click.prevent>🎨 Design System</a>
            <a href="#" class="nav-item" @click.prevent>📧 Messages</a>
          </nav>
          <div class="sidebar-note">
            💡 Sidebar is {{ sidebarRight ? 'on the RIGHT' : 'on the LEFT' }}<br>
            <small>Click the button above to move me!</small>
          </div>
        </aside>

        <main class="dashboard-main">
          <h2>Main Content Area</h2>
          <p>This layout uses CSS Grid <strong>grid-template-areas</strong>. The sidebar can be moved to either side by
            changing just the grid-template-areas string - no HTML changes needed!</p>

          <div class="info-card">
            ✅ <strong>Pure grid architecture</strong> — Header auto, main fills remaining space, footer auto.
          </div>

          <div class="feature-showcase">
            <h3>✨ CSS Grid Benefits:</h3>
            <ul>
              <li>📱 Fully responsive by default</li>
              <li>🔄 Sidebar can be left OR right (try the toggle button!)</li>
              <li>📐 No flexbox hacks or float clears</li>
              <li>🎯 Semantic HTML structure</li>
            </ul>
          </div>

          <!-- Responsive sample content -->
          <div class="sample-content">
            <h3>Recent Activity</h3>
            <div class="activity-item">✨ User joined the platform</div>
            <div class="activity-item">📄 New document uploaded</div>
            <div class="activity-item">💬 Comment on project</div>
            <div class="activity-item">⭐ Project starred</div>
            <div class="activity-item">🔧 System updated</div>
          </div>
        </main>

        <footer class="dashboard-footer">
          🧩 Footer — always at bottom regardless of content height
        </footer>
      </div>
    </div>

    <div class="info-box">
      <h3>🎯 Where the magic happens?</h3>
      <pre class="demo-code">
        /* Base Dashboard Grid - Responsive */
          .live-dashboard {
            display: grid;
            grid-template-rows: auto 1fr auto;
            background: #f8fafc;
            min-height: 550px;
            transition: all 0.3s ease;
          }

        /* Default: Sidebar on LEFT */
          .live-dashboard {
            grid-template-areas:
              "header header"
              "sidebar main"
              "footer footer";
            grid-template-columns: 280px 1fr;
          }

        /* Sidebar on RIGHT - toggled class */
          .live-dashboard.sidebar-right {
            grid-template-areas:
              "header header"
              "main sidebar"
              "footer footer";
            grid-template-columns: 1fr 280px;
          }
      </pre>
      <p><strong>✨ No HTML changes needed!</strong> Just update the CSS grid-template-areas property.</p>
    </div>
  </div>
</template>



<style scoped>
.pattern-header {
  margin-bottom: 2rem;
  text-align: center;
}

.pattern-header h1 {
  font-size: clamp(1.5rem, 5vw, 2.2rem);
  font-weight: 700;
  background: linear-gradient(135deg, #1f3b4c, #2b5f8a);
  background-clip: text;
  -webkit-background-clip: text;
  color: transparent;
}

/* Control Panel */
.control-panel {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 1rem;
  padding: 1rem 1.5rem;
  margin: 1rem 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 1rem;
}

.toggle-button {
  background: white;
  color: #764ba2;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 2rem;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.3s ease;
  font-size: 0.9rem;
}

.toggle-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.toggle-button.active {
  background: #4c51bf;
  color: white;
}

.control-hint {
  color: white;
  margin: 0;
  font-size: 0.85rem;
}

/* Demo Container */
.demo-container {
  margin: 1.5rem 0;
  border-radius: 1.5rem;
  box-shadow: 0 20px 35px -15px rgba(0, 0, 0, 0.15);
  overflow: hidden;
  border: 1px solid rgba(0, 0, 0, 0.08);
}

/* Base Dashboard Grid - Responsive */
.live-dashboard {
  display: grid;
  grid-template-rows: auto 1fr auto;
  background: #f8fafc;
  min-height: 550px;
  transition: all 0.3s ease;
}

/* Default: Sidebar on LEFT */
.live-dashboard {
  grid-template-areas:
    "header header"
    "sidebar main"
    "footer footer";
  grid-template-columns: 280px 1fr;
}

/* Sidebar on RIGHT - toggled class */
.live-dashboard.sidebar-right {
  grid-template-areas:
    "header header"
    "main sidebar"
    "footer footer";
  grid-template-columns: 1fr 280px;
}

/* Responsive: Mobile layout */
@media (max-width: 768px) {

  .live-dashboard,
  .live-dashboard.sidebar-right {
    grid-template-areas:
      "header"
      "main"
      "sidebar"
      "footer";
    grid-template-columns: 1fr;
  }

  .live-dashboard {
    min-height: auto;
  }
}

/* Grid Area Assignments */
.dashboard-header {
  grid-area: header;
  background: linear-gradient(90deg, #1f3b4c, #2c5f7a);
  color: white;
  padding: 1rem 2rem;
}

.header-content {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 1rem;
}

.logo {
  font-weight: bold;
  font-size: 1.3rem;
}

.badge-demo {
  background: rgba(255, 255, 255, 0.2);
  padding: 0.3rem 0.8rem;
  border-radius: 2rem;
  font-size: 0.8rem;
  font-family: monospace;
}

.dashboard-sidebar {
  grid-area: sidebar;
  background: #ffffff;
  border-right: 1px solid #e2edf2;
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  transition: all 0.3s ease;
}

.live-dashboard.sidebar-right .dashboard-sidebar {
  border-right: none;
  border-left: 1px solid #e2edf2;
}

/* Mobile: remove borders */
@media (max-width: 768px) {

  .dashboard-sidebar,
  .live-dashboard.sidebar-right .dashboard-sidebar {
    border: none;
    border-top: 1px solid #e2edf2;
  }
}

.nav-item {
  display: block;
  text-decoration: none;
  padding: 0.75rem;
  margin: 0.25rem 0;
  color: #3f6b8c;
  border-radius: 0.5rem;
  transition: all 0.2s;
}

.nav-item:hover {
  background: #eef2f5;
  color: #1e4663;
  transform: translateX(5px);
}

.sidebar-note {
  margin-top: 2rem;
  padding-top: 1rem;
  border-top: 1px dashed #cbdde9;
  font-size: 0.8rem;
  color: #4a6d8c;
  text-align: center;
}

.dashboard-main {
  grid-area: main;
  background: #fefefe;
  padding: 1.5rem;
  overflow-y: auto;
}

.dashboard-main h2 {
  font-size: clamp(1.3rem, 4vw, 1.6rem);
  margin-bottom: 0.75rem;
}

.info-card {
  background: #eef3fa;
  border-radius: 1rem;
  padding: 1rem;
  margin: 1rem 0;
}

.feature-showcase {
  background: #f0f9ff;
  border-radius: 1rem;
  padding: 1rem;
  margin: 1rem 0;
}

.feature-showcase ul {
  margin-left: 1.5rem;
  margin-top: 0.5rem;
}

.feature-showcase li {
  margin: 0.5rem 0;
  color: #2c5a77;
}

.sample-content {
  margin-top: 1.5rem;
  padding-top: 1rem;
  border-top: 1px solid #e2edf2;
}

.sample-content h3 {
  margin-bottom: 0.75rem;
}

.activity-item {
  padding: 0.5rem;
  border-bottom: 1px solid #f0f4f8;
  color: #2c5a77;
  transition: all 0.2s;
}

.activity-item:hover {
  background: #f8fafc;
  padding-left: 1rem;
}

.dashboard-footer {
  grid-area: footer;
  background: #e2edf2;
  padding: 0.9rem;
  text-align: center;
  font-size: 0.8rem;
  color: #2c5a77;
}

/* Info Box */
.info-box {
  background: #eef3fc;
  border-radius: 1.2rem;
  padding: 1.2rem;
  margin-top: 1.5rem;
}

.info-box h3 {
  margin-bottom: 0.75rem;
  color: #1e4663;
}

.demo-code {
  background: #0f172a;
  color: #e2e8f0;
  padding: 1rem;
  border-radius: 0.75rem;
  font-family: monospace;
  font-size: 0.8rem;
  margin: 0.75rem 0;
  overflow-x: auto;
}

code {
  background: #e2e8f0;
  padding: 0.2rem 0.4rem;
  border-radius: 0.25rem;
  font-family: monospace;
  font-size: 0.85rem;
}

/* Code snippet styling */
.code-snippet {
  background: #0f172a;
  color: #e2e8f0;
  padding: 1rem 1.5rem;
  border-radius: 1.25rem;
  font-family: monospace;
  font-size: 0.85rem;
  overflow-x: auto;
  margin: 1.5rem 0;
  border-left: 4px solid #3b82f6;
}

.code-snippet pre {
  margin: 0;
  font-family: monospace;
}

/* Responsive adjustments */
@media (max-width: 480px) {
  .control-panel {
    flex-direction: column;
    text-align: center;
  }

  .dashboard-header {
    padding: 0.75rem 1rem;
  }

  .dashboard-sidebar,
  .dashboard-main {
    padding: 1rem;
  }

  .nav-item {
    padding: 0.5rem;
  }

  .toggle-button {
    width: 100%;
  }
}
</style>