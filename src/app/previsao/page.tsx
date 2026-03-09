'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import {
  WaveIcon,
  WindIcon,
  TideIcon,
  ChartIcon,
  CalendarIcon,
  DirectionArrowIcon,
  ThermometerIcon,
} from '@/components/Icons';
import {
  surfSpots,
  spotForecasts,
  getDirectionName,
  type ForecastData,
} from '@/lib/data';

export default function PrevisaoPage() {
  const [selectedSpotId, setSelectedSpotId] = useState(surfSpots[0].id);
  const [selectedDay, setSelectedDay] = useState(0);

  const selectedSpot = surfSpots.find(s => s.id === selectedSpotId);
  const spotForecast = spotForecasts.find(sf => sf.spotId === selectedSpotId);

  // Get unique dates from forecasts
  const dates = spotForecast?.forecasts
    .map(f => f.date)
    .filter((date, index, self) => self.indexOf(date) === index)
    .slice(0, 7) || [];

  const selectedDate = dates[selectedDay];
  const dayForecasts = spotForecast?.forecasts.filter(f => f.date === selectedDate) || [];

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr + 'T12:00:00');
    const today = new Date();
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);

    if (dateStr === today.toISOString().split('T')[0]) return 'Hoje';
    if (dateStr === tomorrow.toISOString().split('T')[0]) return 'Amanhã';
    return date.toLocaleDateString('pt-BR', { weekday: 'short', day: 'numeric' });
  };

  const getWaveQuality = (forecast: ForecastData) => {
    let score = 0;
    if (forecast.wavePeriod >= 10) score += 2;
    else if (forecast.wavePeriod >= 8) score += 1;

    const windDiff = Math.abs(forecast.windDirection - forecast.waveDirection);
    if (windDiff > 90 && windDiff < 270) score += 2;
    else if (forecast.windSpeed < 15) score += 1;

    if (score >= 3) return { label: 'Bom', color: 'bg-green-500' };
    if (score >= 2) return { label: 'Regular', color: 'bg-amber-500' };
    return { label: 'Fraco', color: 'bg-slate-400' };
  };

  return (
    <div className="min-h-screen bg-slate-50 pt-20">
      {/* Header */}
      <section className="bg-gradient-to-r from-slate-800 to-slate-900 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md rounded-full px-4 py-2 mb-6">
              <ChartIcon className="w-5 h-5 text-cyan-400" />
              <span className="text-white/90 text-sm font-medium">Previsão Detalhada</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
              Previsão de Ondas
            </h1>
            <p className="text-slate-300 max-w-2xl mx-auto">
              Acompanhe a previsão de ondas, vento e maré para os próximos 7 dias
              em cada praia cadastrada.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Spot Selector */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-2xl shadow-xl p-6"
        >
          <label className="block text-sm font-medium text-slate-700 mb-3">
            Selecione a praia
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
            {surfSpots.map((spot) => (
              <button
                key={spot.id}
                onClick={() => setSelectedSpotId(spot.id)}
                className={`relative rounded-xl overflow-hidden transition-all ${
                  selectedSpotId === spot.id
                    ? 'ring-2 ring-cyan-600 ring-offset-2'
                    : 'hover:ring-2 hover:ring-slate-200'
                }`}
              >
                <Image
                  src={spot.image}
                  alt={spot.name}
                  width={200}
                  height={100}
                  className="w-full h-20 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-2">
                  <p className="text-white text-xs font-medium truncate">{spot.name}</p>
                </div>
              </button>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Selected Spot Info */}
      {selectedSpot && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            key={selectedSpotId}
            className="bg-white rounded-2xl shadow-lg overflow-hidden"
          >
            <div className="grid lg:grid-cols-3">
              <div className="relative h-64 lg:h-auto">
                <Image
                  src={selectedSpot.image}
                  alt={selectedSpot.name}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <h2 className="text-2xl font-bold text-white mb-1">{selectedSpot.name}</h2>
                  <p className="text-white/80">{selectedSpot.location}, {selectedSpot.state}</p>
                </div>
              </div>

              <div className="lg:col-span-2 p-6">
                <p className="text-slate-600 mb-4">{selectedSpot.description}</p>
                <div className="grid sm:grid-cols-3 gap-4">
                  <div className="bg-slate-50 rounded-xl p-4">
                    <p className="text-sm text-slate-500 mb-1">Nível</p>
                    <p className="font-semibold text-slate-900 capitalize">
                      {selectedSpot.difficulty === 'beginner' ? 'Iniciante' :
                       selectedSpot.difficulty === 'intermediate' ? 'Intermediário' : 'Avançado'}
                    </p>
                  </div>
                  <div className="bg-slate-50 rounded-xl p-4">
                    <p className="text-sm text-slate-500 mb-1">Melhor Vento</p>
                    <p className="font-semibold text-slate-900">{selectedSpot.bestWind}</p>
                  </div>
                  <div className="bg-slate-50 rounded-xl p-4">
                    <p className="text-sm text-slate-500 mb-1">Melhor Swell</p>
                    <p className="font-semibold text-slate-900">{selectedSpot.bestSwell}</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </section>
      )}

      {/* Day Selector */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-4">
        <div className="flex items-center gap-2 overflow-x-auto pb-2">
          <CalendarIcon className="w-5 h-5 text-slate-400 flex-shrink-0" />
          {dates.map((date, index) => (
            <button
              key={date}
              onClick={() => setSelectedDay(index)}
              className={`flex-shrink-0 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                selectedDay === index
                  ? 'bg-cyan-600 text-white'
                  : 'bg-white text-slate-600 hover:bg-slate-50 shadow-sm'
              }`}
            >
              {formatDate(date)}
            </button>
          ))}
        </div>
      </section>

      {/* Forecast Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          key={`${selectedSpotId}-${selectedDay}`}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {dayForecasts.map((forecast, index) => {
            const quality = getWaveQuality(forecast);
            return (
              <motion.div
                key={forecast.time}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl shadow-lg p-6"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="text-lg font-bold text-slate-900">{forecast.time}</span>
                  <span className={`${quality.color} text-white text-xs px-3 py-1 rounded-full font-medium`}>
                    {quality.label}
                  </span>
                </div>

                {/* Wave */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between py-3 border-b border-slate-100">
                    <div className="flex items-center gap-2 text-cyan-600">
                      <WaveIcon className="w-5 h-5" />
                      <span className="text-sm font-medium">Ondas</span>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-slate-900">{forecast.waveHeight.toFixed(1)}m</p>
                      <p className="text-xs text-slate-500">
                        {forecast.wavePeriod}s • {getDirectionName(forecast.waveDirection)}
                      </p>
                    </div>
                  </div>

                  {/* Wind */}
                  <div className="flex items-center justify-between py-3 border-b border-slate-100">
                    <div className="flex items-center gap-2 text-amber-600">
                      <WindIcon className="w-5 h-5" />
                      <span className="text-sm font-medium">Vento</span>
                    </div>
                    <div className="text-right flex items-center gap-2">
                      <div>
                        <p className="text-lg font-bold text-slate-900">{forecast.windSpeed}km/h</p>
                        <p className="text-xs text-slate-500">{getDirectionName(forecast.windDirection)}</p>
                      </div>
                      <DirectionArrowIcon className="w-6 h-6 text-slate-400" rotation={forecast.windDirection} />
                    </div>
                  </div>

                  {/* Swell */}
                  <div className="flex items-center justify-between py-3 border-b border-slate-100">
                    <div className="flex items-center gap-2 text-slate-600">
                      <WaveIcon className="w-5 h-5" />
                      <span className="text-sm font-medium">Swell</span>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-slate-900">{forecast.swellHeight.toFixed(1)}m</p>
                      <p className="text-xs text-slate-500">{getDirectionName(forecast.swellDirection)}</p>
                    </div>
                  </div>

                  {/* Tide & Temp */}
                  <div className="grid grid-cols-2 gap-4 pt-2">
                    <div className="text-center bg-slate-50 rounded-lg p-3">
                      <TideIcon className="w-5 h-5 text-slate-500 mx-auto mb-1" />
                      <p className="text-sm font-semibold text-slate-900 capitalize">{forecast.tide}</p>
                      <p className="text-xs text-slate-500">{forecast.tideHeight}m</p>
                    </div>
                    <div className="text-center bg-slate-50 rounded-lg p-3">
                      <ThermometerIcon className="w-5 h-5 text-slate-500 mx-auto mb-1" />
                      <p className="text-sm font-semibold text-slate-900">{forecast.waterTemp}°C</p>
                      <p className="text-xs text-slate-500">Água</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </section>

      {/* Legend */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="font-semibold text-slate-900 mb-4">Legenda de Qualidade</h3>
          <div className="flex flex-wrap gap-6">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-green-500" />
              <span className="text-sm text-slate-600">Bom - Condições favoráveis para surf</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-amber-500" />
              <span className="text-sm text-slate-600">Regular - Condições surfáveis</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-slate-400" />
              <span className="text-sm text-slate-600">Fraco - Condições desfavoráveis</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
