<template>
  <section>
    <h2 style="margin:0 0 12px 0;">공모주 제도 선택</h2>

    <label for="rule" style="display:block; font-size:14px; margin-bottom:6px;">항목</label>
    <select id="rule" v-model="selected" @change="onChange" style="padding:8px; min-width:260px; border:1px solid #e5e7eb; border-radius:8px;">
      <option value="0">2020/1~ 전체 공모주</option>
      <option value="1">100% 비례배정 (2020/1~약 2021/1)</option>
      <option value="2">균등배정 시작 (약 2021/1~)</option>
      <option value="3">중복청약 불가 (약 2021/8~)</option>
      <option value="4">상장일 공모가 대비 60%~400% 주가 범위 가능(2023/6/26~)</option>
      <option value="5">기관 수요예측 허수청약 방지(약 2023/8~)</option>
      <option value="6">기관 의무보유 확약 30% 선배정(2025/9/19~2025/12/31)</option>
      <option value="7">기관 의무보유 확약 40% 선배정(약 2026/1~)</option>
    </select>
    <p>
    <div class="desc" v-if="desc[selected]">
      {{ desc[selected] }}
    </div>
    </p>
  </section>
</template>

<script setup>
import { ref } from 'vue'
const selected = ref('0')
const desc = {
  "0": "2020년 이후 모든 공모주를 포함한 기본 설정입니다. (상장기준 2020년 1월~)",
  "1": "개인투자자에게 모두 100% 비례 배정되었습니다. (상장기준 2020년 1월~약 2021년 1월)",
  "2": "개인투자 청약자에게 동일하게 배정하는 균등배정 방식이 도입되었습니다. (상장기준 약 2021년 1월~)",
  "3": "개인투자자는 여러 증권사에 중복 청약이 금지되고, 1인 1계좌만 청약할 수 있게된 제도입니다. (상장기준 약 2021년 8월~)",
  "4": "상장일 주가 변동 범위가 공모가의 60%~400%로 확대되었습니다. (상장기준 2023년 6월 26일~)",
  "5": "기관투자자가 실제 소화 가능한 수량 이상을 청약하지 못하도록 제한하여, 수요예측 결과의 신뢰성을 높인 제도입니다. (상장기준 약 2023년 8월~)",
  "6": "기관투자자가 일정 비율(30%) 의무보유 확약을 제출해야 우선 배정을 받을 수 있도록 한 제도입니다. (상장기준 2025년 9월 19일~2025년 12월 31일)",
  "7": "기관투자자가 일정 비율(40%) 이상으로 강화되어 의무보유 확약을 제출해야 우선 배정을 받을 수 있도록 한 제도입니다. (상장기준 약 2026년 1월~)",
}
</script>
