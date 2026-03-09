// Surf spots data with Brazilian beaches
export interface SurfSpot {
  id: string;
  name: string;
  location: string;
  state: string;
  image: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  description: string;
  bestWind: string;
  bestSwell: string;
  coordinates: { lat: number; lng: number };
}

export interface ForecastData {
  date: string;
  time: string;
  waveHeight: number; // meters
  wavePeriod: number; // seconds
  waveDirection: number; // degrees
  windSpeed: number; // km/h
  windDirection: number; // degrees
  swellHeight: number; // meters
  swellDirection: number; // degrees
  tide: 'low' | 'mid' | 'high';
  tideHeight: number; // meters
  waterTemp: number; // celsius
}

export interface SpotForecast {
  spotId: string;
  forecasts: ForecastData[];
}

export interface AIRecommendation {
  spotId: string;
  score: number;
  rank: number;
  reasons: string[];
  bestTime: string;
  conditions: {
    waveQuality: number;
    windCondition: number;
    overall: number;
  };
}

// Surf spots across Brazilian coast
export const surfSpots: SurfSpot[] = [
  {
    id: 'SP001',
    name: 'Praia de Maresias',
    location: 'São Sebastião',
    state: 'SP',
    image: 'https://images.unsplash.com/photo-1502680390469-be75c86b636f?w=800&h=500&fit=crop',
    difficulty: 'intermediate',
    description: 'Uma das praias mais famosas do litoral paulista, conhecida por suas ondas consistentes e tubulares.',
    bestWind: 'Oeste/Sudoeste',
    bestSwell: 'Sul/Sudeste',
    coordinates: { lat: -23.7892, lng: -45.5561 },
  },
  {
    id: 'SP002',
    name: 'Praia de Itamambuca',
    location: 'Ubatuba',
    state: 'SP',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&h=500&fit=crop',
    difficulty: 'advanced',
    description: 'Praia extensa com ondas fortes e consistentes, sede de competições profissionais.',
    bestWind: 'Norte/Noroeste',
    bestSwell: 'Sul',
    coordinates: { lat: -23.4089, lng: -44.9567 },
  },
  {
    id: 'RJ001',
    name: 'Praia de Itacoatiara',
    location: 'Niterói',
    state: 'RJ',
    image: 'https://images.unsplash.com/photo-1505459668311-8dfac7952bf0?w=800&h=500&fit=crop',
    difficulty: 'advanced',
    description: 'Conhecida como o "Havaí brasileiro", oferece ondas potentes e tubulares.',
    bestWind: 'Norte',
    bestSwell: 'Sul/Sudeste',
    coordinates: { lat: -22.9756, lng: -43.0278 },
  },
  {
    id: 'RJ002',
    name: 'Prainha',
    location: 'Rio de Janeiro',
    state: 'RJ',
    image: 'https://images.unsplash.com/photo-1509914398892-963f53e6e2f1?w=800&h=500&fit=crop',
    difficulty: 'intermediate',
    description: 'Praia reservada entre montanhas, com ondas de qualidade e ambiente preservado.',
    bestWind: 'Leste',
    bestSwell: 'Sul/Sudoeste',
    coordinates: { lat: -23.0408, lng: -43.5061 },
  },
  {
    id: 'SC001',
    name: 'Praia da Joaquina',
    location: 'Florianópolis',
    state: 'SC',
    image: 'https://images.unsplash.com/photo-1476673160081-cf065f1c7d12?w=800&h=500&fit=crop',
    difficulty: 'intermediate',
    description: 'Pico clássico com ondas consistentes e infraestrutura completa para surfistas.',
    bestWind: 'Norte/Noroeste',
    bestSwell: 'Leste/Sudeste',
    coordinates: { lat: -27.6306, lng: -48.4467 },
  },
  {
    id: 'SC002',
    name: 'Praia do Rosa',
    location: 'Imbituba',
    state: 'SC',
    image: 'https://images.unsplash.com/photo-1484291470158-b8f8d608850d?w=800&h=500&fit=crop',
    difficulty: 'beginner',
    description: 'Baía protegida com ondas suaves, ideal para iniciantes e longboard.',
    bestWind: 'Sul',
    bestSwell: 'Leste',
    coordinates: { lat: -28.1167, lng: -48.6333 },
  },
  {
    id: 'SC003',
    name: 'Praia do Silveira',
    location: 'Garopaba',
    state: 'SC',
    image: 'https://images.unsplash.com/photo-1520116468816-95b69f847357?w=800&h=500&fit=crop',
    difficulty: 'advanced',
    description: 'Point break de direita com ondas longas e potentes, para surfistas experientes.',
    bestWind: 'Oeste/Noroeste',
    bestSwell: 'Sul',
    coordinates: { lat: -28.0478, lng: -48.6272 },
  },
  {
    id: 'RJ003',
    name: 'Praia do Arpoador',
    location: 'Rio de Janeiro',
    state: 'RJ',
    image: 'https://images.unsplash.com/photo-1519046904884-53103b34b206?w=800&h=500&fit=crop',
    difficulty: 'beginner',
    description: 'Pico urbano clássico com ondas suaves, perfeito para iniciantes.',
    bestWind: 'Norte',
    bestSwell: 'Sul/Sudoeste',
    coordinates: { lat: -22.9883, lng: -43.1928 },
  },
];

// Generate 7-day forecast for each spot
function generateForecast(spotId: string): ForecastData[] {
  const forecasts: ForecastData[] = [];
  const spot = surfSpots.find(s => s.id === spotId);
  const isAdvanced = spot?.difficulty === 'advanced';
  const isBeginner = spot?.difficulty === 'beginner';

  for (let day = 0; day < 7; day++) {
    const date = new Date();
    date.setDate(date.getDate() + day);
    const dateStr = date.toISOString().split('T')[0];

    // Generate 4 time slots per day
    const times = ['06:00', '10:00', '14:00', '18:00'];

    for (const time of times) {
      // Randomize conditions with some patterns
      const baseWaveHeight = isBeginner ? 0.8 : isAdvanced ? 2.0 : 1.3;
      const waveVariation = Math.random() * 1.2 - 0.3;

      forecasts.push({
        date: dateStr,
        time,
        waveHeight: Math.max(0.3, baseWaveHeight + waveVariation + (day === 2 || day === 3 ? 0.5 : 0)),
        wavePeriod: 8 + Math.floor(Math.random() * 8),
        waveDirection: 150 + Math.floor(Math.random() * 60), // South/Southeast
        windSpeed: 10 + Math.floor(Math.random() * 20),
        windDirection: time === '06:00' ? 270 : 90 + Math.floor(Math.random() * 90), // Offshore morning, onshore afternoon
        swellHeight: Math.max(0.5, baseWaveHeight + waveVariation * 0.8),
        swellDirection: 180 + Math.floor(Math.random() * 45),
        tide: day % 3 === 0 ? 'low' : day % 3 === 1 ? 'mid' : 'high',
        tideHeight: day % 3 === 0 ? 0.3 : day % 3 === 1 ? 1.0 : 1.7,
        waterTemp: 22 + Math.floor(Math.random() * 4),
      });
    }
  }

  return forecasts;
}

// Generate forecasts for all spots
export const spotForecasts: SpotForecast[] = surfSpots.map(spot => ({
  spotId: spot.id,
  forecasts: generateForecast(spot.id),
}));

// AI Recommendation Algorithm
export function getAIRecommendations(
  date: string,
  timeOfDay: 'morning' | 'midday' | 'afternoon' | 'any',
  userSkillLevel: 'beginner' | 'intermediate' | 'advanced'
): AIRecommendation[] {
  const timeMap = {
    morning: '06:00',
    midday: '10:00',
    afternoon: '14:00',
    any: null,
  };

  const targetTime = timeMap[timeOfDay];

  const recommendations: AIRecommendation[] = surfSpots.map(spot => {
    const spotForecast = spotForecasts.find(sf => sf.spotId === spot.id);
    if (!spotForecast) {
      return {
        spotId: spot.id,
        score: 0,
        rank: 0,
        reasons: [],
        bestTime: '',
        conditions: { waveQuality: 0, windCondition: 0, overall: 0 },
      };
    }

    // Filter forecasts for the selected date and time
    let relevantForecasts = spotForecast.forecasts.filter(f => f.date === date);
    if (targetTime) {
      relevantForecasts = relevantForecasts.filter(f => f.time === targetTime);
    }

    if (relevantForecasts.length === 0) {
      return {
        spotId: spot.id,
        score: 0,
        rank: 0,
        reasons: [],
        bestTime: '',
        conditions: { waveQuality: 0, windCondition: 0, overall: 0 },
      };
    }

    // Find best forecast
    let bestForecast = relevantForecasts[0];
    let highestScore = 0;

    for (const forecast of relevantForecasts) {
      const score = calculateConditionScore(forecast, spot, userSkillLevel);
      if (score > highestScore) {
        highestScore = score;
        bestForecast = forecast;
      }
    }

    const conditions = getConditionScores(bestForecast, spot, userSkillLevel);
    const reasons = generateReasons(bestForecast, spot, userSkillLevel, conditions);

    return {
      spotId: spot.id,
      score: highestScore,
      rank: 0,
      reasons,
      bestTime: bestForecast.time,
      conditions,
    };
  });

  // Sort by score and assign ranks
  recommendations.sort((a, b) => b.score - a.score);
  recommendations.forEach((rec, index) => {
    rec.rank = index + 1;
  });

  return recommendations.slice(0, 5); // Return top 5
}

function calculateConditionScore(
  forecast: ForecastData,
  spot: SurfSpot,
  userSkillLevel: 'beginner' | 'intermediate' | 'advanced'
): number {
  let score = 0;

  // Wave height scoring based on skill level
  const idealWaveHeight = {
    beginner: { min: 0.5, max: 1.0, optimal: 0.7 },
    intermediate: { min: 0.8, max: 2.0, optimal: 1.3 },
    advanced: { min: 1.5, max: 3.5, optimal: 2.5 },
  };

  const wavePrefs = idealWaveHeight[userSkillLevel];
  if (forecast.waveHeight >= wavePrefs.min && forecast.waveHeight <= wavePrefs.max) {
    const distanceFromOptimal = Math.abs(forecast.waveHeight - wavePrefs.optimal);
    score += Math.max(0, 30 - distanceFromOptimal * 20);
  }

  // Wave period (longer = better)
  if (forecast.wavePeriod >= 10) {
    score += 20;
  } else if (forecast.wavePeriod >= 8) {
    score += 15;
  } else {
    score += 5;
  }

  // Wind conditions (offshore = best, light = good)
  const windDiff = Math.abs(forecast.windDirection - forecast.waveDirection);
  if (windDiff > 90 && windDiff < 270) {
    // Offshore wind
    score += 25;
  } else if (forecast.windSpeed < 15) {
    // Light onshore is okay
    score += 15;
  } else {
    score += 5;
  }

  // Wind speed (lighter = better for most conditions)
  if (forecast.windSpeed < 10) {
    score += 15;
  } else if (forecast.windSpeed < 20) {
    score += 10;
  } else {
    score += 0;
  }

  // Difficulty match
  if (spot.difficulty === userSkillLevel) {
    score += 10;
  } else if (
    (spot.difficulty === 'intermediate' && userSkillLevel === 'advanced') ||
    (spot.difficulty === 'beginner' && userSkillLevel === 'intermediate')
  ) {
    score += 5;
  }

  return Math.min(100, Math.max(0, score));
}

function getConditionScores(
  forecast: ForecastData,
  spot: SurfSpot,
  userSkillLevel: 'beginner' | 'intermediate' | 'advanced'
): { waveQuality: number; windCondition: number; overall: number } {
  // Wave quality based on height, period, and swell
  let waveQuality = 0;
  if (forecast.wavePeriod >= 12) waveQuality += 40;
  else if (forecast.wavePeriod >= 8) waveQuality += 25;

  if (forecast.waveHeight >= 1.0 && forecast.waveHeight <= 2.5) waveQuality += 40;
  else if (forecast.waveHeight >= 0.5) waveQuality += 25;

  if (forecast.swellHeight >= 1.0) waveQuality += 20;

  // Wind condition
  let windCondition = 0;
  const windDiff = Math.abs(forecast.windDirection - forecast.waveDirection);
  if (windDiff > 90 && windDiff < 270) windCondition += 50;
  else windCondition += 20;

  if (forecast.windSpeed < 10) windCondition += 50;
  else if (forecast.windSpeed < 20) windCondition += 30;

  const overall = Math.round((waveQuality + windCondition) / 2);

  return {
    waveQuality: Math.min(100, waveQuality),
    windCondition: Math.min(100, windCondition),
    overall: Math.min(100, overall),
  };
}

function generateReasons(
  forecast: ForecastData,
  spot: SurfSpot,
  userSkillLevel: 'beginner' | 'intermediate' | 'advanced',
  conditions: { waveQuality: number; windCondition: number; overall: number }
): string[] {
  const reasons: string[] = [];

  // Wave reasons
  if (forecast.waveHeight >= 1.0 && forecast.waveHeight <= 2.0) {
    reasons.push(`Ondas de ${forecast.waveHeight.toFixed(1)}m ideais para seu nível`);
  } else if (forecast.waveHeight >= 2.0) {
    reasons.push(`Ondas de ${forecast.waveHeight.toFixed(1)}m para sessão desafiadora`);
  } else {
    reasons.push(`Ondas de ${forecast.waveHeight.toFixed(1)}m - condições suaves`);
  }

  // Period reasons
  if (forecast.wavePeriod >= 12) {
    reasons.push(`Período longo de ${forecast.wavePeriod}s - ondas de qualidade`);
  } else if (forecast.wavePeriod >= 8) {
    reasons.push(`Período de ${forecast.wavePeriod}s - boas ondas`);
  }

  // Wind reasons
  const windDiff = Math.abs(forecast.windDirection - forecast.waveDirection);
  if (windDiff > 90 && windDiff < 270) {
    reasons.push('Vento terral (offshore) - condições limpas');
  } else if (forecast.windSpeed < 15) {
    reasons.push('Vento fraco - condições favoráveis');
  }

  // Spot match
  if (spot.difficulty === userSkillLevel) {
    reasons.push(`Pico ideal para nível ${userSkillLevel === 'beginner' ? 'iniciante' : userSkillLevel === 'intermediate' ? 'intermediário' : 'avançado'}`);
  }

  return reasons.slice(0, 4);
}

// Get current conditions for a spot
export function getCurrentConditions(spotId: string): ForecastData | null {
  const spotForecast = spotForecasts.find(sf => sf.spotId === spotId);
  if (!spotForecast || spotForecast.forecasts.length === 0) return null;

  const now = new Date();
  const today = now.toISOString().split('T')[0];
  const currentHour = now.getHours();

  let targetTime = '06:00';
  if (currentHour >= 16) targetTime = '18:00';
  else if (currentHour >= 12) targetTime = '14:00';
  else if (currentHour >= 8) targetTime = '10:00';

  return spotForecast.forecasts.find(f => f.date === today && f.time === targetTime) || spotForecast.forecasts[0];
}

// Get direction name from degrees
export function getDirectionName(degrees: number): string {
  const directions = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  const index = Math.round(degrees / 45) % 8;
  return directions[index];
}

// Get quality label from score
export function getQualityLabel(score: number): { label: string; color: string } {
  if (score >= 80) return { label: 'Excelente', color: 'text-green-600' };
  if (score >= 60) return { label: 'Bom', color: 'text-cyan-600' };
  if (score >= 40) return { label: 'Regular', color: 'text-amber-600' };
  return { label: 'Fraco', color: 'text-slate-500' };
}
