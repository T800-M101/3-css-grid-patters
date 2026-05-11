<script setup>
import { ref } from 'vue'

const cards = ref([
  { id: 1, icon: "🪴", title: "Urban Plant", description: "Self-watering ceramic pot. Minimalist design." },
  { id: 2, icon: "📘", title: "Grid Mastery", description: "Learn modern CSS layout without frameworks." },
  { id: 3, icon: "☕", title: "Coffee Mug", description: "Heat-resistant, handcrafted clay." },
  { id: 4, icon: "⌚", title: "Smart Watch", description: "Track fitness & style." },
  { id: 5, icon: "🎧", title: "Noise Cancelling", description: "Immersive audio experience." },
  { id: 6, icon: "💡", title: "Smart Bulb", description: "Voice controlled RGB." }
])
</script>

/******************** TEMPLATE ****************************************/

<template>
  <div>
    <div class="pattern-header">
      <h1>🌀 RAM Pattern: Repeat, Auto, Minmax</h1>
      <p>Responsive card grid that adapts from 1 → 2 → 3+ columns without a single media query.</p>
    </div>
    <div class="code-snippet">
      <pre>.ram-grid {
  display: grid;
  gap: 1.5rem;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
}</pre>
    </div>
    <div class="ram-grid">
      <div v-for="item in cards" :key="item.id" class="demo-card">
        <div style="font-size: 2.5rem; margin-bottom: 0.5rem;">{{ item.icon }}</div>
        <h3 style="font-size: 1.4rem; font-weight: 600;">{{ item.title }}</h3>
        <p style="color: #2c4b6e; margin: 0.75rem 0;">{{ item.description }}</p>
      </div>
    </div>
    <div class="benchmark-note">
      <p><strong>📱 Benchmark vs Bootstrap:</strong></p>
      <p>❌ Bootstrap: requires container > row > col classes + media breakpoints<br>
        ✅ Modern grid: <strong>1 CSS property, zero breakpoints.</strong> Resize window to see magic.</p>
    </div>
  </div>
</template>

/******************** STYLES ****************************************/


<style scoped>
.ram-grid {
  display: grid;
  gap: 1.5rem;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  margin: 2rem 0;
}

.badge {
  display: inline-block;
  background: #eef2ff;
  padding: 0.2rem 0.8rem;
  border-radius: 30px;
  font-size: 0.75rem;
}

.benchmark-note {
  background: #e9f0f5;
  border-radius: 1.5rem;
  padding: 1.2rem;
  margin: 1rem 0;
}
</style>