import { useState, useEffect } from 'react';
import { api } from '../api';
import Header from './Header';
import KeyTable from './KeyTable';
import KeyForm from './KeyForm';
import DeleteDialog from './DeleteDialog';
import { Plus, Key, Shield } from 'lucide-react';

function Dashboard({ onLogout }) {
  const [apiKeys, setApiKeys] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingKey, setEditingKey] = useState(null);
  const [deletingKey, setDeletingKey] = useState(null);

  const fetchKeys = async () => {
    try {
      const keys = await api.getApiKeys();
      setApiKeys(keys);
    } catch (err) {
      console.error('Failed to fetch API keys:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchKeys();
  }, []);

  const handleCreate = async (keyData) => {
    try {
      await api.createApiKey(keyData);
      setShowForm(false);
      fetchKeys();
    } catch (err) {
      console.error('Failed to create API key:', err);
    }
  };

  const handleUpdate = async (id, keyData) => {
    try {
      await api.updateApiKey(id, keyData);
      setEditingKey(null);
      fetchKeys();
    } catch (err) {
      console.error('Failed to update API key:', err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.deleteApiKey(id);
      setDeletingKey(null);
      fetchKeys();
    } catch (err) {
      console.error('Failed to delete API key:', err);
    }
  };

  const stats = {
    total: apiKeys.length,
    active: apiKeys.filter(k => k.is_active).length,
    expired: apiKeys.filter(k => !k.is_active).length,
  };

  return (
    <div className="min-h-screen">
      <Header onLogout={onLogout} />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* 页面标题和统计 */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
            <div>
              <h1 className="text-3xl font-bold text-[#1A3A2B] tracking-tight mb-1">
                API Keys
              </h1>
              <p className="text-[#7A858C] text-sm">
                Manage and monitor your API credentials
              </p>
            </div>
            
            <button
              onClick={() => setShowForm(true)}
              className="btn btn-primary"
            >
              <Plus className="w-5 h-5" />
              Add New Key
            </button>
          </div>

          {/* 统计卡片 */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="card p-5 flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#16A085] to-[#1ABC9C] flex items-center justify-center shadow-md">
                <Key className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-2xl font-bold text-[#1A3A2B]">{stats.total}</p>
                <p className="text-sm text-[#85929E]">Total Keys</p>
              </div>
            </div>

            <div className="card p-5 flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#27AE60] to-[#2ECC71] flex items-center justify-center shadow-md">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-2xl font-bold text-[#1A3A2B]">{stats.active}</p>
                <p className="text-sm text-[#85929E]">Active Keys</p>
              </div>
            </div>

            <div className="card p-5 flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#E67E22] to-[#F39C12] flex items-center justify-center shadow-md">
                <Key className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-2xl font-bold text-[#1A3A2B]">{stats.expired}</p>
                <p className="text-sm text-[#85929E]">Expired Keys</p>
              </div>
            </div>
          </div>
        </div>

        {/* API Keys 表格 */}
        <div className="card p-6">
          <KeyTable
            apiKeys={apiKeys}
            loading={loading}
            onEdit={setEditingKey}
            onDelete={setDeletingKey}
          />
        </div>
      </main>

      {/* 添加/编辑表单 */}
      {(showForm || editingKey) && (
        <KeyForm
          keyData={editingKey}
          onSubmit={editingKey ? (data) => handleUpdate(editingKey.id, data) : handleCreate}
          onCancel={() => {
            setShowForm(false);
            setEditingKey(null);
          }}
        />
      )}

      {/* 删除确认 */}
      {deletingKey && (
        <DeleteDialog
          keyName={deletingKey.name}
          onConfirm={() => handleDelete(deletingKey.id)}
          onCancel={() => setDeletingKey(null)}
        />
      )}
    </div>
  );
}

export default Dashboard;
