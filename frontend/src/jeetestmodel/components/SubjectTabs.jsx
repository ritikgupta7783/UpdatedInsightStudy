const SubjectTabs = ({ currentSubject, onChangeSubject }) => {
    const subjects = [
      { name: 'PHYSICS', label: 'PHYSICS' },
      { name: 'CHEMISTRY', label: 'CHEMISTRY' },
      { name: 'MATHS', label: 'MATHEMATICS' }
    ];
  
    return (
      <div className="flex overflow-x-auto pb-2 mb-6 border-b border-border">
        {subjects.map((subject) => (
          <button
            key={subject.name}
            className={`shrink-0 px-4 py-3 mr-2 rounded-t-lg font-medium transition-colors ${
              currentSubject === subject.name
                ? 'bg-primary text-white'
                : 'bg-surface-soft text-text hover:bg-border'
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