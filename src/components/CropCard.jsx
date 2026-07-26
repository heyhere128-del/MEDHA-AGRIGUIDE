export default function CropCard({ crop, isSelected, onSelect }) {
  return (
    <article
      className={`crop-card ${isSelected ? 'crop-card-selected' : ''}`}
      aria-label={`${crop.name} crop card`}
    >
      <div className="crop-card-icon" aria-hidden="true">
        {crop.icon}
      </div>
      <h3>{crop.name}</h3>
      <p className="crop-card-desc">{crop.description}</p>
      <div className="crop-card-meta">
        <span>
          <strong>Season:</strong> {crop.season}
        </span>
        <span>
          <strong>Water:</strong> {crop.waterNeed}
        </span>
      </div>
      <button
        type="button"
        className={`btn ${isSelected ? 'btn-secondary' : 'btn-primary'}`}
        onClick={() => onSelect(crop.id)}
        aria-pressed={isSelected}
      >
        {isSelected ? 'Selected' : 'Select Crop'}
      </button>
    </article>
  );
}
