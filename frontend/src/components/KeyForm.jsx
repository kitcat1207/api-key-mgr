import { useState, useEffect } from 'react';
import { X, Key, FileText, Calendar, AlertCircle, Check } from 'lucide-react';

function KeyForm({ keyData, onSubmit, onCancel }) {
  const [formData, setFormData] = useState({
    name: '',
    key_value: '',
    expiration_date: '',
    notes: ''
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (keyData) {
      setFormData({
        name: keyData.name || '',
        key_value: keyData.key_value || '',
        expiration_date: keyData.expiration_date ? keyData.expiration_date.split('T')[0] : '',
        notes: keyData.notes || ''
      });
    }
  }, [keyData]);

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }
    if (!formData.key_value.trim()) {
      newErrors.key_value = 'API Key is required';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      const data = {
        ...formData,
        expiration_date: formData.expiration_date ? new Date(formData.expiration_date).toISOString() : null
      };
      onSubmit(data);
    }
  };

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: null }));
    }
  };

  return (
    <div className="modal-overlay animate-fade-in">
      <div className="card w-full max-w-lg max-h-[90vh] overflow-y-auto animate-scale-in">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-[#E5E9E7]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#2E4D3A] to-[#3D6350] flex items-center justify-center">
              <Key className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-[#1A3A2B]">
                {keyData ? 'Edit API Key' : 'Add New API Key'}
              </h2>
              <p className="text-sm text-[#7A858C]">
                {keyData ? 'Update your API key details' : 'Create a new API key entry'}
              </p>
            </div>
          </div>
          <button
            onClick={onCancel}
            className="w-9 h-9 rounded-lg flex items-center justify-center text-[#7A858C] hover:text-[#1A3A2B] hover:bg-[#F5F7F6] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {/* Name */}
          <div>
            <label className="label flex items-center gap-2">
              <FileText className="w-4 h-4 text-[#7A858C]" />
              Key Name
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => handleChange('name', e.target.value)}
              className={`input ${errors.name ? 'border-red-400 focus:border-red-400 focus:ring-red-100' : ''}`}
              placeholder="e.g., Production API Key"
            />
            {errors.name && (
              <div className="flex items-center gap-1.5 mt-2 text-sm text-red-500">
                <AlertCircle className="w-4 h-4" />
                {errors.name}
              </div>
            )}
          </div>

          {/* API Key Value */}
          <div>
            <label className="label flex items-center gap-2">
              <Key className="w-4 h-4 text-[#7A858C]" />
              API Key Value
            </label>
            <input
              type="text"
              value={formData.key_value}
              onChange={(e) => handleChange('key_value', e.target.value)}
              className={`input ${errors.key_value ? 'border-red-400 focus:border-red-400 focus:ring-red-100' : ''}`}
              placeholder="sk-xxxxxxxxxxxxxxxx"
            />
            {errors.key_value && (
              <div className="flex items-center gap-1.5 mt-2 text-sm text-red-500">
                <AlertCircle className="w-4 h-4" />
                {errors.key_value}
              </div>
            )}
          </div>

          {/* Expiration Date */}
          <div>
            <label className="label flex items-center gap-2">
              <Calendar className="w-4 h-4 text-[#7A858C]" />
              Expiration Date
            </label>
            <input
              type="date"
              value={formData.expiration_date}
              onChange={(e) => handleChange('expiration_date', e.target.value)}
              className="input"
            />
            <p className="hint">Leave empty if the key never expires</p>
          </div>

          {/* Notes */}
          <div>
            <label className="label flex items-center gap-2">
              <FileText className="w-4 h-4 text-[#7A858C]" />
              Notes
            </label>
            <textarea
              value={formData.notes}
              onChange={(e) => handleChange('notes', e.target.value)}
              className="textarea"
              placeholder="Add any additional information about this API key..."
              rows={3}
            />
          </div>

          {/* Divider */}
          <div className="divider" />

          {/* Buttons */}
          <div className="flex gap-3">
            <button
              type="button"
              onClick={onCancel}
              className="btn btn-secondary flex-1"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-primary flex-1"
            >
              <Check className="w-4 h-4" />
              {keyData ? 'Update Key' : 'Create Key'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default KeyForm;
