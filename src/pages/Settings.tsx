import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthService } from '../services/authService';
import type { User } from '../types/user';


const Settings = () => {
    const navigate = useNavigate();
    const [users, setUsers] = useState<User[]>([]);
    const [newUsername, setNewUsername] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [editingUser, setEditingUser] = useState<string | null>(null);
    const [editPassword, setEditPassword] = useState('');

    useEffect(() => {
        loadUsers();
    }, []);

    const loadUsers = () => {
        setUsers(AuthService.getUsers());
    };

    const handleAddUser = (e: React.FormEvent) => {
        e.preventDefault();
        if (newUsername && newPassword) {
            AuthService.addUser(newUsername, newPassword);
            setNewUsername('');
            setNewPassword('');
            loadUsers();
        }
    };

    const handleUpdatePassword = (userId: string) => {
        if (editPassword) {
            AuthService.updateUserPassword(userId, editPassword);
            setEditingUser(null);
            setEditPassword('');
            loadUsers();
        }
    };

    const handleDeleteUser = (userId: string) => {
        if (confirm('Bu kullanıcıyı silmek istediğinizden emin misiniz?')) {
            AuthService.deleteUser(userId);
            loadUsers();
        }
    };

    const handleLogout = () => {
        AuthService.logout();
        navigate('/login');
    };

    return (
        <div className="min-h-screen bg-primary p-6">
            <div className="max-w-4xl mx-auto">
                <div className="flex justify-between items-center mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-accent">Ayarlar</h1>
                        <p className="text-gray-400 mt-2">Kullanıcı yönetimi ve sistem ayarları</p>
                    </div>
                    <div className="flex gap-3">
                        <button
                            onClick={() => navigate('/dashboard')}
                            className="btn bg-secondary border border-gray-700 hover:border-accent"
                        >
                            🏠 Ana Sayfa
                        </button>
                        <button
                            onClick={handleLogout}
                            className="btn bg-danger text-white hover:bg-opacity-90"
                        >
                            Çıkış Yap
                        </button>
                    </div>
                </div>

                {/* Add New User */}
                <div className="bg-secondary p-6 rounded-lg border border-gray-800 mb-6">
                    <h2 className="text-xl font-bold text-white mb-4">Yeni Kullanıcı Ekle</h2>
                    <form onSubmit={handleAddUser} className="space-y-4">
                        <div>
                            <input
                                type="text"
                                placeholder="Kullanıcı Adı"
                                className="input-field"
                                value={newUsername}
                                onChange={(e) => setNewUsername(e.target.value)}
                                required
                            />
                        </div>
                        <div>
                            <input
                                type="password"
                                placeholder="Şifre"
                                className="input-field"
                                value={newPassword}
                                onChange={(e) => setNewPassword(e.target.value)}
                                required
                            />
                        </div>
                        <button type="submit" className="btn btn-primary">
                            Kullanıcı Ekle
                        </button>
                    </form>
                </div>

                {/* Users List */}
                <div className="bg-secondary p-6 rounded-lg border border-gray-800">
                    <h2 className="text-xl font-bold text-white mb-4">Kullanıcılar</h2>
                    <div className="space-y-4">
                        {users.map((user) => (
                            <div
                                key={user.id}
                                className="bg-primary p-4 rounded-lg border border-gray-700 flex justify-between items-center"
                            >
                                <div>
                                    <p className="text-white font-medium">{user.username}</p>
                                    <p className="text-gray-400 text-sm">
                                        Oluşturulma: {new Date(user.createdAt).toLocaleDateString('tr-TR')}
                                    </p>
                                </div>
                                <div className="flex gap-2">
                                    {editingUser === user.id ? (
                                        <div className="flex gap-2">
                                            <input
                                                type="password"
                                                placeholder="Yeni Şifre"
                                                className="input-field text-sm py-1"
                                                value={editPassword}
                                                onChange={(e) => setEditPassword(e.target.value)}
                                            />
                                            <button
                                                onClick={() => handleUpdatePassword(user.id)}
                                                className="px-3 py-1 bg-success text-white rounded text-sm"
                                            >
                                                Kaydet
                                            </button>
                                            <button
                                                onClick={() => {
                                                    setEditingUser(null);
                                                    setEditPassword('');
                                                }}
                                                className="px-3 py-1 bg-gray-600 text-white rounded text-sm"
                                            >
                                                İptal
                                            </button>
                                        </div>
                                    ) : (
                                        <>
                                            <button
                                                onClick={() => setEditingUser(user.id)}
                                                className="px-3 py-1 bg-accent text-primary rounded text-sm"
                                            >
                                                Şifre Değiştir
                                            </button>
                                            <button
                                                onClick={() => handleDeleteUser(user.id)}
                                                className="px-3 py-1 bg-danger text-white rounded text-sm"
                                            >
                                                Sil
                                            </button>
                                        </>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="mt-6 bg-secondary p-6 rounded-lg border border-gray-800">
                    <h2 className="text-xl font-bold text-white mb-4">Varsayılan Giriş Bilgileri</h2>
                    <div className="bg-primary p-4 rounded border border-accent">
                        <p className="text-gray-300">
                            <span className="font-bold text-accent">Kullanıcı Adı:</span> admin
                        </p>
                        <p className="text-gray-300 mt-2">
                            <span className="font-bold text-accent">Şifre:</span> admin123
                        </p>
                        <p className="text-gray-400 text-sm mt-4">
                            İlk girişten sonra güvenlik için şifrenizi değiştirmeniz önerilir.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Settings;
