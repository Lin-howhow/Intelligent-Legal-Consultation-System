<script setup lang="ts">
import { ref } from 'vue'
import PageHeader from '../../components/PageHeader.vue'
import type { QaAnswer } from '../../types/qa'

interface Message {
  role: 'user' | 'assistant'
  content: string
  answer?: QaAnswer
}

const question = ref('')
const messages = ref<Message[]>([
  {
    role: 'assistant',
    content: '请描述你的法律问题，例如：公司拖欠工资两个月，我应该怎么维权？',
  },
])

function send() {
  const value = question.value.trim()
  if (!value) return
  messages.value.push({ role: 'user', content: value })
  messages.value.push({
    role: 'assistant',
    content: '以下为基于公开法条和案例检索的原型回答。',
    answer: {
      analysis: '该问题通常涉及民事合同或劳动争议，需要先确认双方关系、证据材料和争议金额。',
      lawReferences: [
        { lawName: '中华人民共和国民法典', articleNo: '第五百七十七条', content: '当事人一方不履行合同义务或者履行合同义务不符合约定的，应当承担违约责任。' },
      ],
      caseReferences: [{ caseNo: '(2024)沪0101民初100号', summary: '劳动报酬争议中，法院重点审查劳动关系、工资记录和催告证据。' }],
      suggestions: ['整理合同、聊天记录、转账流水等证据。', '优先尝试协商或向相关部门投诉。', '必要时准备起诉状或仲裁申请材料。'],
    },
  })
  question.value = ''
}
</script>

<template>
  <div class="page">
    <PageHeader title="智能法律问答" description="原型阶段使用本地模拟回答，后续接入后端 RAG 问答接口。" />
    <section class="chat page-panel">
      <div class="messages">
        <article v-for="(item, index) in messages" :key="index" :class="['message', item.role]">
          <p>{{ item.content }}</p>
          <template v-if="item.answer">
            <el-divider />
            <h4>问题解析</h4>
            <p>{{ item.answer.analysis }}</p>
            <h4>引用法条</h4>
            <el-tag v-for="law in item.answer.lawReferences" :key="law.articleNo" class="tag">
              {{ law.lawName }} {{ law.articleNo }}
            </el-tag>
            <h4>行动建议</h4>
            <ul>
              <li v-for="suggestion in item.answer.suggestions" :key="suggestion">{{ suggestion }}</li>
            </ul>
          </template>
        </article>
      </div>
      <div class="input-row">
        <el-input
          v-model="question"
          type="textarea"
          :rows="3"
          placeholder="请输入法律问题，按 Ctrl + Enter 发送"
          @keydown.ctrl.enter="send"
        />
        <el-button type="primary" @click="send">发送</el-button>
      </div>
    </section>
  </div>
</template>

<style scoped lang="scss">
.chat {
  display: flex;
  min-height: 620px;
  flex-direction: column;
  gap: 16px;
}

.messages {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 12px;
}

.message {
  max-width: 78%;
  padding: 14px 16px;
  border-radius: 8px;
}

.assistant {
  align-self: flex-start;
  background: #f4f7fb;
}

.user {
  align-self: flex-end;
  color: #fff;
  background: #1f6feb;
}

.input-row {
  display: grid;
  grid-template-columns: 1fr 96px;
  gap: 12px;
}

.tag {
  margin: 0 8px 8px 0;
}
</style>
