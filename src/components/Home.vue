<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

const patterns = [
  {
    id: 1,
    icon: "🌀",
    title: "RAM Pattern",
    description: "Repeat, Auto, Minmax — responsive grid cards, no media queries.",
    code: "grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));",
    badge: "Responsive without @media",
    route: "/ram"
  },
  {
    id: 2,
    icon: "👑",
    title: "Holy Grail",
    description: "Header, Sidebar, Main, Footer. Never fight with floats again.",
    code: "grid-template-areas: 'header header' 'sidebar main' 'footer footer';",
    badge: "ASCII layout without touching HTML",
    route: "/holygrail"
  },
  {
    id: 3,
    icon: "🌊",
    title: "Full Bleed",
    description: "Centered readable text, full-width images & code blocks.",
    code: "grid-template-columns: 1fr min(65ch, 100%) 1fr;",
    badge: "Clean HTML with edge-to-edge images",
    route: "/fullbleed"
  }
]

const navigateTo = (route) => {
  router.push(route)
}
</script>

/******************** TEMPLATE ****************************************/

<template>
  <div>
    <div class="pattern-header">
      <h1>🎨 Uninstall Your Layout Library</h1>
      <p>Three powerful CSS Grid patterns that replace bulky frameworks. Pure, semantic, resilient.</p>
    </div>

    <div class="overview-grid">
      <div v-for="pattern in patterns" :key="pattern.id" class="demo-card" @click="navigateTo(pattern.route)"
        @keydown.enter="navigateTo(pattern.route)" tabindex="0" role="button"
        :aria-label="`View ${pattern.title} pattern example`">
        <div class="card-icon">{{ pattern.icon }}</div>
        <h2 class="card-title">{{ pattern.title }}</h2>
        <p class="card-description">{{ pattern.description }}</p>
        <div class="code-wrapper">
          <pre class="inline-code"><code>{{ pattern.code }}</code></pre>
        </div>
        <div class="card-footer">
          <span class="card-badge">✅ {{ pattern.badge }}</span>
          <span class="card-arrow">→</span>
        </div>
      </div>
    </div>

    <div class="code-snippet">
      💡 The browser evolved. Your CSS habits should too. Click any card above to see live demos.
    </div>
  </div>
</template>


/******************** STYLES ****************************************/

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
  margin-bottom: 0.5rem;
}

.pattern-header p {
  color: #3a5a78;
  max-width: 700px;
  margin: 0 auto;
  font-size: clamp(0.9rem, 3vw, 1rem);
  padding: 0 1rem;
}

.overview-grid {
  display: grid;
  gap: 1.5rem;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  margin: 2rem 0;
  align-items: stretch;
}

/* Card Styles with equal height */
.demo-card {
  background: white;
  border-radius: 1.25rem;
  padding: 1.5rem;
  box-shadow: 0 12px 24px -12px rgba(0, 0, 0, 0.1);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  cursor: pointer;
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  border: 1px solid rgba(0, 0, 0, 0.05);
  height: 100%;
  min-height: 420px;
}

/* Hover effect */
.demo-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 24px 36px -12px rgba(0, 0, 0, 0.2);
  border-color: rgba(43, 95, 138, 0.2);
}

/* Glow effect on hover */
.demo-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: linear-gradient(90deg, #2b5f8a, #4a9bd9);
  transform: scaleX(0);
  transition: transform 0.3s ease;
}

.demo-card:hover::before {
  transform: scaleX(1);
}

/* Focus state for accessibility */
.demo-card:focus {
  outline: none;
  box-shadow: 0 0 0 3px rgba(43, 95, 138, 0.3);
  transform: translateY(-4px);
}

.card-icon {
  font-size: 3rem;
  transition: transform 0.3s ease;
  margin-bottom: 0.5rem;
}

.demo-card:hover .card-icon {
  transform: scale(1.1);
}

.card-title {
  font-size: 1.5rem;
  font-weight: 700;
  color: #1e2a3e;
  margin: 0 0 0.5rem 0;
}

.card-description {
  color: #4a627a;
  line-height: 1.5;
  margin: 0 0 1rem 0;
  font-size: 0.95rem;
  flex-shrink: 0;
}

/* Code wrapper - fixed height for consistency */
.code-wrapper {
  background: #f8fafc;
  border-radius: 0.75rem;
  padding: 0.875rem;
  margin: 0.5rem 0;
  overflow-x: auto;
  border: 1px solid #e2e8f0;
  flex-shrink: 0;
  min-height: 80px;
  display: flex;
  align-items: center;
}

.inline-code {
  background: transparent;
  padding: 0;
  border-radius: 0;
  font-size: 0.75rem;
  font-family: 'SF Mono', 'Fira Code', 'Courier New', monospace;
  margin: 0;
  white-space: pre-wrap;
  word-break: break-word;
  color: #1e4663;
  font-weight: 500;
  line-height: 1.4;
  width: 100%;
}

.inline-code code {
  font-family: inherit;
  display: block;
}

.card-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: auto;
  padding-top: 1rem;
  border-top: 1px solid #eef2f5;
  flex-shrink: 0;
}

.card-badge {
  display: inline-block;
  background: #eef2ff;
  padding: 0.3rem 0.8rem;
  border-radius: 30px;
  font-size: 0.7rem;
  font-weight: 500;
  color: #1e4663;
  line-height: 1.3;
  text-align: left;
  flex: 1;
  margin-right: 0.5rem;
}

.card-arrow {
  font-size: 1.2rem;
  color: #2b5f8a;
  transition: transform 0.3s ease;
  opacity: 0.7;
  flex-shrink: 0;
}

.demo-card:hover .card-arrow {
  transform: translateX(4px);
  opacity: 1;
}

.code-snippet {
  background: #0f172a;
  color: #e2e8f0;
  padding: 1rem 1.5rem;
  border-radius: 1.25rem;
  font-family: monospace;
  font-size: 0.9rem;
  overflow-x: auto;
  margin: 1.5rem 0;
  border-left: 4px solid #3b82f6;
}

/* Responsive Design */
@media (max-width: 1024px) {
  .overview-grid {
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  }

  .demo-card {
    min-height: 400px;
  }
}

@media (max-width: 768px) {
  .overview-grid {
    gap: 1rem;
    grid-template-columns: 1fr;
  }

  .demo-card {
    padding: 1.25rem;
    min-height: auto;
  }

  .card-title {
    font-size: 1.3rem;
  }

  .card-icon {
    font-size: 2.5rem;
  }

  .code-wrapper {
    padding: 0.75rem;
    min-height: 70px;
  }

  .inline-code {
    font-size: 0.7rem;
  }
}

@media (max-width: 480px) {
  .pattern-header h1 {
    font-size: 1.5rem;
  }

  .demo-card {
    padding: 1rem;
  }

  .card-badge {
    font-size: 0.65rem;
    padding: 0.2rem 0.6rem;
  }

  .code-wrapper {
    padding: 0.6rem;
    min-height: 65px;
  }

  .inline-code {
    font-size: 0.65rem;
  }
}

/* Dark mode support */
@media (prefers-color-scheme: dark) {
  .demo-card {
    background: #1e2937;
    border-color: #334155;
  }

  .card-title {
    color: #f1f5f9;
  }

  .card-description {
    color: #94a3b8;
  }

  .code-wrapper {
    background: #0f172a;
    border-color: #334155;
  }

  .inline-code {
    color: #cbd5e1;
  }

  .card-badge {
    background: #334155;
    color: #e2e8f0;
  }

  .pattern-header p {
    color: #94a3b8;
  }
}
</style>