import { useState } from 'react';
import { 
  Edit2, 
  Trash2, 
  Eye, 
  EyeOff, 
  Copy, 
  Check,
  Calendar,
  Key,
  FileText,
  AlertCircle,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Clock
} from 'lucide-react';

function KeyTable({ apiKeys, loading, onEdit, onDelete }) {
  const [visibleKeys, setVisibleKeys] = useState({});
  const [copiedId, setCopiedId] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const toggleKeyVisibility = (id) => {
    setVisibleKeys(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const copyToClipboard = async (text, id) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const maskKey = (key) => {
    if (key.length <= 8) return '•'.repeat(key.length);
    return key.slice(0, 4) + '•'.repeat(key.length - 8) + key.slice(-4);
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'Never';
    const date = new Date(dateString);
    return date.toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  // 分页逻辑
  const totalPages = Math.ceil(apiKeys.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedKeys = apiKeys.slice(startIndex, startIndex + itemsPerPage);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-12">
        <div className="w-8 h-8 border-2 border-[#E5E9E7] border-t-[#16A085] rounded-full animate-spin" />
        <p className="mt-3 text-sm text-[#85929E]">Loading...</p>
      </div>
    );
  }

  if (apiKeys.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <div className="w-14 h-14 rounded-2xl bg-[#E8F6F3] flex items-center justify-center mb-3">
          <Key className="w-7 h-7 text-[#16A085]" />
        </div>
        <h3 className="text-base font-semibold text-[#1A3A2B] mb-1">No API Keys</h3>
        <p className="text-sm text-[#85929E]">Add your first API key to get started</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col">
      {/* 表头 */}
      <div className="hidden md:grid grid-cols-12 gap-4 px-4 py-3 bg-[#F5F7F6] rounded-t-xl border border-[#E5E9E7] border-b-0">
        <div className="col-span-3 text-xs font-semibold text-[#7A858C] uppercase tracking-wider">Name</div>
        <div className="col-span-3 text-xs font-semibold text-[#7A858C] uppercase tracking-wider">API Key</div>
        <div className="col-span-3 text-xs font-semibold text-[#7A858C] uppercase tracking-wider">Expiration</div>
        <div className="col-span-2 text-xs font-semibold text-[#7A858C] uppercase tracking-wider">Status</div>
        <div className="col-span-1 text-xs font-semibold text-[#7A858C] uppercase tracking-wider text-right">Actions</div>
      </div>

      {/* 列表 */}
      <div className="space-y-0 md:space-y-0">
        {paginatedKeys.map((key, index) => (
          <div 
            key={key.id}
            className={`bg-white border border-[#E5E9E7] p-4 md:p-0 md:grid md:grid-cols-12 md:gap-4 md:px-4 md:py-4 hover:bg-[#FAFBFA] transition-colors ${
              index === 0 ? 'md:rounded-t-none rounded-t-xl' : ''
            } ${index === paginatedKeys.length - 1 ? 'rounded-b-xl' : 'border-b-0'}`}
          >
            {/* 名称 - 移动端显示标题 */}
            <div className="col-span-3 mb-2 md:mb-0">
              <div className="md:hidden text-xs text-[#85929E] mb-1">Name</div>
              <div className="font-semibold text-[#1A3A2B] truncate">{key.name}</div>
              {key.notes && (
                <div className="text-xs text-[#85929E] mt-1 truncate">{key.notes}</div>
              )}
            </div>

            {/* API Key */}
            <div className="col-span-3 mb-2 md:mb-0">
              <div className="md:hidden text-xs text-[#85929E] mb-1">API Key</div>
              <div className="flex items-center gap-2">
                <code className="px-2 py-1 bg-[#E8F6F3] rounded text-xs font-mono text-[#5D6D7E] truncate max-w-[100px] sm:max-w-[140px]">
                  {visibleKeys[key.id] ? key.key_value : maskKey(key.key_value)}
                </code>
                <button
                  onClick={() => toggleKeyVisibility(key.id)}
                  className="w-6 h-6 rounded flex items-center justify-center text-[#85929E] hover:text-[#16A085] hover:bg-[#E8F6F3] transition-colors"
                  title={visibleKeys[key.id] ? 'Hide' : 'Show'}
                >
                  {visibleKeys[key.id] ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
                </button>
                <button
                  onClick={() => copyToClipboard(key.key_value, key.id)}
                  className="w-6 h-6 rounded flex items-center justify-center text-[#85929E] hover:text-[#16A085] hover:bg-[#E8F6F3] transition-colors"
                  title="Copy"
                >
                  {copiedId === key.id ? <Check className="w-3 h-3 text-green-500" /> : <Copy className="w-3 h-3" />}
                </button>
              </div>
            </div>

            {/* 过期时间 - 单独一列，带颜色 */}
            <div className="col-span-3 mb-2 md:mb-0">
              <div className="md:hidden text-xs text-[#85929E] mb-1">Expiration</div>
              <div className={`flex items-center gap-2 text-sm ${
                key.is_active 
                  ? 'text-green-600' 
                  : 'text-red-600'
              }`}>
                <Clock className={`w-4 h-4 ${
                  key.is_active ? 'text-green-500' : 'text-red-500'
                }`} />
                <span className="font-medium">{formatDate(key.expiration_date)}</span>
              </div>
            </div>

            {/* 状态 */}
            <div className="col-span-2 mb-2 md:mb-0">
              <div className="md:hidden text-xs text-[#85929E] mb-1">Status</div>
              {key.is_active ? (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-green-50 text-green-700 border border-green-200">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
                  Active
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-red-50 text-red-700 border border-red-200">
                  <AlertCircle className="w-3 h-3" />
                  Expired
                </span>
              )}
            </div>

            {/* 操作按钮 */}
            <div className="col-span-1 flex items-center justify-end gap-1">
              <button
                onClick={() => onEdit(key)}
                className="w-7 h-7 rounded flex items-center justify-center text-[#85929E] hover:text-[#16A085] hover:bg-[#E8F6F3] transition-colors"
                title="Edit"
              >
                <Edit2 className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => onDelete(key)}
                className="w-7 h-7 rounded flex items-center justify-center text-[#85929E] hover:text-red-500 hover:bg-red-50 transition-colors"
                title="Delete"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* 分页控件 */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between mt-4 pt-4 border-t border-[#E5E9E7]">
          <p className="text-sm text-[#85929E]">
            {startIndex + 1}-{Math.min(startIndex + itemsPerPage, apiKeys.length)} / {apiKeys.length}
          </p>
          
          <div className="flex items-center gap-1">
            <button
              onClick={() => setCurrentPage(1)}
              disabled={currentPage === 1}
              className="w-8 h-8 rounded-lg flex items-center justify-center text-[#85929E] hover:text-[#16A085] hover:bg-[#E8F6F3] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronsLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
              disabled={currentPage === 1}
              className="w-8 h-8 rounded-lg flex items-center justify-center text-[#85929E] hover:text-[#16A085] hover:bg-[#E8F6F3] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            
            <span className="px-2 py-1 text-sm font-medium text-[#1A3A2B]">
              {currentPage} / {totalPages}
            </span>
            
            <button
              onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
              disabled={currentPage === totalPages}
              className="w-8 h-8 rounded-lg flex items-center justify-center text-[#85929E] hover:text-[#16A085] hover:bg-[#E8F6F3] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => setCurrentPage(totalPages)}
              disabled={currentPage === totalPages}
              className="w-8 h-8 rounded-lg flex items-center justify-center text-[#85929E] hover:text-[#16A085] hover:bg-[#E8F6F3] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronsRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default KeyTable;
