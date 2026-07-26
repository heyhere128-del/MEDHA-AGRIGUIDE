export const KNOWLEDGE_BASE = [
  {
    id: 'soil-prep-general',
    topics: ['soil preparation', 'planting'],
    keywords: ['soil', 'prepare', 'preparation', 'till', 'plow', 'plough', 'bed', 'loosen'],
    crops: ['all'],
    answer:
      'Start by clearing weeds and crop residue. Loosen the top 15–20 cm of soil and add well-decomposed compost or farmyard manure. Test pH if possible — most crops prefer 6.0–7.0. Level the field for even water distribution and allow soil to settle for 5–7 days before planting.',
    source: 'Local Agricultural Extension Manual — Soil Management Chapter',
    confidence: 0.92,
    riskLevel: 'low',
  },
  {
    id: 'soil-prep-rice',
    topics: ['soil preparation'],
    keywords: ['rice', 'paddy', 'flooded', 'puddling'],
    crops: ['rice'],
    answer:
      'For rice, puddle the soil by flooding and tilling until a soft mud layer forms. This reduces water seepage and helps seedlings establish. Maintain 5–10 cm standing water during early growth stages.',
    source: 'Regional Rice Cultivation Guide',
    confidence: 0.94,
    riskLevel: 'low',
  },
  {
    id: 'planting-general',
    topics: ['planting'],
    keywords: ['plant', 'planting', 'seed', 'sow', 'sowing', 'transplant', 'spacing', 'germination'],
    crops: ['all'],
    answer:
      'Use certified seeds from a trusted source. Follow recommended row spacing for your crop. Plant at the correct depth — generally 2–3 times the seed diameter. Water lightly after sowing and protect seedlings from birds and pests during emergence.',
    source: 'Seed Planting Best Practices Handbook',
    confidence: 0.91,
    riskLevel: 'low',
  },
  {
    id: 'planting-corn',
    topics: ['planting'],
    keywords: ['corn', 'maize'],
    crops: ['corn'],
    answer:
      'Plant corn when soil temperature reaches at least 10°C (50°F). Space rows 75–90 cm apart with 20–25 cm between plants. Plant 3–5 cm deep in moist soil. Consider planting in blocks rather than single rows for better pollination.',
    source: 'Corn Production Guide — Extension Service',
    confidence: 0.93,
    riskLevel: 'low',
  },
  {
    id: 'planting-tomato',
    topics: ['planting'],
    keywords: ['tomato'],
    crops: ['tomato'],
    answer:
      'Transplant tomato seedlings when they have 4–6 true leaves. Space plants 45–60 cm apart with 90 cm between rows. Bury stems slightly deeper to encourage root development. Provide stakes or cages for support.',
    source: 'Vegetable Gardening Manual — Tomato Section',
    confidence: 0.9,
    riskLevel: 'low',
  },
  {
    id: 'irrigation-general',
    topics: ['irrigation'],
    keywords: ['water', 'irrigate', 'irrigation', 'watering', 'drip', 'sprinkler', 'moisture', 'dry'],
    crops: ['all'],
    answer:
      'Water deeply but less frequently to encourage deep root growth. Early morning is the best time to irrigate, reducing evaporation and fungal disease risk. Use drip irrigation where possible to save water. Monitor soil moisture — avoid both waterlogging and prolonged dry periods.',
    source: 'Efficient Irrigation Practices Guide',
    confidence: 0.9,
    riskLevel: 'low',
  },
  {
    id: 'irrigation-rice',
    topics: ['irrigation'],
    keywords: ['rice', 'paddy', 'flood'],
    crops: ['rice'],
    answer:
      'Maintain shallow flooding (5–10 cm) during vegetative growth. Reduce water before flowering, then maintain intermittent irrigation. Drain fields 2 weeks before harvest for easier access and grain drying.',
    source: 'Rice Water Management Protocol',
    confidence: 0.95,
    riskLevel: 'low',
  },
  {
    id: 'fertilizer-general',
    topics: ['fertilizer use'],
    keywords: ['fertilizer', 'fertiliser', 'nutrient', 'nitrogen', 'phosphorus', 'potassium', 'npk', 'manure', 'compost'],
    crops: ['all'],
    answer:
      'Apply fertilizer based on soil test results when available. Split nitrogen applications — apply half at planting and half during active growth. Use organic compost to improve long-term soil health. Avoid over-fertilizing, which can burn roots and pollute waterways.',
    source: 'Nutrient Management for Small Farms',
    confidence: 0.89,
    riskLevel: 'medium',
  },
  {
    id: 'fertilizer-wheat',
    topics: ['fertilizer use'],
    keywords: ['wheat'],
    crops: ['wheat'],
    answer:
      'Apply basal phosphorus and potassium at sowing. Top-dress nitrogen in two splits: at crown root initiation and during stem elongation. Typical recommendation is 120:60:40 kg/ha NPK, adjusted based on soil fertility.',
    source: 'Wheat Nutrient Schedule — State Agriculture Dept.',
    confidence: 0.88,
    riskLevel: 'medium',
  },
  {
    id: 'pest-prevention',
    topics: ['pest prevention'],
    keywords: ['pest', 'insect', 'bug', 'prevent', 'prevention', 'natural', 'organic', 'neem', 'companion'],
    crops: ['all'],
    answer:
      'Practice crop rotation and remove crop residue after harvest. Use companion planting (e.g., marigolds near vegetables) to deter pests. Inspect plants weekly for early signs of infestation. Neem oil spray can control many soft-bodied insects. Encourage beneficial insects like ladybugs.',
    source: 'Integrated Pest Management Handbook',
    confidence: 0.91,
    riskLevel: 'low',
  },
  {
    id: 'pest-cotton',
    topics: ['pest prevention'],
    keywords: ['cotton', 'bollworm', 'aphid'],
    crops: ['cotton'],
    answer:
      'Monitor cotton fields twice weekly for bollworms and aphids. Install pheromone traps for early detection. Use Bt-based biopesticides as a first response. Maintain refuge areas with non-Bt cotton to prevent pest resistance.',
    source: 'Cotton IPM Field Guide',
    confidence: 0.87,
    riskLevel: 'medium',
  },
  {
    id: 'disease-general',
    topics: ['crop diseases'],
    keywords: ['disease', 'fungus', 'fungal', 'blight', 'rust', 'mildew', 'rot', 'wilt', 'spot', 'symptom'],
    crops: ['all'],
    answer:
      'Common disease signs include yellowing leaves, spots, wilting, and mold. Improve air circulation by proper spacing. Avoid overhead watering late in the day. Remove and destroy infected plant parts. Rotate crops to break disease cycles. For persistent or severe infections, consult a local agricultural specialist.',
    source: 'Crop Disease Identification Manual',
    confidence: 0.86,
    riskLevel: 'high',
  },
  {
    id: 'disease-tomato',
    topics: ['crop diseases'],
    keywords: ['tomato', 'blight', 'early blight', 'late blight'],
    crops: ['tomato'],
    answer:
      'Tomatoes are prone to early and late blight. Look for dark concentric spots on lower leaves (early blight) or water-soaked lesions (late blight). Mulch around plants, avoid wetting foliage, and prune lower leaves for airflow. Severe blight outbreaks require expert diagnosis — contact your extension officer.',
    source: 'Tomato Disease Management Bulletin',
    confidence: 0.84,
    riskLevel: 'high',
  },
  {
    id: 'harvest-general',
    topics: ['harvesting'],
    keywords: ['harvest', 'harvesting', 'pick', 'reap', 'mature', 'ripe', 'yield'],
    crops: ['all'],
    answer:
      'Harvest when crops reach physiological maturity — color, firmness, and moisture content are key indicators. Harvest in cool morning hours to preserve quality. Use clean, sharp tools to avoid damage. Handle produce gently to minimize bruising and post-harvest losses.',
    source: 'Post-Harvest Handling Guide',
    confidence: 0.93,
    riskLevel: 'low',
  },
  {
    id: 'harvest-rice',
    topics: ['harvesting'],
    keywords: ['rice'],
    crops: ['rice'],
    answer:
      'Harvest rice when 80–85% of grains turn golden yellow. Cut panicles with a sickle or use a combine if available. Dry grains to 14% moisture before storage. Timely harvest prevents shattering losses and quality degradation.',
    source: 'Rice Harvest Timing Chart',
    confidence: 0.94,
    riskLevel: 'low',
  },
  {
    id: 'storage-general',
    topics: ['storage'],
    keywords: ['store', 'storage', 'warehouse', 'silo', 'preserve', 'dry', 'moisture', 'shelf'],
    crops: ['all'],
    answer:
      'Dry grains to safe moisture levels (12–14% for cereals) before storage. Use clean, dry containers or bins. Protect from rodents with sealed storage and traps. Monitor stored produce monthly for mold, insects, and temperature changes. Good ventilation prevents moisture buildup.',
    source: 'Farm Storage and Preservation Manual',
    confidence: 0.92,
    riskLevel: 'low',
  },
  {
    id: 'planning-general',
    topics: ['general crop planning'],
    keywords: ['plan', 'planning', 'rotation', 'schedule', 'season', 'calendar', 'next season', 'crop plan'],
    crops: ['all'],
    answer:
      'Plan your farm calendar based on local climate and market demand. Rotate crops to maintain soil fertility and reduce pest buildup. Keep records of planting dates, inputs used, and yields. Review past seasons to improve decisions. Diversify with 2–3 compatible crops to spread risk.',
    source: 'Seasonal Farm Planning Workbook',
    confidence: 0.9,
    riskLevel: 'low',
  },
  {
    id: 'planning-soybean',
    topics: ['general crop planning'],
    keywords: ['soybean', 'soy', 'legume', 'rotation'],
    crops: ['soybean'],
    answer:
      'Soybean fits well in rotation after cereals — it fixes nitrogen in the soil. Plan planting after last frost when soil reaches 16°C. Follow soybean with a cereal crop to utilize the nitrogen benefit. Track inoculant usage for best nodulation results.',
    source: 'Legume Rotation Planning Guide',
    confidence: 0.89,
    riskLevel: 'low',
  },
];

export const HIGH_RISK_KEYWORDS = [
  'poison',
  'toxic',
  'chemical burn',
  'emergency',
  'severe infection',
  'dying',
  'dead plants',
  'pesticide overdose',
  'herbicide',
  'livestock sick',
  'human health',
  'eaten',
  'contamination',
];

export const UNSUPPORTED_MESSAGE =
  'I could not find specific information about that in our local knowledge base. Try asking about soil preparation, planting, irrigation, fertilizer, pests, diseases, harvesting, storage, or crop planning. You can also consult your local agricultural extension office for specialized guidance.';

export const HIGH_RISK_MESSAGE =
  'This question may involve a high-risk situation that requires immediate attention from a trained local agricultural specialist or extension officer. Please contact your nearest agriculture department or certified agronomist for professional guidance. Do not rely solely on AI advice for urgent farm health or safety issues.';

export const AI_DISCLAIMER =
  'AI-generated information is for educational purposes only. Always confirm recommendations with local agricultural experts before applying them to your farm.';
