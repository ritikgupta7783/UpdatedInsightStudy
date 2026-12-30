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
            <h2 className="text-xl font-bold text-primary mb-4">Confirm Exit</h2>
            <p className="text-text mb-6">
              Are you sure you want to leave? Your test progress may be lost.
            </p>
            <div className="flex justify-end gap-3">
              <button
                className="px-4 py-2 bg-border text-text rounded hover:bg-border transition-colors"
                onClick={handleCancel}
              >
                Cancel
              </button>
              <button
                className="px-4 py-2 bg-danger text-white rounded hover:bg-danger transition-colors"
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