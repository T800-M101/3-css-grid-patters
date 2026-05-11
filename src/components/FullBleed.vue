<script setup>
// Full Bleed demo - no logic needed
</script>

/******************** TEMPLATE ****************************************/
<template>
  <div>
    <div class="pattern-header">
      <h1>🌊 Full Bleed Layout</h1>
      <p>Readable centered text + full-bleed images / code blocks. No nested containers.</p>
    </div>

    <div class="code-snippet">
      <pre>
        .article {
          display: grid;
          grid-template-columns: 1fr min(65ch, 100%) 1fr;
        }
        .article > * { grid-column: 2; }
        .full-width { grid-column: 1 / -1; }</pre>
            </div>

            <div class="full-bleed-demo">
              <article class="article-grid">
                <h1 class="article-title">🏔️ The Art of CSS Grid</h1>

                <p class="article-meta"><strong>By Guillermo Morán</strong> · 5 min read</p>

                <p>CSS Grid allows us to break free from bloated frameworks. The Full Bleed pattern solves one of the hardest
                  editorial problems: keeping text readable while allowing images to break out.</p>

                <!-- Full width image bleeding to both gutters -->
                <img src="https://picsum.photos/id/104/1200/400" alt="landscape" class="full-width-image">

                <p>See the image above? It spans the entire viewport width while the text stays inside a comfortable
                  65-character measure. No extra divs, no negative margins.</p>

                <!-- Full width code block -->
                <div class="full-width-code">
                  <pre>.full-width {
          grid-column: 1 / -1;
        }
      </pre>
        </div>

        <p>Even code blocks can become full bleed with a single utility named <code>.full-width</code>. This technique
          keeps your HTML semantic and flatter.</p>

        <!-- Full width callout -->
        <div class="full-width-callout">
          🌟 <strong>Full bleed callout</strong> — this block stretches edge-to-edge, perfect for banners or galleries.
        </div>

        <p>Because the parent grid defines three columns (gutter, center, gutter), all children naturally sit in the
          center. Opt-in full-bleed items use <code>1 / -1</code>.</p>

        <div class="insight-box">
          💡 <strong>Impact:</strong> No more .container inside .wrapper inside .section — your DOM is lean, and
          reusability skyrockets.
        </div>

        <p>This pattern is perfect for blog posts, documentation, or marketing pages where you need dramatic imagery
          without losing readability.</p>
      </article>
    </div>

    <div class="architecture-box">
      <p><strong>📐 The Architecture:</strong> <code>1fr</code> | <code>min(65ch, 100%)</code> | <code>1fr</code></p>
      <p>All content auto-aligns to the center column. For full‑width images: just apply
        <code>grid-column: 1 / -1</code>. No media queries needed.
      </p>
    </div>
  </div>
</template>

/******************** STYLES ****************************************/

<style scoped>
.full-bleed-demo {
  margin: 2rem 0;
  border-radius: 1.5rem;
  background: white;
  box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.05);
  overflow: hidden;
}

.article-grid {
  display: grid;
  grid-template-columns: 1fr min(65ch, 100%) 1fr;
  gap: 1rem;
  background: white;
  padding: 2rem 0;
}

/* Default: everything goes to column 2 (center) */
.article-grid>* {
  grid-column: 2;
}

.article-title {
  font-size: 2rem;
  font-weight: 800;
  margin-bottom: 0.5rem;
  grid-column: 2;
}

.article-meta {
  color: #334e68;
  margin-bottom: 1rem;
  grid-column: 2;
}

/* Full width elements */
.full-width-image {
  grid-column: 1 / -1;
  width: 100%;
  display: block;
  max-height: 400px;
  object-fit: cover;
}

.full-width-code {
  grid-column: 1 / -1;
  background: #0f172a;
  padding: 1.5rem;
  margin: 1rem 0;
}

.full-width-code pre {
  color: #bbf0ff;
  font-family: monospace;
  margin: 0;
  text-align: center;
}

.full-width-callout {
  grid-column: 1 / -1;
  background: linear-gradient(90deg, #162b38, #2c6280);
  padding: 2rem;
  color: white;
  text-align: center;
  font-size: 1.2rem;
}

.insight-box {
  grid-column: 2;
  border-left: 4px solid #2b6a9f;
  padding-left: 1rem;
  margin: 1rem 0;
  background: #f8fafc;
  padding: 1rem;
  border-radius: 0.5rem;
}

.architecture-box {
  background: #eef3fc;
  border-radius: 1.2rem;
  padding: 1.2rem;
  margin-top: 1.5rem;
}

code {
  background: #e2e8f0;
  padding: 0.2rem 0.4rem;
  border-radius: 0.25rem;
  font-family: monospace;
  font-size: 0.85rem;
}
</style>