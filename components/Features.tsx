import { Folder, Search, RotateCcw } from 'lucide-react';

interface FeaturesProps {
  t: any;
  config: any;
}

export default function Features({ t, config }: FeaturesProps) {
  const features = [
    {
      icon: Folder,
      title: t.features.feature1,
      description: t.features.feature1Desc,
    },
    {
      icon: Search,
      title: t.features.feature2,
      description: t.features.feature2Desc,
    },
    {
      icon: RotateCcw,
      title: t.features.feature3,
      description: t.features.feature3Desc,
    },
  ];

  return (
    <section id="features" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-16">{t.nav.features}</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div key={index} className={`${config.card} p-8 rounded-xl transition-all hover:shadow-lg`}>
                <Icon className="w-12 h-12 text-blue-600 mb-4" />
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-gray-600 dark:text-gray-400">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
