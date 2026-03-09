'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  SparklesIcon,
  CalendarIcon,
  ClockIcon,
  WaveIcon,
  WindIcon,
  LocationIcon,
  ArrowRightIcon,
  CheckCircleIcon,
} from '@/components/Icons';
import { useUser } from '@/context/UserContext';
import {
  surfSpots,
  getAIRecommendations,
  getCurrentConditions,
  getDirectionName,
  getQualityLabel,
  type AIRecommendation,
} from '@/lib/data';

export default function RecomendacaoPage() {
  const { preferences } = useUser();
  const [selectedDate, setSelectedDate] = useState(() => new Date().toISOString().split('T')[0]);
  const [selectedTime, setSelectedTime] = useState<'morning' | 'midday' | 'afternoon' | 'any'>('any');
  const [recommendations, setRecommendations] = useState<AIRecommendation[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  const dates = Array.from({ length: 7 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() + i);
    return {
      value: date.toISOString().split('T')[0],
      label: i === 0 ? 'Hoje' : i === 1 ? 'Amanhã' : date.toLocaleDateString('pt-BR', { weekday: 'short', day: 'numeric' }),
    };
  });

  const timeSlots = [
    { value: 'morning' as const, label: 'Manhã', time: '06:00 - 10:00' },
    { value: 'midday' as const, label: 'Meio-dia', time: '10:00 - 14:00' },
    { value: 'afternoon' as const, label: 'Tarde', time: '14:00 - 18:00' },
    { value: 'any' as const, label: 'Qualquer', time: 'Melhor horário' },
  ];

  const handleSearch = () => {
    setIsLoading(true);
    setHasSearched(true);

    setTimeout(() => {
      const recs = getAIRecommendations(selectedDate, selectedTime, preferences.skillLevel);
      setRecommendations(recs);
      setIsLoading(false);
    }, 1200);
  };

  useEffect(() => {
    // Initial search on page load
    handleSearch();
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 pt-20">
      {/* Header */}
      <section className="bg-gradient-to-r from-cyan-600 to-cyan-700 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md rounded-full px-4 py-2 mb-6">
              <SparklesIcon className="w-5 h-5 text-amber-400" />
              <span className="text-white/90 text-sm font-medium">Inteligência Artificial</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
              Recomendação de Surf
            </h1>
            <p className="text-cyan-100 max-w-2xl mx-auto">
              Selecione a data e horário desejado para receber recomendações personalizadas
              baseadas nas condições previstas e no seu nível de surf.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Search Panel */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-2xl shadow-xl p-6"
        >
          <div className="grid md:grid-cols-3 gap-6">
            {/* Date Selection */}
            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-slate-700 mb-3">
                <CalendarIcon className="w-4 h-4" />
                Data
              </label>
              <div className="flex flex-wrap gap-2">
                {dates.map((date) => (
                  <button
                    key={date.value}
                    onClick={() => setSelectedDate(date.value)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      selectedDate === date.value
                        ? 'bg-cyan-600 text-white'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {date.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Time Selection */}
            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-slate-700 mb-3">
                <ClockIcon className="w-4 h-4" />
                Horário
              </label>
              <div className="grid grid-cols-2 gap-2">
                {timeSlots.map((slot) => (
                  <button
                    key={slot.value}
                    onClick={() => setSelectedTime(slot.value)}
                    className={`px-3 py-2 rounded-lg text-sm transition-colors ${
                      selectedTime === slot.value
                        ? 'bg-cyan-600 text-white'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    <div className="font-medium">{slot.label}</div>
                    <div className={`text-xs ${selectedTime === slot.value ? 'text-cyan-100' : 'text-slate-400'}`}>
                      {slot.time}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Search Button */}
            <div className="flex items-end">
              <button
                onClick={handleSearch}
                disabled={isLoading}
                className="w-full bg-cyan-600 text-white py-4 rounded-xl font-semibold hover:bg-cyan-700 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {isLoading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Analisando...
                  </>
                ) : (
                  <>
                    <SparklesIcon className="w-5 h-5" />
                    Buscar Recomendações
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Current Settings */}
          <div className="mt-6 pt-6 border-t border-slate-100">
            <div className="flex flex-wrap items-center gap-4 text-sm text-slate-600">
              <span>Configurações:</span>
              <span className="inline-flex items-center gap-1 bg-slate-100 px-3 py-1 rounded-full">
                Nível: <strong className="text-cyan-600">
                  {preferences.skillLevel === 'beginner' ? 'Iniciante' : preferences.skillLevel === 'intermediate' ? 'Intermediário' : 'Avançado'}
                </strong>
              </span>
              <Link
                href="/perfil"
                className="text-cyan-600 hover:text-cyan-700 font-medium"
              >
                Alterar nível
              </Link>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Results */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <AnimatePresence mode="wait">
          {isLoading ? (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center py-20"
            >
              <div className="relative">
                <div className="w-20 h-20 border-4 border-cyan-200 rounded-full" />
                <div className="w-20 h-20 border-4 border-cyan-600 border-t-transparent rounded-full animate-spin absolute top-0 left-0" />
                <SparklesIcon className="w-8 h-8 text-cyan-600 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
              </div>
              <p className="text-slate-600 mt-6 text-lg">Analisando condições de surf...</p>
              <p className="text-slate-400 text-sm mt-2">
                Nossa IA está avaliando ondas, vento e maré em cada praia
              </p>
            </motion.div>
          ) : hasSearched && recommendations.length > 0 ? (
            <motion.div
              key="results"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h2 className="text-2xl font-bold text-slate-900">
                    Melhores Praias Recomendadas
                  </h2>
                  <p className="text-slate-600">
                    Para {selectedDate === new Date().toISOString().split('T')[0] ? 'hoje' :
                    new Date(selectedDate + 'T12:00:00').toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' })}
                    {selectedTime !== 'any' && ` - ${timeSlots.find(t => t.value === selectedTime)?.label}`}
                  </p>
                </div>
              </div>

              <div className="space-y-6">
                {recommendations.map((rec, index) => {
                  const spot = surfSpots.find(s => s.id === rec.spotId);
                  if (!spot) return null;
                  const conditions = getCurrentConditions(spot.id);

                  return (
                    <motion.div
                      key={rec.spotId}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="bg-white rounded-2xl shadow-lg overflow-hidden"
                    >
                      <div className="grid lg:grid-cols-3 gap-0">
                        {/* Image */}
                        <div className="relative h-64 lg:h-auto">
                          <Image
                            src={spot.image}
                            alt={spot.name}
                            fill
                            className="object-cover"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent lg:bg-gradient-to-r" />

                          {/* Rank Badge */}
                          <div className="absolute top-4 left-4">
                            <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-bold text-xl ${
                              rec.rank === 1 ? 'bg-amber-400 text-amber-900' :
                              rec.rank === 2 ? 'bg-slate-300 text-slate-700' :
                              rec.rank === 3 ? 'bg-amber-600 text-white' :
                              'bg-slate-200 text-slate-600'
                            }`}>
                              #{rec.rank}
                            </div>
                          </div>

                          {/* Mobile Info */}
                          <div className="absolute bottom-4 left-4 right-4 lg:hidden">
                            <h3 className="text-xl font-bold text-white">{spot.name}</h3>
                            <p className="text-white/80 text-sm">{spot.location}, {spot.state}</p>
                          </div>
                        </div>

                        {/* Content */}
                        <div className="lg:col-span-2 p-6">
                          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
                            <div className="hidden lg:block">
                              <div className="flex items-center gap-2 text-slate-500 text-sm mb-1">
                                <LocationIcon className="w-4 h-4" />
                                {spot.location}, {spot.state}
                              </div>
                              <h3 className="text-2xl font-bold text-slate-900">{spot.name}</h3>
                            </div>

                            {/* Score */}
                            <div className="flex items-center gap-3">
                              <div className={`text-right ${getQualityLabel(rec.conditions.overall).color}`}>
                                <div className="text-3xl font-bold">{rec.conditions.overall}</div>
                                <div className="text-sm">{getQualityLabel(rec.conditions.overall).label}</div>
                              </div>
                            </div>
                          </div>

                          {/* Conditions */}
                          {conditions && (
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6">
                              <div className="bg-cyan-50 rounded-xl p-3">
                                <div className="flex items-center gap-1 text-cyan-600 text-sm mb-1">
                                  <WaveIcon className="w-4 h-4" />
                                  Ondas
                                </div>
                                <div className="font-bold text-slate-900">{conditions.waveHeight.toFixed(1)}m</div>
                                <div className="text-xs text-slate-500">{conditions.wavePeriod}s</div>
                              </div>
                              <div className="bg-amber-50 rounded-xl p-3">
                                <div className="flex items-center gap-1 text-amber-600 text-sm mb-1">
                                  <WindIcon className="w-4 h-4" />
                                  Vento
                                </div>
                                <div className="font-bold text-slate-900">{conditions.windSpeed}km/h</div>
                                <div className="text-xs text-slate-500">{getDirectionName(conditions.windDirection)}</div>
                              </div>
                              <div className="bg-slate-100 rounded-xl p-3">
                                <div className="text-slate-600 text-sm mb-1">Maré</div>
                                <div className="font-bold text-slate-900 capitalize">{conditions.tide}</div>
                                <div className="text-xs text-slate-500">{conditions.tideHeight}m</div>
                              </div>
                              <div className="bg-slate-100 rounded-xl p-3">
                                <div className="text-slate-600 text-sm mb-1">Água</div>
                                <div className="font-bold text-slate-900">{conditions.waterTemp}°C</div>
                                <div className="text-xs text-slate-500">Temperatura</div>
                              </div>
                            </div>
                          )}

                          {/* AI Reasons */}
                          <div className="mt-6">
                            <h4 className="text-sm font-semibold text-slate-700 mb-3">
                              Por que recomendamos:
                            </h4>
                            <ul className="space-y-2">
                              {rec.reasons.map((reason, i) => (
                                <li key={i} className="flex items-start gap-2 text-sm text-slate-600">
                                  <CheckCircleIcon className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                                  {reason}
                                </li>
                              ))}
                            </ul>
                          </div>

                          {/* Actions */}
                          <div className="mt-6 flex items-center gap-4">
                            <Link
                              href={`/spots/${spot.id}`}
                              className="inline-flex items-center gap-2 bg-cyan-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-cyan-700 transition-colors"
                            >
                              Ver Detalhes
                              <ArrowRightIcon className="w-4 h-4" />
                            </Link>
                            <span className="text-sm text-slate-500">
                              Melhor horário: <strong className="text-slate-700">{rec.bestTime}</strong>
                            </span>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          ) : hasSearched ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center py-20"
            >
              <WaveIcon className="w-16 h-16 text-slate-300 mx-auto mb-4" />
              <p className="text-slate-500 text-lg">Nenhuma recomendação disponível para esta data.</p>
              <p className="text-slate-400 text-sm mt-2">Tente selecionar outra data ou horário.</p>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </section>
    </div>
  );
}
