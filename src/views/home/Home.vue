<script setup lang="ts">
import PageHeader from '../../components/PageHeader.vue'

const features = [
  { title: '智能法律问答', desc: '输入欠薪、借贷、租赁等常见问题，返回问题解析、引用法条和行动建议。', path: '/qa' },
  { title: '法条案例检索', desc: '按关键词检索公开法条和裁判案例，支持查看完整详情。', path: '/knowledge' },
  { title: '案例相似度分析', desc: '粘贴案情描述，原型返回 Top10 相似案例卡片。', path: '/cases/similarity' },
  { title: '法律文书生成', desc: '选择起诉状、答辩状、劳动合同等模板，填写变量后生成预览。', path: '/documents/create' },
]
</script>

<template>
  <div class="page">
    <PageHeader
      title="普惠型智能法律咨询平台"
      description="面向普通用户的一期 MVP 原型，聚焦法律问答、知识库检索、案例匹配、文书生成和个人记录。"
    />

    <section class="hero page-panel">
      <div>
        <h2>先把核心流程跑起来，再逐步接入后端 RAG、ES 和文书服务。</h2>
        <p>
          当前前端原型包含模块化路由、权限守卫、API 分层和可替换 mock 数据，适合与 Spring Boot 后端并行联调。
        </p>
      </div>
      <el-button type="primary" size="large" @click="$router.push('/qa')">开始咨询</el-button>
    </section>

    <section class="page-grid">
      <article v-for="item in features" :key="item.title" class="feature page-panel">
        <h3>{{ item.title }}</h3>
        <p>{{ item.desc }}</p>
        <el-button text type="primary" @click="$router.push(item.path)">进入模块</el-button>
      </article>
    </section>
  </div>
</template>

<style scoped lang="scss">
.hero {
  display: flex;
  gap: 24px;
  align-items: center;
  justify-content: space-between;
  background: #f9fbff;
}

h2,
h3 {
  margin: 0;
}

h2 {
  max-width: 760px;
  font-size: 28px;
  line-height: 1.35;
}

p {
  color: #6b7280;
  line-height: 1.7;
}

.feature {
  min-height: 170px;
}
</style>
