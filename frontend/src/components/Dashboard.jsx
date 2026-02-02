import { useState, useEffect } from 'react';
import Header from './Header';
import KeyTable from './KeyTable';
import KeyForm from './KeyForm';
import DeleteDialog from './DeleteDialog';
import { getAPIKeys, createAPIKey, updateAPIKey, deleteAPIKey } from '../api';
import { Plus, Loader2 } from 'lucide-react';

function Dashboard({ onLogout }) {
  const [keys, setKeys] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingKey, setEditingKey] = useState(null);
  const [deletingKey, setDeletingKey] = useState(null);

  useEffect(() => {
    loadKeys();
  }, []);

  const loadKeys = async () => {
    try {
      setLoading(true);
      const data = await getAPIKeys();
      setKeys(data);
    } catch (err) {
      console.error('Failed to load keys:', err);
      if (err.response?.status === 401) {
        onLogout();
      }
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async (keyData) => {
    try {
      await createAPIKey(keyData);
      setShowForm(false);
      loadKeys();
    } catch (err) {
      console.error('Failed to create key:', err);
      alert('创建失败，请重试');
    }
  };

  const handleUpdate = async (keyData) => {
    try {
      await updateAPIKey(editingKey.id, keyData);
      setEditingKey(null);
      loadKeys();
    } catch (err) {
      console.error('Failed to update key:', err);
      alert('更新失败，请重试');
    }
  };

  const handleDelete = async () => {
    try {
      await deleteAPIKey(deletingKey.id);
      setDeletingKey(null);
      loadKeys();
    } catch (err) {
      console.error('Failed to delete key:', err);
      alert('删除失败，请重试');
    }
  };

  const activeKeys = keys.filter(k => k.is_active).length;
  const expiredKeys = keys.filter(k => !k.is_active).length;

  return (
    <div className="min-h-screen bg-slate-50">
      <Header onLogout={onLogout} />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl border border-slate-200">
            <p className="text-sm text-slate-500 mb-1">总 API Keys</p>
            <p className="text-3xl font-bold text-slate-800">{keys.length}</p>
          </div>
          <div className="bg-white p-6 rounded-xl border border-slate-200">
            <p className="text-sm text-slate-500 mb-1">活跃</p>
            <p className="text-3xl font-bold text-green-600">{activeKeys}</p>
          </div>
          <div className="bg-white p-6 rounded-xl border border-slate-200">
            <p className="text-sm text-slate-500 mb-1">已过期</p>
            <p className="text-3xl font-bold text-red-600">{expiredKeys}</p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold text-slate-800">API Keys 列表</h2>
          <button
            onClick={() => setShowForm(true)}
            className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-colors"
          >
            <Plus className="w-5 h-5" />
            添加 API Key
          </button>
        </div>

        {/* Table */}
        {loading ? (
          <div className="flex items-center justify-center py-12 bg-white rounded-lg border border-slate-200">
            <Loader2 className="w-8 h-8 text-indigo-600 animate-spin" />
          </div>
        ) : (
          <KeyTable
            keys={keys}
            onEdit={setEditingKey}
            onDelete={setDeletingKey}
          />
        )}
      </main>

      {/* Modals */}
      {showForm && (
        <KeyForm
          onSave={handleCreate}
          onCancel={() => setShowForm(false)}
        />
      )}

      {editingKey && (
        <KeyForm
          keyData={editingKey}
          onSave={handleUpdate}
          onCancel={() => setEditingKey(null)}
        />
      )}

      {deletingKey && (
        <DeleteDialog
          keyName={deletingKey.name}
          onConfirm={handleDelete}
          onCancel={() => setDeletingKey(null)}
        />
      )}
    </div>
  );
}

export default Dashboard;
