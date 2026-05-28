<script setup lang="ts">
import { nextTick, onMounted, ref, watch } from 'vue'

const props = defineProps<{
  code: string
}>()

const diagram = ref<HTMLElement | null>(null)
let renderIndex = 0

async function renderDiagram() {
  if (!diagram.value) return

  const { default: mermaid } = await import('mermaid')
  const source = decodeURIComponent(props.code)
  const id = `mermaid-diagram-${Date.now()}-${renderIndex++}`

  mermaid.initialize({
    startOnLoad: false,
    securityLevel: 'strict',
    theme: 'default'
  })

  try {
    const { svg } = await mermaid.render(id, source)
    diagram.value.innerHTML = svg
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error)
    diagram.value.innerHTML = `<pre class="mermaid-error">${escapeHtml(message)}</pre>`
  }
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;')
}

onMounted(renderDiagram)

watch(
  () => props.code,
  async () => {
    await nextTick()
    await renderDiagram()
  }
)
</script>

<template>
  <div class="mermaid-wrapper">
    <div ref="diagram" class="mermaid-diagram" />
  </div>
</template>
