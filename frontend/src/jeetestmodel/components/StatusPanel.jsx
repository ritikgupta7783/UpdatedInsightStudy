const StatusPanel = ({
    timeLeft,
    numericalAttempted,
    userResponses,
    currentQuestionIndex,
    currentSubject,
    onQuestionSelect
  }) => {
    // Calculate status counts
    const statusCounts = {
      notVisited: userResponses?.filter(r => r?.status === 'not-visited').length || 0,
      notAnswered: userResponses?.filter(r => r?.status === 'not-answered').length || 0,
      answered: userResponses?.filter(r => r?.status === 'answered').length || 0,
      marked: userResponses?.filter(r => r?.status === 'marked').length || 0
    };
  
    // Calculate progress percentage
    const progressPercent = Math.min(100, (numericalAttempted / 5) * 100);
  
    return (
      <div className="bg-white p-6 rounded-lg shadow-sm sticky top-6">
        {/* Time Remaining */}
        <div className="bg-indigo-600 text-white p-4 rounded-lg mb-6 text-center">
          <h3 className="text-sm font-medium mb-2">Time Remaining</h3>
          <div className={`text-2xl font-semibold ${
            timeLeft.split(':')[0] === '00' && timeLeft.split(':')[1] <= '05' ? 'text-red-300' : ''
          }`}>
            {timeLeft}
          </div>
        </div>
  
        {/* Status Sections */}
        <div className="space-y-6">
          <StatusSection
            title="Not Visited"
            count={statusCounts.notVisited}
            responses={userResponses}
            status="not-visited"
            currentQuestionIndex={currentQuestionIndex}
            onQuestionSelect={onQuestionSelect}
          />
          <StatusSection
            title="Not Answered"
            count={statusCounts.notAnswered}
            responses={userResponses}
            status="not-answered"
            currentQuestionIndex={currentQuestionIndex}
            onQuestionSelect={onQuestionSelect}
          />
          <StatusSection
            title="Answered"
            count={statusCounts.answered}
            responses={userResponses}
            status="answered"
            currentQuestionIndex={currentQuestionIndex}
            onQuestionSelect={onQuestionSelect}
          />
          <StatusSection
            title="Marked for Review"
            count={statusCounts.marked}
            responses={userResponses}
            status="marked"
            currentQuestionIndex={currentQuestionIndex}
            onQuestionSelect={onQuestionSelect}
          />
        </div>
  
        {/* Numerical Counter */}
        <div className="mt-6 p-4 bg-white rounded-lg border border-gray-200">
          <h4 className="text-sm font-medium mb-2 flex justify-between">
            <span>Numericals Attempted:</span>
            <span className={`font-semibold ${
              numericalAttempted >= 5 ? 'text-red-500' : 'text-green-600'
            }`}>
              {numericalAttempted}/5 (Max)
            </span>
          </h4>
          <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-300"
              style={{
                width: `${progressPercent}%`,
                backgroundColor: numericalAttempted >= 5 ? '#ef4444' : '#10b981'
              }}
            ></div>
          </div>
        </div>
      </div>
    );
  };
  
  const StatusSection = ({ title, count, responses, status, currentQuestionIndex, onQuestionSelect }) => {
    return (
      <div>
        <h4 className="text-sm font-medium mb-2 flex justify-between">
          <span>{title}</span>
          <span className="bg-gray-100 text-gray-800 px-2 py-0.5 rounded-full text-xs">
            {count}
          </span>
        </h4>
        <div className="flex flex-wrap gap-2">
          {responses?.map((response, index) => {
            if (response?.status !== status) return null;
            
            return (
              <button
                key={index}
                className={`w-8 h-8 flex items-center justify-center rounded text-sm font-medium transition-all ${
                  index === currentQuestionIndex
                    ? 'border-2 border-indigo-500'
                    : 'border border-gray-300 hover:shadow-md'
                } ${
                  status === 'not-visited' ? 'bg-white' :
                  status === 'not-answered' ? 'bg-red-50 border-red-200' :
                  status === 'answered' ? 'bg-green-50 border-green-200' :
                  'bg-yellow-50 border-yellow-200'
                }`}
                onClick={() => onQuestionSelect(index)}
              >
                {index + 1}
              </button>
            );
          })}
        </div>
      </div>
    );
  };
  
  export default StatusPanel;