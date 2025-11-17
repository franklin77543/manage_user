import React, { useState, useEffect } from 'react';
import { listUsers } from '../services/userService';
import UserForm from '../components/UserForm.jsx';
import UserList from '../components/UserList.jsx';
import { useUser } from '../context/UserContext.jsx';

export default function HomePage() {
  const { user, login, logout } = useUser();
  const [users, setUsers] = useState([]);
  const [editUser, setEditUser] = useState(null);
  const [creds, setCreds] = useState({ username: '', password: '' });

  const refresh = async () => {
    if (user) {
      const data = await listUsers();
      setUsers(data);
    }
  };

  useEffect(() => { refresh(); }, [user]);

  const handleLogin = async (e) => {
    e.preventDefault();
    await login(creds.username, creds.password);
    setCreds({ username: '', password: '' });
  };

  return (
    <div className="space-y-6">
      {!user && (
        <form onSubmit={handleLogin} className="space-y-3 bg-white p-4 rounded shadow max-w-sm">
          <h2 className="font-semibold">登入</h2>
          <input placeholder="Username" value={creds.username} onChange={e=>setCreds(c=>({...c, username:e.target.value}))} className="w-full border rounded px-2 py-1" />
          <input type="password" placeholder="Password" value={creds.password} onChange={e=>setCreds(c=>({...c, password:e.target.value}))} className="w-full border rounded px-2 py-1" />
          <button className="w-full bg-blue-600 text-white py-2 rounded">登入</button>
        </form>
      )}

      {user && (
        <div className="flex items-center space-x-4">
          <span className="font-medium">歡迎，{user.username}</span>
          <button onClick={logout} className="px-3 py-1 bg-gray-700 text-white rounded">登出</button>
        </div>
      )}

      {user && (
        <div className="grid md:grid-cols-2 gap-6">
          <UserForm refresh={refresh} editUser={editUser} />
          <div>
            <UserList users={users} onEdit={setEditUser} refresh={refresh} />
          </div>
        </div>
      )}

      {!user && (
        <p className="text-sm text-gray-600">尚未登入：請使用已註冊管理者或使用者帳號。</p>
      )}
    </div>
  );
}
