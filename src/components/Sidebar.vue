<template>
  <aside class="side">
    <header class="hd">조건리스트</header>
    <nav class="tree">
      <details open>
        <summary>공모주분석</summary>
        <ul>
          <li><RouterLink to="/rules">공모주 제도</RouterLink></li>
          <li><RouterLink to="/types">공모주 형태</RouterLink></li>
          <li><RouterLink to="/lockup">의무보유 확약 비율</RouterLink></li>
          <li><RouterLink to="/free">상장일 유통가능물량 비율</RouterLink></li>
          <li><RouterLink to="/number">참여기관 개수</RouterLink></li>
          <li><RouterLink to="/rate">공모가 대비 등락율</RouterLink></li>
          <li><RouterLink to="/indiv">개인통합경쟁률</RouterLink></li>
          <li><RouterLink to="/inst">기관경쟁률</RouterLink></li>
        </ul>
      </details>
    </nav>
  </aside>
</template>

<script setup>
</script>

<style scoped>
.side{height:100vh;background:#f8fafc;border-right:1px solid #e5e7eb;overflow:auto}
.hd{position:sticky;top:0;background:#f8fafc;border-bottom:1px solid #e5e7eb;padding:10px 12px;font-weight:600}
.tree{padding:10px 12px}
summary{cursor:pointer;padding:6px 4px;border-radius:6px}
ul{list-style:none;margin:6px 0 12px 12px;padding:0;display:grid;gap:6px}
a{display:block;padding:6px 8px;border-radius:6px;text-decoration:none;color:inherit}
a.router-link-active{background:rgba(37,99,235,.12);color:#2563eb}
a:hover{background:#eef2f7}
</style>
