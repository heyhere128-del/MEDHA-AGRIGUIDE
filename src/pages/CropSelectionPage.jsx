import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { CROPS } from '../data/crops';
import CropCard from '../components/CropCard';
import Notification from '../components/Notification';
import { getSelectedCrop, saveSelectedCrop } from '../services/cropService';

export default function CropSelectionPage() {
  const [selectedId, setSelectedId] = useState(null);
  const [notification, setNotification] = useState('');

  useEffect(() => {
    const crop = getSelectedCrop();
    if (crop) setSelectedId(crop.id);
  }, []);

  const handleSelect = (cropId) => {
    saveSelectedCrop(cropId);
    setSelectedId(cropId);
    const crop = CROPS.find((c) => c.id === cropId);
    setNotification(`${crop.name} selected! The farming assistant will use this crop for context.`);
  };

  return (
    <div className="page">
      <header className="page-header">
        <h1>Crop Selection</h1>
        <p>
          Choose a crop to personalize your farming assistant responses and journal entries.
          Your selection is saved locally on this device.
        </p>
      </header>

      <Notification
        type="success"
        message={notification}
        onClose={() => setNotification('')}
      />

      {selectedId && (
        <div className="selected-crop-banner">
          <span aria-hidden="true">✓</span>
          Currently selected:{' '}
          <strong>{CROPS.find((c) => c.id === selectedId)?.name}</strong>
          {' — '}
          <Link to="/assistant">Ask the assistant about this crop →</Link>
        </div>
      )}

      <div className="crop-grid">
        {CROPS.map((crop) => (
          <CropCard
            key={crop.id}
            crop={crop}
            isSelected={selectedId === crop.id}
            onSelect={handleSelect}
          />
        ))}
      </div>
    </div>
  );
}
