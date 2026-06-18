<script setup lang="ts">
import { ref } from 'vue'
import PageHeader from '../../components/PageHeader.vue'
import SearchBar from '../../components/SearchBar.vue'
import type { LawArticle, LegalCase } from '../../types/knowledge'

const keyword = ref('劳动纠纷')
const laws = ref<LawArticle[]>([])
const cases = ref<LegalCase[]>([])

function search() {
  laws.value = [
    {
      id: 1,
      lawName: '中华人民共和国劳动合同法',
      articleNo: '第三十条',
      chapter: '劳动报酬',
      content: '用人单位应当按照劳动合同约定和国家规定，向劳动者及时足额支付劳动报酬。',
      effectDate: '2013-07-01',
      publishDepartment: '全国人大常委会',
    },
  ]
  cases.value = [
    {
      id: 1,
      caseNo: '(2024)京0105民初200号',
      court: '北京市朝阳区人民法院',
      judgeDate: '2024-05-16',
      summary: '员工主张拖欠工资，法院结合考勤、聊天记录、银行流水认定工资支付事实。',
      result: '支持部分工资请求',
      relatedLawIds: [1],
    },
  ]
}

search()
</script>

<template>
  <div class="page">
    <PageHeader title="法律知识库" description="检索法条与公开案例，后续由 Elasticsearch 接口提供分页结果。" />
    <section class="page-panel">
      <SearchBar v-model="keyword" placeholder="输入法条、案由、关键词" @search="search" />
    </section>
    <section class="page-grid">
      <div class="page-panel">
        <h3>法条结果</h3>
        <el-card v-for="law in laws" :key="law.id" shadow="never" class="result-card">
          <strong>{{ law.lawName }} {{ law.articleNo }}</strong>
          <p>{{ law.content }}</p>
          <el-button text type="primary" @click="$router.push(`/knowledge/law/${law.id}`)">查看详情</el-button>
        </el-card>
      </div>
      <div class="page-panel">
        <h3>案例结果</h3>
        <el-card v-for="item in cases" :key="item.id" shadow="never" class="result-card">
          <strong>{{ item.caseNo }}</strong>
          <p>{{ item.summary }}</p>
          <el-button text type="primary" @click="$router.push(`/knowledge/case/${item.id}`)">查看详情</el-button>
        </el-card>
      </div>
    </section>
  </div>
</template>

<style scoped lang="scss">
h3 {
  margin-top: 0;
}

.result-card {
  margin-top: 12px;
}

p {
  color: #6b7280;
  line-height: 1.7;
}
</style>
