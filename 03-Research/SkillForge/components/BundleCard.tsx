export interface BundleProps {
  id: string;
  title: string;
  description: string;
  prompts: Array<{ id: string; title: string; price: number }>;
  skills: Array<{ id: string; name: string; price: number }>;
  price: number;
  discount: number;
  category?: string;
  popular?: boolean;
  createdAt?: string;
}

interface BundleCardProps {
  bundle: BundleProps;
}

export default function BundleCard({ bundle }: BundleCardProps) {
  const itemCount = bundle.prompts.length + bundle.skills.length;
  const originalPrice = [...bundle.prompts, ...bundle.skills].reduce(
    (sum, item) => sum + item.price,
    0
  );

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden border border-gray-200 dark:border-gray-700 hover:shadow-xl transition-shadow duration-300">
      <div className="p-5">
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white line-clamp-1">
            {bundle.title}
          </h3>
          {bundle.discount > 0 && (
            <span className="bg-secondary/20 text-secondary text-xs font-medium px-2 py-1 rounded-full">
              {bundle.discount}% OFF
            </span>
          )}
        </div>

        <p className="text-gray-600 dark:text-gray-300 text-sm mb-4 line-clamp-2">
          {bundle.description}
        </p>

        <div className="space-y-2 mb-4">
          <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
            <svg className="w-4 h-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <span>{bundle.prompts.length} prompt{bundle.prompts.length !== 1 ? 's' : ''}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
            <svg className="w-4 h-4 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            <span>{bundle.skills.length} skill{bundle.skills.length !== 1 ? 's' : ''}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
            <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
            </svg>
            <span>{itemCount} items total</span>
          </div>
        </div>

        <div className="flex items-end justify-between pt-4 border-t border-gray-200 dark:border-gray-700">
          <div>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-bold text-primary">${bundle.price}</span>
              {bundle.discount > 0 && (
                <span className="text-sm text-gray-400 line-through">${originalPrice.toFixed(2)}</span>
              )}
            </div>
            {bundle.discount > 0 && (
              <span className="text-xs text-secondary">
                Save ${(originalPrice - bundle.price).toFixed(2)}
              </span>
            )}
          </div>
          <button className="px-4 py-2 bg-primary hover:bg-primary/90 text-white text-sm font-medium rounded-lg transition-colors duration-200">
            View Bundle
          </button>
        </div>
      </div>
    </div>
  );
}
