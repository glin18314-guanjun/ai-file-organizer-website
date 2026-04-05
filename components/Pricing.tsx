import { Check } from 'lucide-react';

interface PricingProps {
  t: any;
  config: any;
}

export default function Pricing({ t, config }: PricingProps) {
  const plans = [
    {
      name: t.pricing.trial,
      price: t.pricing.trialPrice,
      description: t.pricing.trialDesc,
      features: [
        '✅ ' + t.features.feature1,
        '✅ ' + t.features.feature2,
        '✅ 5x ' + t.features.feature3,
        '✅ 基礎 AI 分類',
      ],
      highlighted: false,
    },
    {
      name: t.pricing.monthly,
      price: t.pricing.monthlyPrice,
      description: t.pricing.monthlyDesc,
      features: [
        '✅ 所有試用版功能',
        '✅ 無限撤銷',
        '✅ 3 種模式',
        '✅ 優先支持',
      ],
      highlighted: false,
    },
    {
      name: t.pricing.yearly,
      price: t.pricing.yearlyPrice,
      description: t.pricing.yearlyDesc,
      features: [
        '✅ 所有完整版功能',
        '✅ 無限撤銷',
        '✅ 自動整理',
        '✅ 優先支持',
      ],
      highlighted: true,
    },
  ];

  return (
    <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-16">{t.nav.pricing}</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`${
                plan.highlighted
                  ? `${config.accent} text-white transform scale-105`
                  : config.card
              } p-8 rounded-xl transition-all hover:shadow-lg`}
            >
              {plan.highlighted && (
                <div className="bg-yellow-400 text-yellow-900 px-4 py-1 rounded-full text-sm font-semibold w-fit mb-4">
                  推薦
                </div>
              )}
              <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
              <p className={`text-sm mb-4 ${plan.highlighted ? 'text-white/80' : 'text-gray-600 dark:text-gray-400'}`}>
                {plan.description}
              </p>
              <div className="text-3xl font-bold mb-6">{plan.price}</div>
              <button
                className={`w-full py-3 rounded-lg font-semibold mb-6 transition-all ${
                  plan.highlighted
                    ? 'bg-white text-blue-600 hover:bg-gray-100'
                    : `${config.accent} text-white`
                }`}
              >
                立即購買
              </button>
              <div className="space-y-3">
                {plan.features.map((feature, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <Check className="w-5 h-5" />
                    <span className="text-sm">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
