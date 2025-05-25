const WarningModal = ({ isOpen, message, onProceed, onCancel }) => {
    if (!isOpen) return null;
  
    return (
      <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-lg shadow-xl w-full max-w-md">
          {/* Modal Header */}
          <div className="flex justify-between items-center p-4 border-b">
            <h2 className="text-xl font-bold text-indigo-600">Warning</h2>
          </div>
  
          {/* Modal Content */}
          <div className="p-6">
            <p className="text-gray-700">{message}</p>
          </div>
  
          {/* Modal Actions */}
          <div className="flex justify-end gap-3 p-4 border-t">
            <button
              className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 transition-colors"
              onClick={onProceed}
            >
              Proceed Anyway
            </button>
            <button
              className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition-colors"
              onClick={onCancel}
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    );
  };
  
  export default WarningModal;