'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  UserIcon,
  SurfboardIcon,
  HeartIcon,
  LocationIcon,
  CheckCircleIcon,
  ArrowRightIcon,
  WaveIcon,
} from '@/components/Icons';
import { useUser, type SkillLevel } from '@/context/UserContext';
import { surfSpots } from '@/lib/data';

export default function PerfilPage() {
  const { preferences, updateSkillLevel, toggleFavorite, isFavorite, setHomeLocation } = useUser();
  const [tempLocation, setTempLocation] = useState(preferences.homeLocation);

  const skillLevels: { value: SkillLevel; label: string; description: string }[] = [
    {
      value: 'beginner',
      label: 'Iniciante',
      description: 'Estou começando a surfar ou surfando há menos de 1 ano. Prefiro ondas menores e praias mais calmas.',
    },
    {
      value: 'intermediate',
      label: 'Intermediário',
      description: 'Já surfo há alguns anos e consigo pegar ondas maiores. Busco condições que me desafiem.',
    },
    {
      value: 'advanced',
      label: 'Avançado',
      description: 'Surfo há muitos anos e busco ondas grandes e tubulares. Tenho experiência em diversas condições.',
    },
  ];

  const favoriteSpots = surfSpots.filter(spot => isFavorite(spot.id));

  const handleSaveLocation = () => {
    setHomeLocation(tempLocation);
  };

  return (
    <div className="min-h-screen bg-slate-50 pt-20">
      {/* Header */}
      <section className="bg-gradient-to-r from-slate-800 to-slate-900 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-6"
          >
            <div className="w-20 h-20 bg-cyan-600 rounded-full flex items-center justify-center">
              <UserIcon className="w-10 h-10 text-white" />
            </div>
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">
                Meu Perfil
              </h1>
              <p className="text-slate-300">
                Configure suas preferências para recomendações personalizadas
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Skill Level */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-2xl shadow-lg p-6"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-cyan-100 rounded-xl flex items-center justify-center">
                  <SurfboardIcon className="w-5 h-5 text-cyan-600" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-slate-900">Nível de Surf</h2>
                  <p className="text-sm text-slate-500">Isso afeta as recomendações de praias</p>
                </div>
              </div>

              <div className="space-y-4">
                {skillLevels.map((level) => (
                  <button
                    key={level.value}
                    onClick={() => updateSkillLevel(level.value)}
                    className={`w-full text-left p-4 rounded-xl border-2 transition-all ${
                      preferences.skillLevel === level.value
                        ? 'border-cyan-600 bg-cyan-50'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-semibold text-slate-900">{level.label}</h3>
                        <p className="text-sm text-slate-600 mt-1">{level.description}</p>
                      </div>
                      {preferences.skillLevel === level.value && (
                        <CheckCircleIcon className="w-6 h-6 text-cyan-600 flex-shrink-0" />
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </motion.div>

            {/* Home Location */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-2xl shadow-lg p-6"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-amber-100 rounded-xl flex items-center justify-center">
                  <LocationIcon className="w-5 h-5 text-amber-600" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-slate-900">Localização</h2>
                  <p className="text-sm text-slate-500">Sua região para recomendações mais precisas</p>
                </div>
              </div>

              <div className="flex gap-4">
                <input
                  type="text"
                  value={tempLocation}
                  onChange={(e) => setTempLocation(e.target.value)}
                  placeholder="Ex: Rio de Janeiro"
                  className="flex-1 px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                />
                <button
                  onClick={handleSaveLocation}
                  className="bg-cyan-600 text-white px-6 py-3 rounded-xl font-medium hover:bg-cyan-700 transition-colors"
                >
                  Salvar
                </button>
              </div>

              {preferences.homeLocation !== tempLocation && preferences.homeLocation && (
                <p className="text-sm text-slate-500 mt-3">
                  Localização atual: <strong>{preferences.homeLocation}</strong>
                </p>
              )}
            </motion.div>

            {/* Favorite Spots */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-2xl shadow-lg p-6"
            >
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-rose-100 rounded-xl flex items-center justify-center">
                    <HeartIcon className="w-5 h-5 text-rose-500" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-slate-900">Praias Favoritas</h2>
                    <p className="text-sm text-slate-500">{favoriteSpots.length} praias salvas</p>
                  </div>
                </div>
                {favoriteSpots.length > 0 && (
                  <Link
                    href="/spots"
                    className="text-cyan-600 hover:text-cyan-700 text-sm font-medium"
                  >
                    Ver todas
                  </Link>
                )}
              </div>

              {favoriteSpots.length === 0 ? (
                <div className="text-center py-8">
                  <HeartIcon className="w-12 h-12 text-slate-200 mx-auto mb-3" />
                  <p className="text-slate-500">Você ainda não tem praias favoritas.</p>
                  <Link
                    href="/spots"
                    className="inline-flex items-center gap-1 text-cyan-600 hover:text-cyan-700 font-medium mt-2"
                  >
                    Explorar praias
                    <ArrowRightIcon className="w-4 h-4" />
                  </Link>
                </div>
              ) : (
                <div className="grid sm:grid-cols-2 gap-4">
                  {favoriteSpots.slice(0, 4).map((spot) => (
                    <Link
                      key={spot.id}
                      href={`/spots/${spot.id}`}
                      className="flex items-center gap-4 p-3 rounded-xl bg-slate-50 hover:bg-slate-100 transition-colors"
                    >
                      <Image
                        src={spot.image}
                        alt={spot.name}
                        width={80}
                        height={60}
                        className="w-20 h-14 object-cover rounded-lg"
                      />
                      <div className="flex-1 min-w-0">
                        <h4 className="font-semibold text-slate-900 truncate">{spot.name}</h4>
                        <p className="text-sm text-slate-500 truncate">
                          {spot.location}, {spot.state}
                        </p>
                      </div>
                      <button
                        onClick={(e) => {
                          e.preventDefault();
                          toggleFavorite(spot.id);
                        }}
                        className="p-2 hover:bg-white rounded-lg transition-colors"
                      >
                        <HeartIcon className="w-5 h-5 text-rose-500" filled />
                      </button>
                    </Link>
                  ))}
                </div>
              )}
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Summary Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-white rounded-2xl shadow-lg p-6"
            >
              <h3 className="text-lg font-bold text-slate-900 mb-4">Resumo do Perfil</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between py-3 border-b border-slate-100">
                  <span className="text-slate-600">Nível</span>
                  <span className="font-semibold text-slate-900">
                    {preferences.skillLevel === 'beginner' ? 'Iniciante' :
                     preferences.skillLevel === 'intermediate' ? 'Intermediário' : 'Avançado'}
                  </span>
                </div>
                <div className="flex items-center justify-between py-3 border-b border-slate-100">
                  <span className="text-slate-600">Localização</span>
                  <span className="font-semibold text-slate-900">{preferences.homeLocation || 'Não definida'}</span>
                </div>
                <div className="flex items-center justify-between py-3">
                  <span className="text-slate-600">Favoritos</span>
                  <span className="font-semibold text-slate-900">{favoriteSpots.length} praias</span>
                </div>
              </div>
            </motion.div>

            {/* CTA Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-gradient-to-br from-cyan-600 to-cyan-700 rounded-2xl p-6 text-white"
            >
              <WaveIcon className="w-10 h-10 text-cyan-200 mb-4" />
              <h3 className="text-lg font-bold mb-2">Pronto para surfar?</h3>
              <p className="text-cyan-100 text-sm mb-4">
                Use nossa IA para encontrar a praia perfeita baseada no seu perfil.
              </p>
              <Link
                href="/recomendacao"
                className="inline-flex items-center gap-2 bg-white text-cyan-600 px-6 py-3 rounded-lg font-medium hover:bg-cyan-50 transition-colors w-full justify-center"
              >
                Buscar Recomendação
                <ArrowRightIcon className="w-4 h-4" />
              </Link>
            </motion.div>

            {/* Info Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="bg-amber-50 rounded-2xl p-6"
            >
              <h3 className="text-lg font-bold text-amber-900 mb-2">Como funciona?</h3>
              <p className="text-amber-800 text-sm">
                Suas preferências são salvas localmente no seu navegador.
                Elas são usadas pela nossa IA para personalizar as recomendações
                de praias com base no seu nível de experiência e localização.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
