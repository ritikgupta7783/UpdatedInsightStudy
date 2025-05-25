const ResultsModal = ({ isOpen, onClose, results }) => {
    if (!isOpen || !results) return null;
  
    return (
      <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-lg shadow-xl w-full max-w-4xl max-h-[90vh] overflow-auto">
          {/* Modal Header */}
          <div className="flex justify-between items-center p-4 border-b sticky top-0 bg-white z-10">
            <h2 className="text-xl font-bold text-indigo-600">Exam Results</h2>
            <button
              className="text-gray-500 hover:text-gray-700 text-2xl"
              onClick={onClose}
            >
              &times;
            </button>
          </div>
  
          {/* Modal Content */}
          <div className="p-6">
            {/* Summary */}
            <div className="bg-gray-50 p-6 rounded-lg mb-6">
              <h3 className="text-lg font-semibold text-indigo-600 mb-4">Summary</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <p>Total Questions: {results.totalQuestions}</p>
                <p>Correct Answers: {results.correct} (+{results.correct * 4})</p>
                <p>Incorrect Answers: {results.incorrect} (-{results.incorrect})</p>
                <p>Unanswered: {results.unanswered} (0)</p>
                <p>Numerical Attempted: {results.numericalAttempted}/5 (Max)</p>
                <h4 className="text-xl font-bold text-pink-500 md:col-span-2">
                  Total Score: {results.score}
                </h4>
              </div>
            </div>
  
            {/* Detailed Results */}
            <div>
              <h3 className="text-lg font-semibold text-indigo-600 mb-4">Question-wise Results:</h3>
              
              {Object.entries(results.detailedResults).map(([subject, questions]) => (
                <div key={subject} className="mb-8">
                  <h4 className="font-medium text-gray-700 mb-2">{subject}</h4>
                  <div className="overflow-x-auto">
                    <table className="min-w-full border">
                      <thead>
                        <tr className="bg-indigo-600 text-white">
                          <th className="p-3 text-left">Q.No</th>
                          <th className="p-3 text-left">Type</th>
                          <th className="p-3 text-left">Status</th>
                          <th className="p-3 text-left">Your Answer</th>
                          <th className="p-3 text-left">Correct Answer</th>
                        </tr>
                      </thead>
                      <tbody>
                        {questions.map((result, index) => (
                          <tr
                            key={index}
                            className={`${
                              result.status === 'Correct' ? 'bg-green-50' :
                              result.status === 'Incorrect' ? 'bg-red-50' :
                              'bg-gray-50'
                            } border-b`}
                          >
                            <td className="p-3">{result.questionNumber}</td>
                            <td className="p-3">{result.type === 'mcq' ? 'MCQ' : 'Numerical'}</td>
                            <td className="p-3">{result.status}</td>
                            <td className="p-3">{result.userAnswer}</td>
                            <td className="p-3">{result.correctAnswer}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  };
  
  export default ResultsModal;