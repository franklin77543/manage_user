import React, { useState, useEffect } from 'react';
import { registerUser, updateUser } from '../services/userService';

export default function UserForm({ refresh, editUser }) {
  const [form, setForm] = useState({ username: '', email: '', password: '', role: 'User' });

  useEffect(() => {
    if (editUser) {
      setForm({ username: editUser.username, email: editUser.email, password: '', role: editUser.role });
    }
  }, [editUser]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editUser) {
      await updateUser(editUser.id, { ...form, password: form.password || undefined });
    } else {
      await registerUser(form);
    }
    setForm({ username: '', email: '', password: '', role: 'User' });
    refresh();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3 bg-white p-4 rounded shadow">
      <div>
        <label className="block text-sm font-medium">Username</label>
        <input name="username" value={form.username} onChange={handleChange} className="mt-1 w-full border rounded px-2 py-1" required />
      </div>
      <div>
        <label className="block text-sm font-medium">Email</label>
        <input type="email" name="email" value={form.email} onChange={handleChange} className="mt-1 w-full border rounded px-2 py-1" required />
      </div>
      <div>
        <label className="block text-sm font-medium">Password {editUser && '(留空則不變)'}</label>
        <input type="password" name="password" value={form.password} onChange={handleChange} className="mt-1 w-full border rounded px-2 py-1" placeholder={editUser ? '不修改則留空' : ''} required={!editUser} />
      </div>
      <div>
        <label className="block text-sm font-medium">Role</label>
        <select name="role" value={form.role} onChange={handleChange} className="mt-1 w-full border rounded px-2 py-1">
          <option value="User">User</option>
          <option value="Admin">Admin</option>
        </select>
      </div>
      <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">
        {editUser ? '更新使用者' : '建立使用者'}
      </button>
    </form>
  );
}
