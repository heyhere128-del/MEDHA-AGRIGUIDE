export const CROPS = [
  {
    id: 'rice',
    name: 'Rice',
    icon: '🌾',
    description:
      'A staple cereal crop grown in flooded fields. Requires warm climate and consistent water supply for optimal yield.',
    season: 'Kharif (Monsoon)',
    waterNeed: 'High',
  },
  {
    id: 'corn',
    name: 'Corn',
    icon: '🌽',
    description:
      'Also known as maize, corn is a versatile grain used for food, feed, and industrial products. Thrives in warm seasons.',
    season: 'Spring to Summer',
    waterNeed: 'Moderate',
  },
  {
    id: 'wheat',
    name: 'Wheat',
    icon: '🌾',
    description:
      'A cool-season cereal crop and major source of flour. Requires well-drained soil and moderate rainfall.',
    season: 'Rabi (Winter)',
    waterNeed: 'Moderate',
  },
  {
    id: 'tomato',
    name: 'Tomato',
    icon: '🍅',
    description:
      'A popular vegetable crop rich in vitamins. Needs sunny conditions, regular watering, and support structures.',
    season: 'Year-round (region dependent)',
    waterNeed: 'Moderate to High',
  },
  {
    id: 'cotton',
    name: 'Cotton',
    icon: '☁️',
    description:
      'A fiber crop grown for textile production. Requires long frost-free periods and adequate moisture.',
    season: 'Kharif',
    waterNeed: 'Moderate',
  },
  {
    id: 'soybean',
    name: 'Soybean',
    icon: '🫘',
    description:
      'A protein-rich legume crop that improves soil nitrogen. Grows well in warm climates with adequate moisture.',
    season: 'Kharif / Summer',
    waterNeed: 'Moderate',
  },
];

export const ACTIVITY_CATEGORIES = [
  'Planting',
  'Watering',
  'Fertilizing',
  'Pesticide Application',
  'Harvesting',
  'Observation',
];

export const STORAGE_KEYS = {
  USER: 'agriguide_user',
  SELECTED_CROP: 'agriguide_selected_crop',
  CHAT_HISTORY: 'agriguide_chat_history',
  CHAT_STATS: 'agriguide_chat_stats',
  JOURNAL: 'agriguide_journal',
};
