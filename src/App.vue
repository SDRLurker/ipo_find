<template>
  <div class="app" :style="{ gridTemplateColumns: `${sidebar}px 6px 1fr` }">
    <Sidebar />
    <div class="drag" @mousedown="start"></div>
    <main class="content">
      <RouterView />
    </main>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import Sidebar from './components/Sidebar.vue'

const sidebar = ref(240)
let dragging = false
const start = () => { dragging = true; document.body.style.cursor = 'col-resize' }
const move = e => { if (dragging) sidebar.value = Math.min(Math.max(e.clientX, 180), 420) }
const stop = () => { dragging = false; document.body.style.cursor = '' }

onMounted(() => { window.addEventListener('mousemove', move); window.addEventListener('mouseup', stop) })
onBeforeUnmount(() => { window.removeEventListener('mousemove', move); window.removeEventListener('mouseup', stop) })
</script>

<style scoped>
.app{display:grid;height:100vh}
.drag{background:#e5e7eb;cursor:col-resize}
.content{padding:20px;overflow:auto}
</style>
