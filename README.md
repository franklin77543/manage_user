# 使用者管理系統 (User Management Fullstack Practice)

一個使用 **FastAPI + SQLAlchemy + SQLite** 與 **React + Vite + TailwindCSS** 的全端練習專案，提供使用者註冊、登入、角色權限 (Admin/User) 以及基本的使用者 CRUD。目標：乾淨分層、易於擴充、可加入進階功能 (Audit Log / 更多角色 / Dark Mode / 測試)。

---
## 📦 技術棧
**Backend**: FastAPI, SQLAlchemy 2, Pydantic, JWT (python-jose), Passlib(bcrypt), pydantic-settings
**Frontend**: React 18, Vite, Axios, TailwindCSS
**DB**: SQLite (檔案形式)

---
## 🗂 專案結構 (節選)
```
backend/
  main.py
  .env
  requirements.txt
  app/
    core/config.py
    db/database.py
    models/user.py
    schemas/user.py
    repositories/user_repository.py
    services/auth_service.py
    services/user_service.py
    api/endpoints/user.py
frontend/
  .env
  index.html
  package.json
  src/
    App.jsx
    main.jsx
    index.css
    context/UserContext.jsx
    hooks/useAsync.js
    services/{api.js,userService.js}
    components/{UserForm.jsx,UserList.jsx}
    pages/HomePage.jsx
```

---
## 🔐 角色與權限
- Admin: 可 CRUD 所有使用者、調整角色
- User: 只能讀取/更新自己的資料，不可刪除他人

後端授權邏輯位於 `user_service.py` (update/delete 會檢查角色與身份)。

---
## 🚀 安裝與啟動
### Backend
1. 建立並啟用虛擬環境 (可選)
2. 安裝套件
```powershell
pip install -r backend/requirements.txt
```
3. 啟動服務
```powershell
python -m uvicorn backend.main:app --reload --port 8000
```
4. 健康檢查: http://localhost:8000/health

### Frontend
```powershell
cd frontend
npm install
npm run dev
```
開啟: http://localhost:5173

---
## ⚙️ 環境變數
`backend/.env`
```
SECRET_KEY=changeme_super_secret_key
ACCESS_TOKEN_EXPIRE_MINUTES=60
```
`frontend/.env`
```
VITE_API_BASE_URL=http://localhost:8000
```

---
## 🧩 API 端點速覽
| Method | Path | 說明 | 權限 |
|--------|------|------|------|
| POST | /users/register | 註冊新使用者 | Admin/User (公開) |
| POST | /users/login | 登入取得 JWT | Admin/User (公開) |
| GET | /users | 取得使用者列表 | Admin=全部 / User=自己 |
| PUT | /users/{id} | 更新使用者 | Admin=任何 / User=自己 |
| DELETE | /users/{id} | 刪除使用者 | 只有 Admin |
| GET | /health | 健康檢查 | 公開 |

Token: `Authorization: Bearer <access_token>`

---
## 🧪 測試建議 (尚未實作)
- `pytest`：為 `user_repository` 及 `user_service` 撰寫單元測試
- 使用 `TestClient` 測試 API 授權與錯誤狀況

---
## 🛡 安全性
- 密碼使用 `bcrypt` 雜湊 (`auth_service.py`)
- JWT 存放於瀏覽器 `localStorage` (示範用途，正式可改用 HttpOnly Cookie)
- 需定期更換並保護 `SECRET_KEY`

---
## 🧠 分層說明
| Layer | 檔案 | 職責 |
|-------|------|------|
| Core | `config.py` | 設定/環境 |
| DB | `database.py` | 連線、Session、Base |
| Model | `user.py` | ORM 定義 |
| Schema | `schemas/user.py` | 請求/回應驗證 |
| Repository | `user_repository.py` | 純資料存取 |
| Service | `user_service.py` | 業務規則/授權 |
| API | `api/endpoints/user.py` | HTTP 介面/依賴注入 |

---
## 🖥 前端概要
- 以 Context (`UserContext.jsx`) 保存登入狀態與 token
- `userService.js` 專責呼叫 API
- `useAsync.js` 處理 loading/error 模式
- 簡易頁面 `HomePage.jsx`：登入 / 使用者列表 / 建立與編輯

---
## ➕ 可擴充功能規劃
1. React Router + 權限保護 (ProtectedRoute)
2. Refresh Token 機制 / Token 黑名單
3. Audit Log (操作紀錄表: user_id, action, timestamp)
4. 更多角色：Manager / Guest (RBAC 擴充)
5. Dark Mode (Tailwind media query 或 class strategy)
6. 統一錯誤格式 (e.g. `{code,message,details}`)
7. 分頁與搜尋 (GET /users?search=&page=)
8. 使用者封存 / 停用狀態欄位
9. OpenAPI 自訂描述與範例
10. Docker 化 (multi-stage build + volume for SQLite)

---
## 🧭 下一步建議實作順序
1. 加入單元測試 (Service / Repository)
2. 實作 Audit Log (新增 `models/audit.py` + middleware 或在 service 中記錄)
3. 加入 React Router 與保護路由
4. 改善錯誤呈現 (前端 toast / alert) 與 loading skeleton
5. Dark Mode 切換及持久化 (localStorage)

---
## ❓ 常見問題
- 登入失敗 401：確認使用者已註冊且密碼正確
- 刪除出現 403：非 Admin 嘗試刪除他人
- 列表只能看到自己：目前角色為 User，符合設計

---
## 📄 授權
練習用途，未附加任何版權宣告。可自行擴充。

---
## ✅ 快速測試流程範例
```powershell
pip install -r backend/requirements.txt
python -m uvicorn backend.main:app --reload --port 8000
# 新開終端
cd frontend
npm install
npm run dev
# 前端登入後建立幾個使用者 (先註冊 Admin 再註冊其他)
```

歡迎進一步擴充並加入測試與更多角色。Happy coding!

# 註冊 Admin
$body = @{ username="admin"; email="admin@example.com"; password="Admin#123"; role="Admin" } | ConvertTo-Json
Invoke-RestMethod http://localhost:8000/users/register -Method Post -ContentType 'application/json' -Body $body

# 登入取得 Token
$token = Invoke-RestMethod http://localhost:8000/users/login -Method Post -ContentType 'application/x-www-form-urlencoded' -Body "username=admin&password=Admin#123"
$headers = @{ Authorization = "Bearer $($token.access_token)" }

# 取得使用者列表（Admin 應為全部）
Invoke-RestMethod http://localhost:8000/users -Headers $headers


不推薦 也 沒效
python .\main.py

後端推薦用 Uvicorn 啟動 FastAPI，不建議直接執行

# 方法一：直接用 venv 內 python
.\.venv\Scripts\python -m uvicorn main:app --reload --port 8000

# 方法二：Activate venv 後用短指令
.\.venv\Scripts\Activate.ps1
uvicorn main:app --reload --port 8000

# Admin
username="admin"; email="admin@example.com"; password="Admin#123"; role="Admin"

# Test Users
Alice, alice@example.com, Alice#123, User