import parse from "html-react-parser";

const QuestionPanel = ({
    question,
    response,
    onSelectOption,
    onNumericalInput,
    onSaveNext,
    onMarkReview,
    onClearResponse,
    onPrevQuestion,
    onNextQuestion,
    onSubmit,
    isFirstQuestion,
    isLastQuestion,
    questionorder,
    
  }) => {
    if (!question) {
      return (
        <div className="bg-white p-6 rounded-lg shadow-sm">
          <p>Loading question...</p>
        </div>
      );
    }
  
    return (
      <div className="bg-white p-6 rounded-lg shadow-sm">
        {/* Question Header */}
        <div className="flex justify-between items-center mb-6 pb-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-indigo-600">Question {questionorder.indexOf(question)+1 || 1}:</h3>
          <span className={`px-3 py-1 rounded text-xs font-medium uppercase ${
            question.type === 'mcq' ? 'bg-indigo-100 text-indigo-800' : 'bg-green-100 text-green-800'
          }`}>
            {question.type === 'mcq' ? 'MCQ' : 'Numerical'}
          </span>
        </div>
  
        {/* Question Text */}
        <div className="mb-6 text-lg">
          {parse(question.question)}
        </div>
  
        {/* Question Image */}
        {question.image && (
          <div className="mb-6 text-center">
            <img 
              src={`/assets/images/${question.image}`} 
              alt={`Question ${response?.questionNumber || 1}`}
              className="max-w-full max-h-72 mx-auto rounded shadow-sm"
            />
          </div>
        )}
  
        {/* Options */}
        <div className="mb-8 ml-2">
          {question.type === 'mcq' ? (
            question.options.map((option, index) => (
              <div
                key={index}
                className={`p-3 mb-3 rounded border cursor-pointer transition-colors ${
                  response?.selectedOption === index
                    ? 'border-indigo-500 bg-indigo-50 text-indigo-700'
                    : 'border-gray-200 hover:border-indigo-300 hover:bg-gray-50'
                }`}
                onClick={() => onSelectOption(index)}
              >
                {String.fromCharCode(65 + index)}. {parse(option)}
              </div>
            ))
          ) : (
            <input
              type="text"
              className="w-full max-w-xs p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              placeholder="Enter your answer"
              value={response?.selectedOption || ''}
              onChange={(e) => onNumericalInput(e.target.value.trim())}
            />
          )}
        </div>
  
        {/* Navigation Buttons */}
        <div className="flex-col flex md:flex-row flex-wrap gap-3 mb-6">
          <button
            className=" px-5 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition-colors"
            onClick={onSaveNext}
          >
            SAVE & NEXT
          </button>
          <button
            className="px-5 py-2 bg-yellow-500 text-white rounded hover:bg-yellow-600 transition-colors"
            onClick={onMarkReview}
          >
            MARK FOR REVIEW & NEXT
          </button>
          <button
            className="px-5 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition-colors"
            onClick={onClearResponse}
          >
            CLEAR RESPONSE
          </button>
        </div>
  
        <div className="flex flex-wrap justify-center gap-y-2 md:justify-between items-center">
          <div className="flex gap-3">
            <button
              className={`px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 transition-colors ${
                isFirstQuestion ? 'opacity-50 cursor-not-allowed' : ''
              }`}
              onClick={onPrevQuestion}
              disabled={isFirstQuestion}
            >
              &lt;&lt; BACK
            </button>
            <button
              className={`px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 transition-colors ${
                isLastQuestion ? 'opacity-50 cursor-not-allowed' : ''
              }`}
              onClick={onNextQuestion}
              disabled={isLastQuestion}
            >
              NEXT &gt;&gt;
            </button>
          </div>
  
          <button
            className="px-8 py-2 bg-pink-500 text-white rounded hover:bg-pink-600 transition-colors shadow-md"
            onClick={onSubmit}
          >
            SUBMIT TEST
          </button>
        </div>
      </div>
    );
  };
  
  export default QuestionPanel;