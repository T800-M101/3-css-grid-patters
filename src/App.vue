<template>
  <div class="nav-container">
    <div class="nav-inner">
      <router-link to="/" class="nav-link">🏠 Home</router-link>
      <router-link to="/ram" class="nav-link">🌀 RAM Pattern</router-link>
      <router-link to="/holygrail" class="nav-link">👑 Holy Grail</router-link>
      <router-link to="/fullbleed" class="nav-link">🌊 Full Bleed</router-link>
    </div>
  </div>
  <div class="main-view">
    <router-view />
    <footer class="benchmark">
      ⚡ CSS Grid patterns: no Bootstrap rows, no media queries clutter — the modern way.
    </footer>
  </div>
</template>

<style scoped>
.nav-container {
  background: white;
  border-bottom: 1px solid rgba(0, 0, 0, 0.05);
  position: sticky;
  top: 0;
  z-index: 20;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.02);
}

.nav-inner {
  max-width: 1280px;
  margin: 0 auto;
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  padding: 1rem 2rem;
  justify-content: center;
}

.main-view {
  max-width: 1440px;
  margin: 2rem auto;
  padding: 0 1.5rem 3rem;
}

.benchmark {
  text-align: center;
  font-size: 0.8rem;
  color: #5a6e7c;
  margin-top: 3rem;
  border-top: 1px solid rgba(0, 0, 0, 0.05);
  padding-top: 2rem;
}

@media (max-width: 640px) {
  .nav-inner {
    gap: 0.4rem;
    padding: 0.8rem 1rem;
  }
  .main-view {
    padding: 0 1rem 2rem;
  }
}
</style>