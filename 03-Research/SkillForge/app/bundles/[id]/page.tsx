import { calculateSavings } from '../../lib/bundleUtils';

interface BundleItem {
  id: string;
  title: string;
  price: number;
  type: 'prompt' | 'skill';
}

interface Bundle {
  id: string;
  title: string;
  description: string;
  prompts: BundleItem[];
  skills: BundleItem[];
  price: number;
  discount: number;
  category?: string;
}

// Mock data - would come from API in real app
const mockBundle: Bundle = {
  id: '1',
  title: 'AI Content Creation Pack',
  description: 'Everything you need to create compelling AI-powered content. This comprehensive bundle includes carefully crafted prompts for writing, social media, and marketing, along with powerful skills to automate your content workflow. Perfect for content creators, marketers, and businesses looking to scale their content production.',
  prompts: [
    { id: 'p1', title: 'Blog Post Generator', price: 19.99, type: 'prompt' },
    { id: 'p2', title: 'Social Media Caption Writer', price: 14.99, type: 'prompt' },
    { id: 'p3', title: 'Email Sequence Builder', price: 24.99, type: 'prompt' },
  ],
  skills: [
    { id: 's1', title: 'Content Strategy', price: 49.99, type: 'skill' },
  ],
  price: 79.99,
  discount: 30,
  category: 'Content',
};

function BundleDetail({ params }: { params: { id: string } }) {
  const bundle = mockBundle; // In real app, fetch by params.id
  
  const allItems = [...bundle.prompts, ...bundle.skills];
  const originalPrice = allItems.reduce((sum, item) => sum + item.price, 0);
  const savings = calculateSavings(originalPrice, bundle.price);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <a 
          href="/bundles" 
          className="inline-flex items-center gap-2 text-gray-600 dark:text-gray-300 hover:text-primary transition-colors mb-6"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Bundles
        </a>

        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden">
          <div className="p-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
              <div>
                {bundle.category && (
                  <span className="inline-block px-3 py-1 bg-primary/10 text-primary text-sm font-medium rounded-full mb-2">
                    {bundle.category}
                  </span>
                )}
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                  {bundle.title}
                </h1>
              </div>
              {bundle.discount > 0 && (
                <span className="bg-secondary text-white px-4 py-2 rounded-full text-sm font-bold">
                  {bundle.discount}% OFF
                </span>
              )}
            </div>

            <p className="text-gray-600 dark:text-gray-300 text-lg mb-8">
              {bundle.description}
            </p>

            <div className="border-t border-gray-200 dark:border-gray-700 pt-8 mb-8">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">
                What&apos;s Included
              </h2>

              {bundle.prompts.length > 0 && (
                <div className="mb-6">
                  <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-3">
                    Prompts ({bundle.prompts.length})
                  </h3>
                  <div className="space-y-3">
                    {bundle.prompts.map((prompt) => (
                      <div 
                        key={prompt.id} 
                        className="flex justify-between items-center p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg"
                      >
                        <div className="flex items-center gap-3">
                          <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                          </svg>
                          <span className="text-gray-900 dark:text-white font-medium">{prompt.title}</span>
                        </div>
                        <span className="text-gray-500 dark:text-gray-400 line-through">${prompt.price.toFixed(2)}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {bundle.skills.length > 0 && (
                <div>
                  <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-3">
                    Skills ({bundle.skills.length})
                  </h3>
                  <div className="space-y-3">
                    {bundle.skills.map((skill) => (
                      <div 
                        key={skill.id} 
                        className="flex justify-between items-center p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg"
                      >
                        <div className="flex items-center gap-3">
                          <svg className="w-5 h-5 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                          </svg>
                          <span className="text-gray-900 dark:text-white font-medium">{skill.title}</span>
                        </div>
                        <span className="text-gray-500 dark:text-gray-400 line-through">${skill.price.toFixed(2)}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-xl p-6">
              <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                <div>
                  <p className="text-gray-600 dark:text-gray-300 mb-1">Individual price:</p>
                  <p className="text-xl text-gray-500 dark:text-gray-400 line-through">${originalPrice.toFixed(2)}</p>
                </div>
                
                <div className="text-center">
                  <p className="text-gray-600 dark:text-gray-300 mb-1">Bundle price:</p>
                  <p className="text-4xl font-bold text-primary">${bundle.price.toFixed(2)}</p>
                </div>

                <div className="text-right">
                  <p className="text-gray-600 dark:text-gray-300 mb-1">You save:</p>
                  <p className="text-2xl font-bold text-secondary">${savings.toFixed(2)}</p>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <button className="w-full md:w-auto px-8 py-4 bg-primary hover:bg-primary/90 text-white text-lg font-semibold rounded-xl transition-colors duration-200 flex items-center justify-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                Buy Bundle
              </button>
              <p className="text-center text-sm text-gray-500 dark:text-gray-400 mt-3">
                Secure checkout • Instant access • 30-day money-back guarantee
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BundleDetail;
