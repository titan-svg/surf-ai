'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import {
  WaveIcon,
  WindIcon,
  SparklesIcon,
  ArrowRightIcon,
  LocationIcon,
  ChartIcon,
  SurfboardIcon,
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

export default function HomePage() {
  const { preferences } = useUser();
  const [recommendations, setRecommendations] = useState<AIRecommendation[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Get today's date
    const today = new Date().toISOString().split('T')[0];
    const hour = new Date().getHours();
    let timeOfDay: 'morning' | 'midday' | 'afternoon' | 'any' = 'any';

    if (hour < 10) timeOfDay = 'morning';
    else if (hour < 14) timeOfDay = 'midday';
    else timeOfDay = 'afternoon';

    // Simulate AI processing
    setTimeout(() => {
      const recs = getAIRecommendations(today, timeOfDay, preferences.skillLevel);
      setRecommendations(recs);
      setIsLoading(false);
    }, 800);
  }, [preferences.skillLevel]);

  const topRecommendation = recommendations[0];
  const topSpot = topRecommendation ? surfSpots.find(s => s.id === topRecommendation.spotId) : null;
  const topConditions = topSpot ? getCurrentConditions(topSpot.id) : null;

  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1502680390469-be75c86b636f?w=1920&h=1080&fit=crop"
            alt="Surfista pegando onda"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900/60 via-slate-900/40 to-slate-900/80" />
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md rounded-full px-4 py-2 mb-6">
              <SparklesIcon className="w-5 h-5 text-amber-400" />
              <span className="text-white/90 text-sm font-medium">Powered by AI</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-white mb-6 leading-tight">
              Encontre o pico
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-amber-400">
                perfeito para surfar
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-white/80 max-w-2xl mx-auto mb-10">
              Nosso sistema de IA analisa previsões de ondas, vento e maré para
              recomendar as melhores praias para você surfar hoje.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/recomendacao"
                className="inline-flex items-center justify-center gap-2 bg-cyan-600 text-white px-8 py-4 rounded-xl font-semibold hover:bg-cyan-700 transition-colors"
              >
                <SparklesIcon className="w-5 h-5" />
                Recomendação IA
                <ArrowRightIcon className="w-5 h-5" />
              </Link>
              <Link
                href="/previsao"
                className="inline-flex items-center justify-center gap-2 bg-white/10 backdrop-blur-md text-white px-8 py-4 rounded-xl font-semibold hover:bg-white/20 transition-colors"
              >
                <ChartIcon className="w-5 h-5" />
                Ver Previsão
              </Link>
            </div>
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div
            className="absolute bottom-8 left-1/2 -translate-x-1/2"
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
          >
            <div className="w-6 h-10 rounded-full border-2 border-white/30 flex items-start justify-center p-2">
              <div className="w-1.5 h-3 bg-white/60 rounded-full" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Today's Top Recommendation */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
              Recomendação de Hoje
            </h2>
            <p className="text-slate-600 max-w-xl mx-auto">
              Baseado no seu nível ({preferences.skillLevel === 'beginner' ? 'Iniciante' : preferences.skillLevel === 'intermediate' ? 'Intermediário' : 'Avançado'}) e nas condições atuais
            </p>
          </motion.div>

          {isLoading ? (
            <div className="flex items-center justify-center py-20">
              <div className="flex flex-col items-center gap-4">
                <div className="w-12 h-12 border-4 border-cyan-600 border-t-transparent rounded-full animate-spin" />
                <p className="text-slate-600">Analisando condições...</p>
              </div>
            </div>
          ) : topSpot && topConditions ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="grid lg:grid-cols-2 gap-8"
            >
              {/* Main Card */}
              <div className="relative rounded-2xl overflow-hidden shadow-xl">
                <Image
                  src={topSpot.image}
                  alt={topSpot.name}
                  width={800}
                  height={500}
                  className="w-full h-80 sm:h-96 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent" />

                <div className="absolute top-4 left-4">
                  <div className="flex items-center gap-2 bg-green-500 text-white px-4 py-2 rounded-full text-sm font-semibold">
                    <SparklesIcon className="w-4 h-4" />
                    #1 Recomendado
                  </div>
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <div className="flex items-center gap-2 text-white/80 text-sm mb-2">
                    <LocationIcon className="w-4 h-4" />
                    {topSpot.location}, {topSpot.state}
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-bold text-white mb-3">
                    {topSpot.name}
                  </h3>
                  <p className="text-white/80 text-sm mb-4">
                    {topSpot.description}
                  </p>
                  <Link
                    href={`/spots/${topSpot.id}`}
                    className="inline-flex items-center gap-2 bg-cyan-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-cyan-700 transition-colors"
                  >
                    Ver Detalhes
                    <ArrowRightIcon className="w-4 h-4" />
                  </Link>
                </div>
              </div>

              {/* Conditions Panel */}
              <div className="space-y-6">
                {/* Score */}
                <div className="bg-white rounded-2xl p-6 shadow-lg">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="text-lg font-semibold text-slate-900">Pontuação IA</h4>
                    <span className={`text-2xl font-bold ${getQualityLabel(topRecommendation?.conditions.overall || 0).color}`}>
                      {topRecommendation?.conditions.overall || 0}/100
                    </span>
                  </div>
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between text-sm text-slate-600 mb-1">
                        <span>Qualidade das Ondas</span>
                        <span>{topRecommendation?.conditions.waveQuality}%</span>
                      </div>
                      <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${topRecommendation?.conditions.waveQuality}%` }}
                          transition={{ duration: 1, delay: 0.2 }}
                          className="h-full bg-cyan-500 rounded-full"
                        />
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-sm text-slate-600 mb-1">
                        <span>Condições de Vento</span>
                        <span>{topRecommendation?.conditions.windCondition}%</span>
                      </div>
                      <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${topRecommendation?.conditions.windCondition}%` }}
                          transition={{ duration: 1, delay: 0.4 }}
                          className="h-full bg-amber-500 rounded-full"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Current Conditions */}
                <div className="bg-white rounded-2xl p-6 shadow-lg">
                  <h4 className="text-lg font-semibold text-slate-900 mb-4">Condições Atuais</h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-cyan-50 rounded-xl p-4">
                      <div className="flex items-center gap-2 text-cyan-600 mb-2">
                        <WaveIcon className="w-5 h-5" />
                        <span className="text-sm font-medium">Ondas</span>
                      </div>
                      <p className="text-2xl font-bold text-slate-900">
                        {topConditions.waveHeight.toFixed(1)}m
                      </p>
                      <p className="text-sm text-slate-500">
                        {topConditions.wavePeriod}s • {getDirectionName(topConditions.waveDirection)}
                      </p>
                    </div>
                    <div className="bg-amber-50 rounded-xl p-4">
                      <div className="flex items-center gap-2 text-amber-600 mb-2">
                        <WindIcon className="w-5 h-5" />
                        <span className="text-sm font-medium">Vento</span>
                      </div>
                      <p className="text-2xl font-bold text-slate-900">
                        {topConditions.windSpeed}km/h
                      </p>
                      <p className="text-sm text-slate-500">
                        {getDirectionName(topConditions.windDirection)}
                      </p>
                    </div>
                  </div>
                </div>

                {/* AI Reasons */}
                <div className="bg-white rounded-2xl p-6 shadow-lg">
                  <h4 className="text-lg font-semibold text-slate-900 mb-4">Por que surfar aqui?</h4>
                  <ul className="space-y-3">
                    {topRecommendation?.reasons.map((reason, index) => (
                      <motion.li
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="flex items-start gap-3"
                      >
                        <div className="w-6 h-6 bg-cyan-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                          <span className="text-cyan-600 text-xs font-semibold">{index + 1}</span>
                        </div>
                        <span className="text-slate-600">{reason}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ) : (
            <div className="text-center py-12">
              <p className="text-slate-500">Nenhuma recomendação disponível no momento.</p>
            </div>
          )}
        </div>
      </section>

      {/* Other Recommendations */}
      {!isLoading && recommendations.length > 1 && (
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center justify-between mb-10"
            >
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">Outras Opções</h2>
                <p className="text-slate-600 mt-1">Mais praias recomendadas para você</p>
              </div>
              <Link
                href="/recomendacao"
                className="text-cyan-600 hover:text-cyan-700 font-medium inline-flex items-center gap-1"
              >
                Ver todas
                <ArrowRightIcon className="w-4 h-4" />
              </Link>
            </motion.div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {recommendations.slice(1, 5).map((rec, index) => {
                const spot = surfSpots.find(s => s.id === rec.spotId);
                if (!spot) return null;
                const conditions = getCurrentConditions(spot.id);

                return (
                  <motion.div
                    key={rec.spotId}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Link
                      href={`/spots/${spot.id}`}
                      className="block bg-slate-50 rounded-xl overflow-hidden card-hover"
                    >
                      <div className="relative">
                        <Image
                          src={spot.image}
                          alt={spot.name}
                          width={400}
                          height={250}
                          className="w-full h-40 object-cover"
                        />
                        <div className="absolute top-3 right-3">
                          <span className="bg-white/90 backdrop-blur-sm text-slate-700 px-2 py-1 rounded-full text-xs font-medium">
                            #{rec.rank}
                          </span>
                        </div>
                      </div>
                      <div className="p-4">
                        <h3 className="font-semibold text-slate-900 mb-1">{spot.name}</h3>
                        <p className="text-sm text-slate-500 mb-3">{spot.location}, {spot.state}</p>
                        {conditions && (
                          <div className="flex items-center gap-4 text-sm">
                            <div className="flex items-center gap-1 text-cyan-600">
                              <WaveIcon className="w-4 h-4" />
                              {conditions.waveHeight.toFixed(1)}m
                            </div>
                            <div className="flex items-center gap-1 text-amber-600">
                              <WindIcon className="w-4 h-4" />
                              {conditions.windSpeed}km/h
                            </div>
                          </div>
                        )}
                      </div>
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Features */}
      <section className="py-20 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Como Funciona</h2>
            <p className="text-slate-400 max-w-xl mx-auto">
              Nossa IA analisa múltiplos fatores para encontrar o melhor pico
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: WaveIcon,
                title: 'Análise de Ondas',
                description: 'Avaliamos altura, período e direção das ondas em tempo real',
              },
              {
                icon: WindIcon,
                title: 'Condições de Vento',
                description: 'Identificamos ventos offshore para sessões mais limpas',
              },
              {
                icon: SurfboardIcon,
                title: 'Seu Nível',
                description: 'Recomendações personalizadas para seu skill level',
              },
              {
                icon: SparklesIcon,
                title: 'IA Inteligente',
                description: 'Algoritmo avançado que aprende suas preferências',
              },
            ].map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-cyan-600/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="w-8 h-8 text-cyan-400" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-slate-400 text-sm">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-cyan-600 to-cyan-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
              Pronto para sua próxima sessão?
            </h2>
            <p className="text-cyan-100 max-w-xl mx-auto mb-8">
              Use nossa IA para encontrar as melhores condições de surf na sua região.
            </p>
            <Link
              href="/recomendacao"
              className="inline-flex items-center gap-2 bg-white text-cyan-600 px-8 py-4 rounded-xl font-semibold hover:bg-cyan-50 transition-colors"
            >
              <SparklesIcon className="w-5 h-5" />
              Buscar Recomendação
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
