import { getItem, setItem, removeItem } from './storageService';
import { STORAGE_KEYS } from '../data/crops';

export function getUser() {
  return getItem(STORAGE_KEYS.USER);
}

export function saveUser(user) {
  return setItem(STORAGE_KEYS.USER, user);
}

export function logoutUser() {
  removeItem(STORAGE_KEYS.USER);
}

export function isAuthenticated() {
  return Boolean(getUser());
}

export function simulateGoogleLogin(profile) {
  const user = {
    id: crypto.randomUUID(),
    fullName: profile.fullName.trim(),
    email: profile.email.trim().toLowerCase(),
    farmName: profile.farmName.trim(),
    region: profile.region.trim(),
    loginMethod: 'google-simulated',
    loginDate: new Date().toISOString(),
  };
  saveUser(user);
  return user;
}

export function registerUser(profile) {
  const user = {
    id: crypto.randomUUID(),
    fullName: profile.fullName.trim(),
    email: profile.email.trim().toLowerCase(),
    farmName: profile.farmName.trim(),
    region: profile.region.trim(),
    loginMethod: 'manual',
    loginDate: new Date().toISOString(),
  };
  saveUser(user);
  return user;
}
