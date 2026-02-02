import { useState } from 'react';
import { 
  Eye, EyeOff, Copy, Check, Edit2, Trash2, 
  CheckCircle2, XCircle, Calendar 
} from 'lucide-react';

function KeyTable({ keys, onEdit, onDelete }) {
  const [visibleKeys, setVisibleKeys] = useState(new Set());
  const [copiedId, setCopiedId] = useState(null);

  const toggleKeyVisibility = (id) => {
    setVisibleKeys(prev => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  };

  const copyToClipboard = async (keyValue, id) => {
    try {
      await navigator.clipboard.writeText(keyValue);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const maskKey = (key) => {
    if (key.length <= 8) return '****';
    return key.slice(0, 4) + '****' + key.slice(-4);
  };

  const formatDate = (dateString) => {
    if (!dateString) return '无过期日期';
    const date = new Date(dateString);
    return date.toLocaleDateString('zh-CN');
  };

  if (keys.length === 0) {
    return (
      <div className="text-center py-12 bg-white rounded-lg border border-slate-200">
        <p className="text-slate-500">暂无 API Keys</p>
        <p className="text-sm text-slate-400 mt-1">点击"添加 API Key"按钮创建</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg border border-slate-200 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr>
              <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700">名称</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700">API Key</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700">过期日期</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700">状态</th>
              <th className="px-6 py-4 text-right text-sm font-semibold text-slate-700">操作</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {keys.map((key) => (
              <tr key={key.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4">
                  <div>
                    <p className="font-medium text-slate-800">{key.name}</p>
                    {key.notes && (
                      <p className="text-sm text-slate-500 mt-1 line-clamp-1">{key.notes}</p>
                    )}
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <code className="bg-slate-100 px-2 py-1 rounded text-sm font-mono text-slate-600">
                      {visibleKeys.has(key.id) ? key.key_value : maskKey(key.key_value)}
                    </code>
                    <button
                      onClick={() => toggleKeyVisibility(key.id)}
                      className="p-1 text-slate-400 hover:text-slate-600 transition-colors"
                      title={visibleKeys.has(key.id) ? '隐藏' : '显示'}
                    >
                      {visibleKeys.has(key.id) ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                    <button
                      onClick={() => copyToClipboard(key.key_value, key.id)}
                      className="p-1 text-slate-400 hover:text-indigo-600 transition-colors"
                      title="复制"
                    >
                      {copiedId === key.id ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2 text-slate-600">
                    <Calendar className="w-4 h-4" />
                    <span>{formatDate(key.expiration_date)}</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  {key.is_active ? (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-sm font-medium bg-green-100 text-green-700">
                      <CheckCircle2 className="w-4 h-4" />
                      活跃
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-sm font-medium bg-red-100 text-red-700">
                      <XCircle className="w-4 h-4" />
                      过期
                    </span>
                  )}
                </td>
                <td className="px-6 py-4">
                  <div className="flex justify-end gap-2">
                    <button
                      onClick={() => onEdit(key)}
                      className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                      title="编辑"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => onDelete(key)}
                      className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      title="删除"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default KeyTable;
