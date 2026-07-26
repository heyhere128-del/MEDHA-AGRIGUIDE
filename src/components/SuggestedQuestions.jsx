export default function SuggestedQuestions({ questions, onSelect, disabled = false }) {
  return (
    <div className="suggested-questions">
      <h3>Suggested Questions</h3>
      <div className="suggested-questions-list" role="list">
        {questions.map((question) => (
          <button
            key={question}
            type="button"
            className="suggested-question-chip"
            onClick={() => onSelect(question)}
            disabled={disabled}
            role="listitem"
          >
            {question}
          </button>
        ))}
      </div>
    </div>
  );
}
