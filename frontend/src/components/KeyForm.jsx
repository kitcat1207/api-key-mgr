import { useState, useEffect } from 'react';
import { X, Calendar, FileText, Key, Tag } from 'lucide-react';

function KeyForm({ keyData, onSave, onCancel }) {
  const [formData, setFormData] = useState({
    name: '',
    key_value: '',
    expiration_date: '',
    notes: ''
  });

  useEffect(() => {
    if (keyData) {
      setFormData({
        name: keyData.name || '',
        key_value: keyData.key_value || '',
        expiration_date: keyData.expiration_date 
          ? keyData.expiration_date.split('T')[0] 
          : '',
        notes: keyData.notes || ''
      });
    }
  }, [keyData]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = {
      ...formData,
      expiration_date: formData.expiration_date 
        ? new Date(formData.expiration_date).toISOString() 
        : null
    };
    onSave(data);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const isEditing = !!keyData;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-lg">
        <div className="flex justify-between items-center p-6 border-b border-slate-200">
          <h2 className="text-xl font-semibold text-slate-800">
            {isEditing ? '编辑 API Key' : '添加 API Key'}
          </h2>
          <button
            onClick={onCancel}
            className="text-slate-400 hover:text-slate-600 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              <span className="flex items-center gap-2">
                <Tag className="w-4 h-4" />
                名称 *
              </span>
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              placeholder="例如：OpenAI API Key"
              required
            />
          </div>

          {!isEditing && (
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                <span className="flex items-center gap-2">
                  <Key className="w-4 h-4" />
                  API Key *
                </span>
              </label>
              <input
                type="text"
                name="key_value"
                value={formData.key_value}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent font-mono text-sm"
                placeholder="sk-..."
                required={!isEditing}
              />
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              <span className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                过期日期
              </span>
            </label>
            <input
              type="date"
              name="expiration_date"
              value={formData.expiration_date}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              <span className="flex items-center gap-2">
                <FileText className="w-4 h-4" />
                备注
              </span>
            </label>
            <textarea
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              rows={3}
              className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none"
              placeholder="添加备注信息..."
            />
          </div>

          <div className="flex justify-end space-x-3 pt-4">
            <button
              type="button"
              onClick={onCancel}
              className="px-4 py-2 text-slate-600 hover:text-slate-800 hover:bg-slate-100 rounded-lg transition-colors"
            >
              取消
            </button>
            <button
              type="submit"
              className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-colors"
            >
              {isEditing ? '保存' : '创建'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default KeyForm;
