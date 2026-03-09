'use client';

import { useParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  WaveIcon,
  WindIcon,
  TideIcon,
  LocationIcon,
  HeartIcon,
  ArrowRightIcon,
  ChevronRightIcon,
  ThermometerIcon,
  CompassIcon,
  DirectionArrowIcon,
} from '@/components/Icons';
import { useUser } from '@/context/UserContext';
import {
  surfSpots,
  spotForecasts,
  getCurrentConditions,
  getDirectionName,
} from '@/lib/data';

export default function SpotDetailPage() {
  const params = useParams();
  const { isFavorite, toggleFavorite } = useUser();

  const spotId = params.id as string;
  const spot = surfSpots.find(s => s.id === spotId);
  const forecast = spotForecasts.find(sf => sf.spotId === spotId);
  const currentConditions = spot ? getCurrentConditions(spot.id) : null;

  if (!spot) {
    return (
      <div className="min-h-screen bg-slate-50 pt-20 flex items-center justify-center">
        <div className="text-center">
          <WaveIcon className="w-16 h-16 text-slate-300 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-slate-900 mb-2">Praia não encontrada</h1>
          <p className="text-slate-500 mb-6">A praia que você procura não existe ou foi removida.</p>
          <Link
            href="/spots"
            className="inline-flex items-center gap-2 bg-cyan-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-cyan-700 transition-colors"
          >
            Ver todas as praias
          </Link>
        </div>
      </div>
    );
  }

  // Get next 3 days forecasts
  const dates = forecast?.forecasts
    .map(f => f.date)
    .filter((date, index, self) => self.indexOf(date) === index)
    .slice(0, 3) || [];

  const getDifficultyLabel = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner': return 'Iniciante';
      case 'intermediate': return 'Intermediário';
      case 'advanced': return 'Avançado';
      default: return difficulty;
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner': return 'bg-green-100 text-green-700';
      case 'intermediate': return 'bg-amber-100 text-amber-700';
      case 'advanced': return 'bg-red-100 text-red-700';
      default: return 'bg-slate-100 text-slate-700';
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 pt-20">
      {/* Hero Image */}
      <section className="relative h-[50vh] min-h-[400px]">
        <Image
          src={spot.image}
          alt={spot.name}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/30 to-transparent" />

        {/* Breadcrumb */}
        <div className="absolute top-4 left-4 right-4">
          <nav className="flex items-center gap-2 text-white/80 text-sm">
            <Link href="/" className="hover:text-white">Início</Link>
            <ChevronRightIcon className="w-4 h-4" />
            <Link href="/spots" className="hover:text-white">Praias</Link>
            <ChevronRightIcon className="w-4 h-4" />
            <span className="text-white">{spot.name}</span>
          </nav>
        </div>

        {/* Content */}
        <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <span className={`${getDifficultyColor(spot.difficulty)} px-3 py-1 rounded-full text-sm font-medium`}>
                    {getDifficultyLabel(spot.difficulty)}
                  </span>
                  <div className="flex items-center gap-1 text-white/80 text-sm">
                    <LocationIcon className="w-4 h-4" />
                    {spot.location}, {spot.state}
                  </div>
                </div>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
                  {spot.name}
                </h1>
                <p className="text-white/80 max-w-2xl">{spot.description}</p>
              </div>

              <button
                onClick={() => toggleFavorite(spot.id)}
                className="w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-colors flex-shrink-0"
              >
                <HeartIcon
                  className={`w-6 h-6 ${isFavorite(spot.id) ? 'text-rose-500' : 'text-slate-400'}`}
                  filled={isFavorite(spot.id)}
                />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Current Conditions */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl shadow-xl p-6"
        >
          <h2 className="text-xl font-bold text-slate-900 mb-6">Condições Atuais</h2>

          {currentConditions ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
              <div className="bg-cyan-50 rounded-xl p-4">
                <div className="flex items-center gap-2 text-cyan-600 mb-2">
                  <WaveIcon className="w-5 h-5" />
                  <span className="text-sm font-medium">Ondas</span>
                </div>
                <p className="text-2xl font-bold text-slate-900">
                  {currentConditions.waveHeight.toFixed(1)}m
                </p>
                <p className="text-sm text-slate-500">
                  {currentConditions.wavePeriod}s
                </p>
              </div>

              <div className="bg-amber-50 rounded-xl p-4">
                <div className="flex items-center gap-2 text-amber-600 mb-2">
                  <WindIcon className="w-5 h-5" />
                  <span className="text-sm font-medium">Vento</span>
                </div>
                <p className="text-2xl font-bold text-slate-900">
                  {currentConditions.windSpeed}km/h
                </p>
                <p className="text-sm text-slate-500">
                  {getDirectionName(currentConditions.windDirection)}
                </p>
              </div>

              <div className="bg-slate-100 rounded-xl p-4">
                <div className="flex items-center gap-2 text-slate-600 mb-2">
                  <CompassIcon className="w-5 h-5" />
                  <span className="text-sm font-medium">Dir. Onda</span>
                </div>
                <p className="text-2xl font-bold text-slate-900">
                  {getDirectionName(currentConditions.waveDirection)}
                </p>
                <p className="text-sm text-slate-500">
                  {currentConditions.waveDirection}°
                </p>
              </div>

              <div className="bg-slate-100 rounded-xl p-4">
                <div className="flex items-center gap-2 text-slate-600 mb-2">
                  <TideIcon className="w-5 h-5" />
                  <span className="text-sm font-medium">Maré</span>
                </div>
                <p className="text-2xl font-bold text-slate-900 capitalize">
                  {currentConditions.tide}
                </p>
                <p className="text-sm text-slate-500">
                  {currentConditions.tideHeight}m
                </p>
              </div>

              <div className="bg-slate-100 rounded-xl p-4">
                <div className="flex items-center gap-2 text-slate-600 mb-2">
                  <WaveIcon className="w-5 h-5" />
                  <span className="text-sm font-medium">Swell</span>
                </div>
                <p className="text-2xl font-bold text-slate-900">
                  {currentConditions.swellHeight.toFixed(1)}m
                </p>
                <p className="text-sm text-slate-500">
                  {getDirectionName(currentConditions.swellDirection)}
                </p>
              </div>

              <div className="bg-slate-100 rounded-xl p-4">
                <div className="flex items-center gap-2 text-slate-600 mb-2">
                  <ThermometerIcon className="w-5 h-5" />
                  <span className="text-sm font-medium">Água</span>
                </div>
                <p className="text-2xl font-bold text-slate-900">
                  {currentConditions.waterTemp}°C
                </p>
                <p className="text-sm text-slate-500">
                  Temperatura
                </p>
              </div>
            </div>
          ) : (
            <p className="text-slate-500">Condições não disponíveis no momento.</p>
          )}
        </motion.div>
      </section>

      {/* Spot Info */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Info */}
          <div className="lg:col-span-2 space-y-8">
            {/* Forecast Preview */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-2xl shadow-lg p-6"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-slate-900">Previsão dos Próximos Dias</h2>
                <Link
                  href="/previsao"
                  className="text-cyan-600 hover:text-cyan-700 text-sm font-medium inline-flex items-center gap-1"
                >
                  Ver completa
                  <ArrowRightIcon className="w-4 h-4" />
                </Link>
              </div>

              <div className="space-y-4">
                {dates.map((date, dayIndex) => {
                  const dayForecasts = forecast?.forecasts.filter(f => f.date === date).slice(0, 2) || [];
                  const dateObj = new Date(date + 'T12:00:00');
                  const isToday = date === new Date().toISOString().split('T')[0];

                  return (
                    <div key={date} className="border-b border-slate-100 last:border-0 pb-4 last:pb-0">
                      <p className="text-sm font-medium text-slate-500 mb-3">
                        {isToday ? 'Hoje' : dateObj.toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'short' })}
                      </p>
                      <div className="grid sm:grid-cols-2 gap-3">
                        {dayForecasts.map((fc) => (
                          <div key={fc.time} className="bg-slate-50 rounded-xl p-4 flex items-center justify-between">
                            <div>
                              <p className="font-semibold text-slate-900">{fc.time}</p>
                              <div className="flex items-center gap-3 mt-1 text-sm text-slate-600">
                                <span className="flex items-center gap-1">
                                  <WaveIcon className="w-4 h-4 text-cyan-600" />
                                  {fc.waveHeight.toFixed(1)}m
                                </span>
                                <span className="flex items-center gap-1">
                                  <WindIcon className="w-4 h-4 text-amber-600" />
                                  {fc.windSpeed}km/h
                                </span>
                              </div>
                            </div>
                            <DirectionArrowIcon className="w-6 h-6 text-slate-400" rotation={fc.windDirection} />
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Best Conditions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-2xl shadow-lg p-6"
            >
              <h3 className="text-lg font-bold text-slate-900 mb-4">Melhores Condições</h3>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-slate-500 mb-1">Melhor Vento</p>
                  <p className="font-semibold text-slate-900">{spot.bestWind}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-500 mb-1">Melhor Swell</p>
                  <p className="font-semibold text-slate-900">{spot.bestSwell}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-500 mb-1">Nível Recomendado</p>
                  <span className={`inline-flex ${getDifficultyColor(spot.difficulty)} px-3 py-1 rounded-full text-sm font-medium`}>
                    {getDifficultyLabel(spot.difficulty)}
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Location */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-white rounded-2xl shadow-lg p-6"
            >
              <h3 className="text-lg font-bold text-slate-900 mb-4">Localização</h3>
              <div className="aspect-video bg-slate-200 rounded-xl overflow-hidden mb-4">
                <Image
                  src={`https://images.unsplash.com/photo-1524661135-423995f22d0b?w=600&h=400&fit=crop`}
                  alt="Mapa"
                  width={600}
                  height={400}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="text-sm text-slate-600">
                <p className="flex items-center gap-2 mb-1">
                  <LocationIcon className="w-4 h-4" />
                  {spot.location}, {spot.state}
                </p>
                <p className="text-slate-500">
                  Lat: {spot.coordinates.lat.toFixed(4)}, Lng: {spot.coordinates.lng.toFixed(4)}
                </p>
              </div>
            </motion.div>

            {/* Actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-cyan-600 rounded-2xl p-6 text-white"
            >
              <h3 className="text-lg font-bold mb-2">Quer surfar aqui?</h3>
              <p className="text-cyan-100 text-sm mb-4">
                Veja nossa recomendação de IA para o melhor horário.
              </p>
              <Link
                href="/recomendacao"
                className="inline-flex items-center gap-2 bg-white text-cyan-600 px-6 py-3 rounded-lg font-medium hover:bg-cyan-50 transition-colors w-full justify-center"
              >
                Ver Recomendação
                <ArrowRightIcon className="w-4 h-4" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
