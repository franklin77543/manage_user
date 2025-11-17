import React from 'react';
import { deleteUser } from '../services/userService';

export default function UserList({ users, onEdit, refresh }) {
  const handleDelete = async (id) => {
    if (!window.confirm('確定要刪除?')) return;
    await deleteUser(id);
    refresh();
  };

  return (
    <table className="w-full text-sm border bg-white rounded shadow">
      <thead className="bg-gray-100">
        <tr>
          <th className="p-2 text-left">ID</th>
          <th className="p-2 text-left">Username</th>
          <th className="p-2 text-left">Email</th>
          <th className="p-2 text-left">Role</th>
          <th className="p-2 text-left">操作</th>
        </tr>
      </thead>
      <tbody>
        {users.map(u => (
          <tr key={u.id} className="border-t">
            <td className="p-2">{u.id}</td>
            <td className="p-2">{u.username}</td>
            <td className="p-2">{u.email}</td>
            <td className="p-2">{u.role}</td>
            <td className="p-2 space-x-2">
              <button onClick={() => onEdit(u)} className="px-2 py-1 bg-yellow-500 text-white rounded">編輯</button>
              <button onClick={() => handleDelete(u.id)} className="px-2 py-1 bg-red-600 text-white rounded">刪除</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
