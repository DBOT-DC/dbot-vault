export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-violet-600 to-fuchsia-600 py-20">
        <div className="container mx-auto px-4">
          <h1 className="text-5xl font-bold mb-4">About SkillForge</h1>
          <p className="text-xl text-violet-100 max-w-2xl">
            The premier marketplace for AI prompts and skills
          </p>
        </div>
      </div>

      {/* Mission Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold mb-6 text-center">Our Mission</h2>
          <p className="text-xl text-gray-300 leading-relaxed text-center">
            SkillForge exists to democratize access to high-quality AI prompts. 
            We believe that great prompts should be accessible, shareable, and monetizable. 
            Our platform connects talented prompt engineers with individuals and businesses 
            who want to unlock the full potential of AI tools.
          </p>
        </div>
      </div>

      {/* How It Works - Buyers */}
      <div className="bg-gray-900 py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-12 text-center">How It Works for Buyers</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: '01',
                title: 'Browse & Discover',
                description: 'Explore thousands of curated prompts across categories like coding, writing, marketing, and more.'
              },
              {
                step: '02',
                title: 'Preview & Purchase',
                description: 'View detailed previews, ratings, and reviews before purchasing. Instant access after checkout.'
              },
              {
                step: '03',
                title: 'Integrate & Scale',
                description: 'Use prompts immediately in your AI tools. Upgrade to Pro for unlimited downloads and early access.'
              }
            ].map((item) => (
              <div key={item.step} className="relative">
                <div className="text-6xl font-bold text-violet-600/20 mb-4">{item.step}</div>
                <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                <p className="text-gray-400">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* How It Works - Sellers */}
      <div className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold mb-12 text-center">How It Works for Sellers</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
              {
                step: '01',
                title: 'Create & Upload',
                description: 'Write your prompts using our intuitive editor. Add detailed descriptions, tags, and usage examples.'
              },
              {
                step: '02',
                title: 'Set Your Price',
                description: 'You control pricing. Take home 70% of each sale with weekly payouts via Stripe or crypto.'
              },
              {
                step: '03',
                title: 'Build Your Reputation',
                description: 'Earn ratings and reviews. Top creators get featured, promoted, and invited to exclusive programs.'
              }
            ].map((item) => (
              <div key={item.step} className="relative">
                <div className="text-6xl font-bold text-fuchsia-600/20 mb-4">{item.step}</div>
                <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                <p className="text-gray-400">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Why We Built This */}
      <div className="bg-gray-900 py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold mb-6 text-center">Why We Built SkillForge</h2>
            <div className="space-y-6 text-gray-300 leading-relaxed">
              <p>
                We saw a problem: incredible prompts were scattered across forums, Discord servers, 
                and Reddit threads—often lost, uncredited, or underpriced. Meanwhile, businesses 
                and creators struggled to find reliable, high-quality prompts for their AI workflows.
              </p>
              <p>
                SkillForge was built to solve this. We wanted to create a place where:
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-400">
                <li>Prompt engineers get recognized and rewarded for their work</li>
                <li>Buyers find vetted, effective prompts with confidence</li>
                <li>The community thrives through sharing knowledge and best practices</li>
              </ul>
              <p>
                We are just getting started. Join us on this journey to shape the future of AI productivity.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Team Section */}
      <div className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold mb-12 text-center">Meet the Team</h2>
        <div className="grid md:grid-cols-4 gap-8 max-w-4xl mx-auto">
          {[
            { name: 'Alex Chen', role: 'Founder & CEO', emoji: '👨‍💻' },
            { name: 'Sarah Miller', role: 'Head of Product', emoji: '👩‍🎨' },
            { name: 'Jordan Park', role: 'Lead Engineer', emoji: '🧑‍💼' },
            { name: 'Morgan Lee', role: 'Community Lead', emoji: '👩‍💼' },
          ].map((member) => (
            <div key={member.name} className="text-center">
              <div className="w-24 h-24 bg-gradient-to-br from-violet-600 to-fuchsia-600 rounded-full mx-auto mb-4 flex items-center justify-center text-4xl">
                {member.emoji}
              </div>
              <h3 className="font-semibold text-lg">{member.name}</h3>
              <p className="text-gray-400 text-sm">{member.role}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
