import { ArrowRight } from 'lucide-react';

interface HeroProps {
  t: any;
  config: any;
}

export default function Hero({ t, config }: HeroProps) {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-5xl sm:text-6xl font-bold mb-6 leading-tight">
          {t.hero.title}
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-400 mb-8 leading-relaxed">
          {t.hero.subtitle}
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className={`${config.accent} text-white px-8 py-4 rounded-lg font-semibold flex items-center justify-center gap-2 transition-all hover:shadow-lg`}>
            {t.hero.cta}
            <ArrowRight className="w-5 h-5" />
          </button>
          <button className="border-2 border-gray-300 dark:border-slate-700 px-8 py-4 rounded-lg font-semibold hover:bg-gray-50 dark:hover:bg-slate-800 transition-all">
            {t.hero.learnMore}
          </button>
        </div>
      </div>
    </section>
  );
}
