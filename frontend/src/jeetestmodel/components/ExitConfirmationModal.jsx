const ExitConfirmationModal = ({ isOpen, onConfirm, onCancel, blocker }) => {
    if (!isOpen) return null;
  
    const handleConfirm = () => {
      if (blocker) {
        blocker.proceed();
      }
      onConfirm();
    };
  
    const handleCancel = () => {
      if (blocker) {
        blocker.reset();
      }
      onCancel();
    };
  
    return (
      <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-lg shadow-xl w-full max-w-md">
          <div className="p-6">
            <h2 className="text-xl font-bold text-indigo-600 mb-4">Confirm Exit</h2>
            <p className="text-gray-700 mb-6">
              Are you sure you want to leave? Your test progress may be lost.
            </p>
            <div className="flex justify-end gap-3">
              <button
                className="px-4 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300 transition-colors"
                onClick={handleCancel}
              >
                Cancel
              </button>
              <button
                className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition-colors"
                onClick={handleConfirm}
              >
                Leave Test
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };
  
  export default ExitConfirmationModal;