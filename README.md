## Modern Task Manager - Full Stack Todo App

##  Features
-  **Add Tasks** with title, due date, priority (Low/Medium/High), status (Pending/In Progress/Completed)
-  **Live Table View** - tasks list instantly with beautiful badges
-  **Edit** any task inline
-  **Delete** tasks
-  **Modern UI** - gradient bg, glass cards, color-coded priority/status responsive design
-  **In-memory** storage (instant, no DB setup)

##  Quick Start (Windows)

### Backend (Data Layer)
```
cd task-manager-app\backend
npm install
npm start
```
> Runs on `http://localhost:5000` - Ready!

### Frontend (UI)
```
cd task-manager-app\frontend
npm install
npm start
```
> Opens `http://localhost:3000` - Beautiful app!

##  Desktop & Mobile Ready
- Responsive design works on all screens
- Priority colors: 🟢 Low | 🟠 Medium | 🔴 High
- Status badges update live

##  Production Ready (Optional MongoDB)
1. Create `backend/.env`:
   ```
   MONGODB_URI=mongodb://localhost:27017/taskmanager
   ```
2. Revert `routes/tasks.js` comments to use mongoose
3. Restart backend

##  Tech Stack
- **Frontend**: React 18 + CSS3 (gradient, glassmorphism)
- **Backend**: Express + In-memory (MongoDB ready)
- **API**: RESTful CRUD (/api/tasks)

## preview

<img width="1353" height="627" alt="image" src="https://github.com/user-attachments/assets/312ef136-e484-4257-a18c-6eb86b121788" />

