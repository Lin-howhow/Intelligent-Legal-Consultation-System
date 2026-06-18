<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import PageHeader from '../../components/PageHeader.vue'
import type { DocumentTemplate } from '../../types/document'

const templates: DocumentTemplate[] = [
  {
    id: 1,
    templateName: '民事起诉状',
    description: '适用于劳动、借贷、租赁等常见民事纠纷。',
    fields: [
      { key: 'plaintiff', label: '原告姓名', placeholder: '例如：张三' },
      { key: 'defendant', label: '被告姓名/单位', placeholder: '例如：某某公司' },
      { key: 'claim', label: '诉讼请求', placeholder: '例如：请求支付拖欠工资 12000 元' },
    ],
  },
  {
    id: 2,
    templateName: '个人借条',
    description: '适用于个人民间借贷凭证。',
    fields: [
      { key: 'borrower', label: '借款人', placeholder: '例如：李四' },
      { key: 'amount', label: '借款金额', placeholder: '例如：30000 元' },
      { key: 'dueDate', label: '还款日期', placeholder: '例如：2026 年 12 月 31 日' },
    ],
  },
]

const selectedId = ref(1)
const formData = reactive<Record<string, string>>({})
const selectedTemplate = computed(() => templates.find((item) => item.id === selectedId.value)!)
const preview = ref('')

function generate() {
  const fields = selectedTemplate.value.fields
    .map((field) => `${field.label}：${formData[field.key] || '未填写'}`)
    .join('\n')
  preview.value = `${selectedTemplate.value.templateName}\n\n${fields}\n\n本文件为前端原型生成结果，正式版本由后端模板与大模型服务生成。`
}
</script>

<template>
  <div class="page">
    <PageHeader title="法律文书生成" description="选择模板并填写变量，后续接入后端文书生成和 PDF 导出接口。" />
    <section class="doc-grid">
      <div class="page-panel">
        <h3>选择模板</h3>
        <el-radio-group v-model="selectedId">
          <el-radio-button v-for="item in templates" :key="item.id" :label="item.id">
            {{ item.templateName }}
          </el-radio-button>
        </el-radio-group>
        <p class="muted">{{ selectedTemplate.description }}</p>
        <el-form label-position="top">
          <el-form-item v-for="field in selectedTemplate.fields" :key="field.key" :label="field.label">
            <el-input v-model="formData[field.key]" :placeholder="field.placeholder" />
          </el-form-item>
        </el-form>
        <el-button type="primary" @click="generate">生成预览</el-button>
      </div>
      <div class="page-panel preview">
        <h3>文书预览</h3>
        <pre v-if="preview">{{ preview }}</pre>
        <el-empty v-else description="填写信息后生成文书预览" />
        <el-button :disabled="!preview">导出 PDF</el-button>
      </div>
    </section>
  </div>
</template>

<style scoped lang="scss">
.doc-grid {
  display: grid;
  grid-template-columns: 420px 1fr;
  gap: 16px;
}

h3 {
  margin-top: 0;
}

pre {
  min-height: 360px;
  padding: 16px;
  overflow: auto;
  line-height: 1.8;
  white-space: pre-wrap;
  background: #f7fafc;
  border: 1px solid #d8dee9;
  border-radius: 8px;
}
</style>
