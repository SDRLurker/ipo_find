<template>
  <section class="box">
    <label class="title">공모가 대비 등락율</label>

    <div class="range">
      <input
        type="number"
        v-model.number="min"
        @input="normalize"
      />
      <span>% ~</span>
      <input
        type="number"
        v-model.number="max"
        @input="normalize"
      />
      <span>%</span>
    </div>

    <div class="hint">
      선택 범위: {{ min }}% ~ {{ max }}%
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'

const min = ref(0)
const max = ref(10000)

const emit = defineEmits(['change'])

function normalize() {
  // 0~10000 범위 제한
  if (min.value < 0) min.value = 0
  if (min.value > 10000) min.value = 10000
  if (max.value < 0) max.value = 0
  if (max.value > 10000) max.value = 10000

  // min > max 방지
  if (max.value < min.value) max.value = min.value

  emit('change', { min: min.value, max: max.value })
}
</script>

<style scoped>
.box {
  border: 1px solid #e5e7eb;
  border-radius: 10px;
  padding: 12px;
  background: #fff;
}
.title {
  display: block;
  font-weight: 600;
  margin-bottom: 8px;
}
.range {
  display: flex;
  align-items: center;
  gap: 6px;
}
.range input {
  width: 70px;
  padding: 6px;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  text-align: right;
}
.hint {
  margin-top: 10px;
  font-size: 12px;
  color: #6b7280;
}
</style>
