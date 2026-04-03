import Link from 'next/link';
import CollectionCard from '@/components/CollectionCard';

const collections = [
  {
    id: 'featured',
    title: 'Featured Prompts',
    description: 'Hand-picked premium prompts from top creators, curated for maximum effectiveness',
    itemCount: 48,
    imageUrl: '/collections/featured.svg',
    gradient: 'from-violet-600 to-purple-600',
  },
  {
    id: 'top-rated',
    title: 'Top Rated Skills',
    description: 'The community\'s favorites - highest rated prompts with proven results',
    itemCount: 120,
    imageUrl: '/collections/top-rated.svg',
    gradient: 'from-pink-600 to-rose-600',
  },
  {
    id: 'new-releases',
    title: 'New Releases',
    description: 'Fresh prompts just dropped - be the first to try the latest creations',
    itemCount: 35,
    imageUrl: '/collections/new-releases.svg',
    gradient: 'from-cyan-500 to-blue-600',
  },
  {
    id: 'staff-picks',
    title: 'Staff Picks',
    description: 'Team favorites and recommendations - discover what we love',
    itemCount: 24,
    imageUrl: '/collections/staff-picks.svg',
    gradient: 'from-amber-500 to-orange-600',
  },
  {
    id: 'crypto-starter',
    title: 'Crypto Starter Pack',
    description: 'Everything you need to get started with blockchain and crypto',
    itemCount: 18,
    imageUrl: '/collections/crypto.svg',
    gradient: 'from-emerald-500 to-teal-600',
  },
  {
    id: 'productivity-bundle',
    title: 'Productivity Bundle',
    description: 'Maximize your output with these workflow optimization prompts',
    itemCount: 22,
    imageUrl: '/collections/productivity.svg',
    gradient: 'from-indigo-500 to-violet-600',
  },
  {
    id: 'creative-writing',
    title: 'Creative Writing Collection',
    description: 'Unleash your creativity with prompts for stories, content, and more',
    itemCount: 56,
    imageUrl: '/collections/creative.svg',
    gradient: 'from-fuchsia-500 to-pink-600',
  },
  {
    id: 'developer-tools',
    title: 'Developer Tools',
    description: 'Code assistance, debugging, and technical writing prompts',
    itemCount: 42,
    imageUrl: '/collections/developer.svg',
    gradient: 'from-slate-600 to-zinc-700',
  },
];

export default function CollectionsPage() {
  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-violet-600 to-fuchsia-600 py-20">
        <div className="container mx-auto px-4">
          <h1 className="text-5xl font-bold mb-4">Curated Collections</h1>
          <p className="text-xl text-violet-100 max-w-2xl">
            Discover hand-picked prompt bundles and themed packs curated by our team and community
          </p>
        </div>
      </div>

      {/* Collections Grid */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {collections.map((collection) => (
            <CollectionCard
              key={collection.id}
              title={collection.title}
              description={collection.description}
              itemCount={collection.itemCount}
              imageUrl={collection.imageUrl}
              gradient={collection.gradient}
              href={\`/collections/\${collection.id}\`}
            />
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gray-900 py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Have a Collection Idea?</h2>
          <p className="text-gray-400 mb-8 max-w-xl mx-auto">
            Suggest themed bundles or curated packs. We love featuring community-curated collections!
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center px-8 py-3 bg-violet-600 hover:bg-violet-700 text-white font-semibold rounded-lg transition-all duration-200"
          >
            Suggest a Collection
          </Link>
        </div>
      </div>
    </div>
  );
}
