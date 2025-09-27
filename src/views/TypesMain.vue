<template>
  <section class="box">
    <label class="title">
      <input
        type="checkbox"
        :checked="allChecked"
        :indeterminate.prop="isIndeterminate"
        @change="toggleAll($event.target.checked)"
      />
      <span>공모주 형태</span>
    </label>

    <div class="grid">
      <label class="item">
        <input type="checkbox" value="putback" v-model="selected" />
        <span>환매청구권 종목</span>
      </label>

      <label class="item">
        <input type="checkbox" value="konex" v-model="selected" />
        <span>코넥스 이전 상장</span>
      </label>

      <label class="item">
        <input type="checkbox" value="reit" v-model="selected" />
        <span>리츠</span>
      </label>

      <label class="item">
        <input type="checkbox" value="others" v-model="selected" />
        <span>나머지 종목</span>
      </label>
    </div>    
  </section>
</template>

<script setup>
import { ref, computed, watch } from 'vue'

// 옵션 키 정의
const OPTIONS = ['putback', 'konex', 'reit', 'others']

// 디폴트로 전체 선택
const selected = ref([...OPTIONS])

// 전체 체크/중간상태 계산
const allChecked = computed(() => selected.value.length === OPTIONS.length)
const isIndeterminate = computed(
  () => selected.value.length > 0 && !allChecked.value
)

// 상단 전체 토글
function toggleAll(checked) {
  selected.value = checked ? [...OPTIONS] : []
}

// 외부로 선택값을 알리고 싶다면 이벤트 emit (필요 없으면 지워도 됨)
watch(selected, () => {
  // 예: 부모에서 @change로 받을 때
  // emit('change', selected.value)
})
</script>

<style scoped>
.box {
  border: 1px solid #e5e7eb;
  border-radius: 10px;
  padding: 12px;
  background: #fff;
}
.title {
  display: flex;
  align-items: center;
  gap: 8px;
  font-weight: 600;
  margin-bottom: 8px;
}
.grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(160px, 1fr));
  gap: 6px 16px;
}
.item {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
}
.hint {
  margin-top: 10px;
  font-size: 12px;
  color: #6b7280;
}
</style>
