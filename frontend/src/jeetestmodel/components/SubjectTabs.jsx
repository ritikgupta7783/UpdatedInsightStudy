const SubjectTabs = ({ currentSubject, onChangeSubject }) => {
    const subjects = [
      { name: 'PHYSICS', label: 'PHYSICS' },
      { name: 'CHEMISTRY', label: 'CHEMISTRY' },
      { name: 'MATHS', label: 'MATHEMATICS' }
    ];
  
    return (
      <div className="flex overflow-x-auto pb-2 mb-6 border-b border-gray-200">
        {subjects.map((subject) => (
          <button
            key={subject.name}
            className={`px-6 py-3 mr-2 rounded-t-lg font-medium transition-colors ${
              currentSubject === subject.name
                ? 'bg-indigo-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
            onClick={() => onChangeSubject(subject.name)}
          >
            {subject.label}
          </button>
        ))}
      </div>
    );
  };
  
  export default SubjectTabs;