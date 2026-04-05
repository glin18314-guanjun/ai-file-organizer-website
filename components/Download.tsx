import { Download as DownloadIcon } from 'lucide-react';

interface DownloadProps {
  t: any;
  config: any;
}

export default function Download({ t, config }: DownloadProps) {
  return (
    <section id="download" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-slate-800">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-4">{t.download.title}</h2>
        <p className="text-center text-gray-600 dark:text-gray-400 mb-16">{t.download.subtitle}</p>

        <div className="grid md:grid-cols-3 gap-8">
          {['windows', 'macos', 'linux'].map((os) => (
            <div key={os} className={`${config.card} p-8 rounded-xl text-center`}>
              <h3 className="text-2xl font-bold mb-4 capitalize">{t.download[os as keyof typeof t.download]}</h3>
              <button className={`${config.accent} text-white px-6 py-3 rounded-lg font-semibold flex items-center justify-center gap-2 w-full transition-all hover:shadow-lg`}>
                <DownloadIcon className="w-5 h-5" />
                下載
              </button>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-4">
                系統要求: {os === 'windows' ? 'Windows 10+' : os === 'macos' ? 'macOS 10.15+' : 'Ubuntu 18.04+'}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
