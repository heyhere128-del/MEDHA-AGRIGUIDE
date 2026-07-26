import { getItem, setItem } from './storageService';
import { STORAGE_KEYS, CROPS } from '../data/crops';

export function getSelectedCrop() {
  const cropId = getItem(STORAGE_KEYS.SELECTED_CROP);
  if (!cropId) return null;
  return CROPS.find((c) => c.id === cropId) || null;
}

export function saveSelectedCrop(cropId) {
  return setItem(STORAGE_KEYS.SELECTED_CROP, cropId);
}

export function getSelectedCropId() {
  return getItem(STORAGE_KEYS.SELECTED_CROP);
}
