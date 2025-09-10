import React from 'react';

interface InstructionsModalProps {
  instructions: string;
  onClose: () => void;
  loading: boolean;
}

const InstructionsModal: React.FC<InstructionsModalProps> = ({ instructions, onClose, loading }) => {
  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-gray-800 rounded-lg p-6 w-full max-w-md max-h-full overflow-y-auto shadow-2xl shadow-black/50">
        <h2 className="text-2xl font-bold mb-6">How to Perform the Exercise</h2>
        {loading ? (
          <div className="flex justify-center items-center h-32">
            <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-green-500"></div>
          </div>
        ) : (
          <div className="text-gray-300 whitespace-pre-wrap">{instructions}</div>
        )}
        <div className="flex justify-end space-x-3 pt-4">
          <button type="button" onClick={onClose} className="bg-gray-600 hover:bg-gray-700 text-white font-bold py-2 px-5 rounded-lg transition-colors">
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default InstructionsModal;
