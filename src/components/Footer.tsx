'use client';

import Link from 'next/link';
import { WaveIcon } from './Icons';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-cyan-600 rounded-lg flex items-center justify-center">
                <WaveIcon className="w-6 h-6 text-white" />
              </div>
              <div>
                <span className="text-xl font-bold">Surf</span>
                <span className="text-xl font-light text-amber-400">AI</span>
              </div>
            </Link>
            <p className="text-slate-400 text-sm max-w-sm">
              Sistema inteligente de recomendação de praias para surf.
              Análise de previsão de ondas com IA para encontrar o melhor pico.
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-amber-400 mb-4">
              Navegação
            </h3>
            <ul className="space-y-3">
              <li>
                <Link href="/recomendacao" className="text-slate-400 hover:text-white transition-colors text-sm">
                  Recomendação IA
                </Link>
              </li>
              <li>
                <Link href="/previsao" className="text-slate-400 hover:text-white transition-colors text-sm">
                  Previsão de Ondas
                </Link>
              </li>
              <li>
                <Link href="/spots" className="text-slate-400 hover:text-white transition-colors text-sm">
                  Praias
                </Link>
              </li>
            </ul>
          </div>

          {/* Info */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-amber-400 mb-4">
              Informações
            </h3>
            <ul className="space-y-3">
              <li>
                <Link href="/perfil" className="text-slate-400 hover:text-white transition-colors text-sm">
                  Meu Perfil
                </Link>
              </li>
              <li>
                <span className="text-slate-400 text-sm">
                  Dados de previsão atualizados
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-slate-800">
          <p className="text-slate-500 text-sm text-center">
            © {new Date().getFullYear()} SurfAI. Previsões baseadas em análise de dados meteorológicos.
          </p>
        </div>
      </div>
    </footer>
  );
}
