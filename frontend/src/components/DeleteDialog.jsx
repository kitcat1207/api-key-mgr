import { AlertTriangle, X, Trash2 } from 'lucide-react';

function DeleteDialog({ keyName, onConfirm, onCancel }) {
  return (
    <div className="modal-overlay animate-fade-in">
      <div className="card w-full max-w-md p-6 animate-scale-in">
        {/* 警告图标 */}
        <div className="flex justify-center mb-6">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-red-100 to-red-50 flex items-center justify-center border border-red-200">
            <AlertTriangle className="w-8 h-8 text-red-500" />
          </div>
        </div>

        {/* 标题和描述 */}
        <div className="text-center mb-6">
          <h2 className="text-xl font-bold text-[#1A3A2B] mb-2">
            Delete API Key
          </h2>
          <p className="text-[#7A858C] text-sm">
            Are you sure you want to delete <strong className="text-[#1A3A2B]">"{keyName}"</strong>?
            This action cannot be undone.
          </p>
        </div>

        {/* 提示信息 */}
        <div className="mb-6 p-4 rounded-xl bg-amber-50 border border-amber-100 flex items-start gap-3">
          <div className="w-6 h-6 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0 mt-0.5">
            <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
          </div>
          <p className="text-sm text-amber-700">
            Deleting this key will permanently remove it from your database. 
            Make sure you have backed up any important information.
          </p>
        </div>

        {/* 按钮 */}
        <div className="flex gap-3">
          <button
            onClick={onCancel}
            className="btn btn-secondary flex-1"
          >
            <X className="w-4 h-4" />
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="btn btn-danger flex-1"
          >
            <Trash2 className="w-4 h-4" />
            Delete Key
          </button>
        </div>
      </div>
    </div>
  );
}

export default DeleteDialog;
