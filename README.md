# 智能法律咨询系统

本仓库采用前后端共仓结构，当前已完成前端 Vue 原型工程搭建。后续后端 Spring Boot 工程建议放入 `backend/` 目录，部署与编排文件可放在仓库根目录。

## 目录结构

```text
Intelligent-Legal-Consultation-System
├─ frontend              # Vue 3 前端工程
├─ backend               # Spring Boot 后端工程，待创建
├─ pnpm-workspace.yaml   # 前端 pnpm 工作区配置
├─ pnpm-lock.yaml        # 前端依赖锁定文件
└─ README.md             # 仓库总说明
```

## 前端工程

前端说明、运行方式、已完成模块和后端接口需求见：

```text
frontend/README.md
```

常用命令：

```bash
cd frontend
pnpm install
pnpm dev
pnpm build
```

开发地址：

```text
http://localhost:5173
```

## 后端工程建议

后端同学后续可在根目录创建：

```text
backend
├─ src
├─ pom.xml
└─ README.md
```

建议后端优先提供认证、用户、法条、案例、问答、文书和管理后台接口。详细接口清单已写在 `frontend/README.md`。

