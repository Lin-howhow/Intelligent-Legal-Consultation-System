# 智能法律咨询系统前端原型

本仓库当前为智能法律咨询系统的一期前端原型工程，基于需求规格说明书完成了基础工程化、模块化和组件化框架搭建。当前重点是让前端页面结构、路由权限、业务模块入口和后端联调边界先跑通，后续可逐步替换 mock 数据并接入 Spring Boot 后端接口。

## 当前完成内容

### 1. 工程化基础

- 使用 `Vue 3 + TypeScript + Vite` 搭建前端工程。
- 引入 `Vue Router` 做页面路由管理。
- 引入 `Pinia` 做登录状态、用户信息和全局状态管理。
- 引入 `Axios` 并封装统一请求实例。
- 引入 `Element Plus` 作为后台和业务页面基础 UI 组件库。
- 引入 `SCSS`，拆分全局样式、重置样式和变量样式。
- 已完成生产构建验证：`pnpm build` 可正常通过。

### 2. 已完成目录结构

```text
src
├─ api              # 后端接口封装层
├─ assets           # 静态资源与全局样式
├─ components       # 通用组件
├─ layout           # 页面布局
├─ router           # 路由表与路由守卫
├─ stores           # Pinia 状态管理
├─ types            # TypeScript 类型定义
├─ utils            # 工具函数
└─ views            # 页面模块
```

### 3. 已完成通用能力

- 普通用户端布局：`BasicLayout.vue`
- 管理后台布局：`AdminLayout.vue`
- 登录注册布局：`AuthLayout.vue`
- 全站 Logo 组件：`AppLogo.vue`
- 页面标题组件：`PageHeader.vue`
- 搜索栏组件：`SearchBar.vue`
- 空状态组件：`EmptyState.vue`
- 免责声明组件：`DisclaimerBar.vue`
- Token 本地存储工具：`utils/auth.ts`
- 手机号和密码校验工具：`utils/validate.ts`
- 路由登录拦截和管理员权限拦截

### 4. 已完成页面原型

用户端：

- 首页：`/`
- 登录页：`/login`
- 注册页：`/register`
- 智能法律问答：`/qa`
- 法律知识库检索：`/knowledge`
- 法条详情：`/knowledge/law/:id`
- 案例详情：`/knowledge/case/:id`
- 案例相似度分析：`/cases/similarity`
- 法律文书生成：`/documents/create`
- 我的文书：`/documents/my`
- 咨询记录中心：`/records`
- 个人中心：`/profile`

管理端：

- 管理后台概览：`/admin/dashboard`
- 用户管理：`/admin/users`
- 法条管理：`/admin/laws`
- 案例管理：`/admin/cases`
- 文书模板管理：`/admin/templates`

### 5. 当前登录说明

目前后端接口尚未接入，前端使用本地 mock 登录方便页面演示。

- 普通用户登录：进入 `/login` 后点击“普通用户登录”
- 管理员登录：进入 `/login` 后点击“管理员演示登录”
- 管理员登录后可访问 `/admin/dashboard`

## 本地运行方式

建议使用 Node.js 20。当前本机 Node 24 也能构建通过，但团队协作和部署建议统一 Node 20。

```bash
pnpm install
pnpm dev
```

浏览器访问：

```text
http://localhost:5173
```

生产构建：

```bash
pnpm build
```

预览构建产物：

```bash
pnpm preview
```

## 前后端接口约定

前端已按需求文档预留统一响应格式：

```json
{
  "code": 200,
  "msg": "操作成功",
  "data": {}
}
```

状态码建议：

| code | 含义 |
|---|---|
| 200 | 成功 |
| 401 | 未登录或 token 失效 |
| 403 | 权限不足 |
| 404 | 资源不存在 |
| 500 | 服务异常 |

鉴权方式：

```text
Authorization: Bearer <JWT_TOKEN>
```

前端默认接口基础路径：

```text
/api
```

后续如需修改，可在环境变量中配置：

```text
VITE_API_BASE_URL=http://localhost:8080/api
```

## 后端需要优先提供的内容

### 1. 认证与用户接口

前端对应文件：`src/api/auth.ts`

需要提供：

| 方法 | 路径 | 说明 |
|---|---|---|
| POST | `/auth/login` | 手机号 + 密码或验证码登录 |
| POST | `/auth/register` | 用户注册 |
| GET | `/users/me` | 获取当前登录用户信息 |

登录成功返回建议：

```json
{
  "code": 200,
  "msg": "操作成功",
  "data": {
    "token": "jwt-token",
    "user": {
      "id": 1,
      "phone": "13900000000",
      "nickname": "普通用户",
      "avatar": "",
      "role": "USER",
      "status": "ENABLED"
    }
  }
}
```

用户角色建议：

```text
USER
ADMIN
```

用户状态建议：

```text
ENABLED
DISABLED
```

### 2. 法条与案例知识库接口

前端对应文件：`src/api/knowledge.ts`

需要提供：

| 方法 | 路径 | 说明 |
|---|---|---|
| GET | `/law-articles` | 分页检索法条 |
| GET | `/law-articles/{id}` | 法条详情 |
| GET | `/legal-cases` | 分页检索案例 |
| GET | `/legal-cases/{id}` | 案例详情 |

分页查询参数建议：

```text
keyword=劳动纠纷&page=1&pageSize=10
```

分页返回结构建议：

```json
{
  "records": [],
  "total": 100,
  "page": 1,
  "pageSize": 10
}
```

### 3. 智能法律问答接口

前端对应文件：`src/api/qa.ts`

需要提供：

| 方法 | 路径 | 说明 |
|---|---|---|
| POST | `/qa/ask` | 提交法律问题，返回结构化回答 |
| GET | `/qa/records` | 获取当前用户问答历史 |

问答返回结构建议：

```json
{
  "analysis": "问题解析文本",
  "lawReferences": [
    {
      "lawName": "中华人民共和国民法典",
      "articleNo": "第五百七十七条",
      "content": "法条正文"
    }
  ],
  "caseReferences": [
    {
      "caseNo": "(2024)沪0101民初100号",
      "summary": "案例摘要"
    }
  ],
  "suggestions": [
    "整理合同、聊天记录、转账流水等证据",
    "必要时准备仲裁或起诉材料"
  ]
}
```

### 4. 案例相似度接口

前端对应文件：`src/api/caseSearch.ts`

需要提供：

| 方法 | 路径 | 说明 |
|---|---|---|
| POST | `/cases/similarity` | 根据案情描述返回相似案例 |

请求体建议：

```json
{
  "description": "用户输入的完整案情描述"
}
```

返回每条案例建议包含：

```json
{
  "id": 1,
  "caseNo": "(2024)沪0101民初100号",
  "court": "上海市黄浦区人民法院",
  "judgeDate": "2024-04-20",
  "summary": "案情摘要",
  "result": "判决结果",
  "similarity": 92,
  "relatedLawIds": [1, 2]
}
```

### 5. 法律文书接口

前端对应文件：`src/api/document.ts`

需要提供：

| 方法 | 路径 | 说明 |
|---|---|---|
| GET | `/documents/templates` | 获取文书模板列表 |
| POST | `/documents/generate` | 根据模板和表单数据生成文书 |
| GET | `/documents/my` | 获取我的文书列表 |
| GET | `/documents/{id}/download` | 下载 PDF 或文件流 |
| DELETE | `/documents/{id}` | 删除文书 |

模板字段建议：

```json
{
  "id": 1,
  "templateName": "民事起诉状",
  "description": "适用于劳动、借贷、租赁等常见民事纠纷",
  "fields": [
    {
      "key": "plaintiff",
      "label": "原告姓名",
      "placeholder": "例如：张三"
    }
  ]
}
```

### 6. 管理后台接口

前端对应文件：`src/api/admin.ts`

需要提供：

| 方法 | 路径 | 说明 |
|---|---|---|
| GET | `/admin/users` | 管理员分页查询用户 |
| PATCH | `/admin/users/{id}/status` | 禁用或解封用户 |
| POST | `/admin/law-articles` | 新增法条 |
| PUT | `/admin/law-articles/{id}` | 编辑法条 |
| DELETE | `/admin/law-articles/{id}` | 删除法条 |
| POST | `/admin/legal-cases` | 新增案例 |
| PUT | `/admin/legal-cases/{id}` | 编辑案例 |
| DELETE | `/admin/legal-cases/{id}` | 删除案例 |
| POST | `/admin/document-templates` | 新增文书模板 |
| PUT | `/admin/document-templates/{id}` | 编辑文书模板 |
| DELETE | `/admin/document-templates/{id}` | 删除文书模板 |

后台删除、批量导入等高风险操作建议后端也做权限校验，不能只依赖前端按钮控制。

## 后端联调注意事项

1. 所有需要登录的接口都应校验 JWT。
2. 管理员接口必须校验 `role = ADMIN`。
3. 用户只能查看、删除、下载自己的问答记录和文书记录。
4. 登录失败、账号禁用、验证码过期等场景请返回明确 `msg`，前端会直接展示。
5. 大模型 API Key、短信 Key 等敏感配置必须只放后端环境变量，不能返回给前端。
6. 问答、案例匹配、文书生成这类耗时接口建议后端先返回统一 loading 友好的响应，超时时间建议控制在需求文档的 5 秒左右。
7. 文件下载接口建议明确响应头，例如 `Content-Type: application/pdf` 和 `Content-Disposition`。
8. 后端 Swagger / SpringDoc 文档建议开启，并提供给前端用于字段确认。

## 下一阶段前端计划

- 将当前页面中的 mock 数据逐步替换为真实接口调用。
- 为登录、注册、文书生成、后台维护表单补全更严格的表单校验。
- 增加列表分页、加载状态、错误状态和空状态。
- 根据后端 Swagger 对齐字段命名。
- 增加 `.env.development` 和 `.env.production` 环境配置。
- 联调 PDF 下载、Excel 导入、文书模板变量渲染等流程。

