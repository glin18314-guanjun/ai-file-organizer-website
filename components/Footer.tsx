interface FooterProps {
  t: any;
  config: any;
}

export default function Footer({ t, config }: FooterProps) {
  return (
    <footer className="bg-gray-900 dark:bg-slate-950 text-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="font-bold text-lg mb-4">AI File Organizer</h3>
            <p className="text-gray-400">整理檔案，輕鬆自在</p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">產品</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#features" className="hover:text-white">功能</a></li>
              <li><a href="#pricing" className="hover:text-white">定價</a></li>
              <li><a href="#download" className="hover:text-white">下載</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">公司</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-white">關於我們</a></li>
              <li><a href="#" className="hover:text-white">部落格</a></li>
              <li><a href="#" className="hover:text-white">聯絡我們</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">法律</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-white">隱私政策</a></li>
              <li><a href="#" className="hover:text-white">服務條款</a></li>
              <li><a href="#" className="hover:text-white">Cookie 政策</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
          <p>&copy; 2024 AI File Organizer. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
