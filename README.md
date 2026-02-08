# API Key Manager

API密钥管理系统 - FastAPI + React + SQLite

## 功能特性

- 🔐 JWT 认证登录
- 📝 API 密钥 CRUD 管理
- ⏰ 密钥过期自动标记
- 📊 密钥状态管理
- 💾 SQLite 本地存储

## 技术栈

- **后端**: FastAPI + SQLAlchemy + SQLite
- **前端**: React + Vite
- **认证**: JWT + OAuth2
- **密码加密**: bcrypt

## 快速开始

### 1. 安装依赖

```bash
cd backend
pip install -r requirements.txt
```

### 2. 初始化数据库

```bash
cd backend
python init_db.py
```

### 3. 运行后端

```bash
cd backend
uvicorn main:app --host 0.0.0.0 --port 5005
```

### 4. 构建前端（可选）

```bash
cd frontend
npm install
npm run build
```

## 默认账号

- **用户名**: admin
- **密码**: admin@123

⚠️ 生产环境请修改默认密码！

## API 端点

- `POST /api/login` - 用户登录
- `GET /api/keys` - 获取所有密钥
- `POST /api/keys` - 创建密钥
- `PUT /api/keys/{id}` - 更新密钥
- `DELETE /api/keys/{id}` - 删除密钥
- `GET /api/health` - 健康检查

## 数据库结构

查看 `backend/schema.sql` 了解数据库结构。

## 部署

默认端口：5005

访问：http://localhost:5005

## 安全建议

1. 修改 `main.py` 中的 `SECRET_KEY`
2. 限制 CORS 允许的来源
3. 使用环境变量存储敏感配置
4. 修改默认管理员密码

## License

MIT
