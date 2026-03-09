'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  WaveIcon,
  WindIcon,
  LocationIcon,
  StarIcon,
  HeartIcon,
  ArrowRightIcon,
  SurfboardIcon,
} from '@/components/Icons';
import { useUser } from '@/context/UserContext';
import {
  surfSpots,
  getCurrentConditions,
  getDirectionName,
  getQualityLabel,
} from '@/lib/data';

export default function SpotsPage() {
  const { isFavorite, toggleFavorite } = useUser();
  const [filter, setFilter] = useState<'all' | 'beginner' | 'intermediate' | 'advanced'>('all');
  const [showFavorites, setShowFavorites] = useState(false);

  const filteredSpots = surfSpots.filter(spot => {
    if (showFavorites && !isFavorite(spot.id)) return false;
    if (filter === 'all') return true;
    return spot.difficulty === filter;
  });

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner': return 'bg-green-100 text-green-700';
      case 'intermediate': return 'bg-amber-100 text-amber-700';
      case 'advanced': return 'bg-red-100 text-red-700';
      default: return 'bg-slate-100 text-slate-700';
    }
  };

  const getDifficultyLabel = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner': return 'Iniciante';
      case 'intermediate': return 'Intermediário';
      case 'advanced': return 'Avançado';
      default: return difficulty;
    }
  };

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
              <SurfboardIcon className="w-5 h-5 text-amber-400" />
              <span className="text-white/90 text-sm font-medium">{surfSpots.length} Praias</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
              Praias para Surf
            </h1>
            <p className="text-cyan-100 max-w-2xl mx-auto">
              Explore as melhores praias para surf do litoral brasileiro.
              Confira as condições atuais e adicione aos favoritos.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filters */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-2xl shadow-xl p-4 sm:p-6"
        >
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            {/* Difficulty Filter */}
            <div className="flex flex-wrap gap-2">
              {[
                { value: 'all', label: 'Todas' },
                { value: 'beginner', label: 'Iniciante' },
                { value: 'intermediate', label: 'Intermediário' },
                { value: 'advanced', label: 'Avançado' },
              ].map((option) => (
                <button
                  key={option.value}
                  onClick={() => setFilter(option.value as typeof filter)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    filter === option.value
                      ? 'bg-cyan-600 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>

            {/* Favorites Toggle */}
            <button
              onClick={() => setShowFavorites(!showFavorites)}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                showFavorites
                  ? 'bg-rose-100 text-rose-600'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              <HeartIcon className="w-4 h-4" filled={showFavorites} />
              Favoritos
            </button>
          </div>
        </motion.div>
      </section>

      {/* Spots Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {filteredSpots.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <HeartIcon className="w-16 h-16 text-slate-300 mx-auto mb-4" />
            <p className="text-slate-500 text-lg">
              {showFavorites
                ? 'Você ainda não tem praias favoritas.'
                : 'Nenhuma praia encontrada com esse filtro.'}
            </p>
          </motion.div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredSpots.map((spot, index) => {
              const conditions = getCurrentConditions(spot.id);
              const quality = conditions ? getQualityLabel(
                Math.round((conditions.wavePeriod >= 10 ? 50 : 30) + (conditions.windSpeed < 15 ? 30 : 10))
              ) : null;

              return (
                <motion.div
                  key={spot.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="bg-white rounded-2xl shadow-lg overflow-hidden card-hover"
                >
                  <div className="relative">
                    <Image
                      src={spot.image}
                      alt={spot.name}
                      width={600}
                      height={400}
                      className="w-full h-48 object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

                    {/* Favorite Button */}
                    <button
                      onClick={() => toggleFavorite(spot.id)}
                      className="absolute top-4 right-4 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-colors"
                    >
                      <HeartIcon
                        className={`w-5 h-5 ${isFavorite(spot.id) ? 'text-rose-500' : 'text-slate-400'}`}
                        filled={isFavorite(spot.id)}
                      />
                    </button>

                    {/* Difficulty Badge */}
                    <div className="absolute top-4 left-4">
                      <span className={`${getDifficultyColor(spot.difficulty)} px-3 py-1 rounded-full text-xs font-medium`}>
                        {getDifficultyLabel(spot.difficulty)}
                      </span>
                    </div>

                    {/* Quality Badge */}
                    {quality && (
                      <div className="absolute bottom-4 right-4">
                        <span className={`${quality.color} bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold`}>
                          {quality.label}
                        </span>
                      </div>
                    )}

                    <div className="absolute bottom-4 left-4">
                      <div className="flex items-center gap-1 text-white/80 text-sm mb-1">
                        <LocationIcon className="w-4 h-4" />
                        {spot.location}, {spot.state}
                      </div>
                      <h3 className="text-xl font-bold text-white">{spot.name}</h3>
                    </div>
                  </div>

                  <div className="p-6">
                    <p className="text-slate-600 text-sm mb-4 line-clamp-2">
                      {spot.description}
                    </p>

                    {/* Current Conditions */}
                    {conditions && (
                      <div className="grid grid-cols-3 gap-3 mb-4">
                        <div className="bg-cyan-50 rounded-lg p-3 text-center">
                          <WaveIcon className="w-5 h-5 text-cyan-600 mx-auto mb-1" />
                          <p className="text-sm font-semibold text-slate-900">
                            {conditions.waveHeight.toFixed(1)}m
                          </p>
                          <p className="text-xs text-slate-500">Ondas</p>
                        </div>
                        <div className="bg-amber-50 rounded-lg p-3 text-center">
                          <WindIcon className="w-5 h-5 text-amber-600 mx-auto mb-1" />
                          <p className="text-sm font-semibold text-slate-900">
                            {conditions.windSpeed}km/h
                          </p>
                          <p className="text-xs text-slate-500">Vento</p>
                        </div>
                        <div className="bg-slate-100 rounded-lg p-3 text-center">
                          <span className="text-lg">{conditions.waterTemp}°</span>
                          <p className="text-xs text-slate-500">Água</p>
                        </div>
                      </div>
                    )}

                    <Link
                      href={`/spots/${spot.id}`}
                      className="flex items-center justify-center gap-2 w-full bg-cyan-600 text-white py-3 rounded-lg font-medium hover:bg-cyan-700 transition-colors"
                    >
                      Ver Detalhes
                      <ArrowRightIcon className="w-4 h-4" />
                    </Link>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
