<script setup lang="ts">
import { ref } from 'vue'
import PageHeader from '../../components/PageHeader.vue'
import type { LegalCase } from '../../types/knowledge'

const description = ref('我在公司工作半年，公司已经两个月没有支付工资，也没有签正式劳动合同。')
const results = ref<LegalCase[]>([])

function analyze() {
  results.value = Array.from({ length: 5 }).map((_, index) => ({
    id: index + 1,
    caseNo: `(2024)沪0101民初${100 + index}号`,
    court: '上海市黄浦区人民法院',
    judgeDate: '2024-04-20',
    summary: '劳动者请求支付拖欠工资及未签劳动合同二倍工资差额，法院结合考勤记录和工资流水进行认定。',
    result: index % 2 === 0 ? '支持主要诉求' : '支持部分诉求',
    similarity: 92 - index * 4,
    relatedLawIds: [1],
  }))
}
</script>

<template>
  <div class="page">
    <PageHeader title="案例相似度分析" description="输入案情描述，后续接口会使用大模型摘要和 Elasticsearch BM25 返回相似案例。" />
    <section class="page-panel">
      <el-input v-model="description" type="textarea" :rows="6" placeholder="请粘贴完整案情描述" />
      <el-button class="analyze" type="primary" @click="analyze">开始匹配</el-button>
    </section>
    <section v-if="results.length" class="page-panel">
      <h3>Top 相似案例</h3>
      <el-card v-for="item in results" :key="item.id" shadow="never" class="case-card">
        <div class="card-head">
          <strong>{{ item.caseNo }}</strong>
          <el-tag type="success">相似度 {{ item.similarity }}%</el-tag>
        </div>
        <p>{{ item.summary }}</p>
        <el-button text type="primary" @click="$router.push(`/knowledge/case/${item.id}`)">查看案例详情</el-button>
      </el-card>
    </section>
  </div>
</template>

<style scoped lang="scss">
.analyze {
  margin-top: 14px;
}

.case-card {
  margin-top: 12px;
}

.card-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

p {
  color: #6b7280;
  line-height: 1.7;
}
</style>
