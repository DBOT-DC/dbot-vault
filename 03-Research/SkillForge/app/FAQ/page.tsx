'use client';

import { useState } from 'react';

const faqCategories = [
  {
    id: 'buying',
    title: 'Buying Prompts',
    questions: [
      {
        q: 'How do I purchase a prompt?',
        a: 'Simply browse our marketplace, find a prompt you like, and click "Buy Now." You will be redirected to checkout where you can pay securely. After purchase, the prompt is instantly available in your library.'
      },
      {
        q: 'Can I get a refund?',
        a: 'Yes! We offer a 14-day money-back guarantee for all purchases. If a prompt does not meet your expectations, contact our support team within 14 days for a full refund.'
      },
      {
        q: 'What payment methods do you accept?',
        a: 'We accept all major credit cards (Visa, Mastercard, Amex), PayPal, and cryptocurrency (ETH, USDC, DOGE) for crypto payments.'
      },
      {
        q: 'How do I download my purchased prompts?',
        a: 'Go to your Dashboard → My Library. All purchased prompts are available for instant download in multiple formats (Markdown, JSON, TXT).'
      },
      {
        q: 'Can I share purchased prompts with my team?',
        a: 'Individual licenses are for personal use only. Team licenses are available for businesses—contact us at team@skillforge.io for custom quotes.'
      }
    ]
  },
  {
    id: 'selling',
    title: 'Selling Prompts',
    questions: [
      {
        q: 'How do I start selling prompts?',
        a: 'Create an account, complete your seller profile, and click "Sell Your Prompts" to upload your first prompt. Our team reviews submissions within 48 hours.'
      },
      {
        q: 'How much can I earn?',
        a: 'Sellers keep 70% of each sale. Top-performing sellers on our Pro plan earn 80%. There is no cap on earnings—some creators make $10k+ monthly!'
      },
      {
        q: 'When do I get paid?',
        a: 'Payouts are processed weekly (every Friday) for sellers with $50+ balance. Options include Stripe bank transfer, PayPal, or crypto (ETH/USDC).'
      },
      {
        q: 'What prompts sell best?',
        a: 'Currently, coding/development prompts, SEO/content marketing, and productivity workflows are top sellers. Focus on specificity and measurable results.'
      },
      {
        q: 'Can I update my prompts after publishing?',
        a: 'Yes! You can update prompts at any time. All previous buyers will see the latest version automatically. Major changes are notified to previous buyers.'
      }
    ]
  },
  {
    id: 'payments',
    title: 'Payments & Refunds',
    questions: [
      {
        q: 'Is my payment information secure?',
        a: 'Absolutely. We use Stripe for all payments—your card details never touch our servers. Crypto payments are processed securely via our payment partners.'
      },
      {
        q: 'Do you offer subscription plans?',
        a: 'Yes! Our Pro subscription ($19/month) includes unlimited prompt downloads, early access to new releases, and 10% off all marketplace purchases.'
      },
      {
        q: 'How do refunds work for subscriptions?',
        a: 'Pro subscribers can cancel anytime. Refunds are prorated—if you cancel mid-billing cycle, you will have access until the period ends. No partial month refunds.'
      },
      {
        q: 'Can I tip a seller?',
        a: 'Yes! During checkout, you can add an optional tip (5-20%) to support your favorite creators directly.'
      }
    ]
  },
  {
    id: 'technical',
    title: 'Technical Questions',
    questions: [
      {
        q: 'What formats are prompts available in?',
        a: 'Most prompts come in Markdown (.md), Plain Text (.txt), and JSON (.json) formats. Some include compatible config files for specific platforms.'
      },
      {
        q: 'Do prompts work with all AI models?',
        a: 'Each prompt lists compatible models (GPT-4, Claude, Gemini, etc.). We test prompts across major models, but results may vary based on the model version.'
      },
      {
        q: 'How do I import prompts into my AI tool?',
        a: 'Most AI tools (ChatGPT, Claude, etc.) accept copy-paste. For API integration, use the provided JSON format. We also offer browser extensions for one-click import.'
      },
      {
        q: 'Can I request a custom prompt?',
        a: 'Yes! Use our "Request Custom Prompt" feature. Describe your needs, and our community of sellers can submit custom solutions. Fees vary by complexity.'
      },
      {
        q: 'Do you offer enterprise solutions?',
        a: 'Yes. Contact enterprise@skillforge.io for custom plans including bulk licensing, custom integrations, dedicated support, and white-label options.'
      }
    ]
  }
];

export default function FAQPage() {
  const [openCategory, setOpenCategory] = useState<string | null>('buying');
  const [openQuestion, setOpenQuestion] = useState<string | null>(null);

  const toggleCategory = (id: string) => {
    setOpenCategory(openCategory === id ? null : id);
  };

  const toggleQuestion = (id: string) => {
    setOpenQuestion(openQuestion === id ? null : id);
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-violet-600 to-fuchsia-600 py-20">
        <div className="container mx-auto px-4">
          <h1 className="text-5xl font-bold mb-4">Frequently Asked Questions</h1>
          <p className="text-xl text-violet-100 max-w-2xl">
            Everything you need to know about buying, selling, and using prompts on SkillForge
          </p>
        </div>
      </div>

      {/* FAQ Content */}
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-3xl mx-auto space-y-4">
          {faqCategories.map((category) => (
            <div key={category.id} className="border border-gray-800 rounded-xl overflow-hidden bg-gray-900/50">
              {/* Category Header */}
              <button
                onClick={() => toggleCategory(category.id)}
                className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-gray-800/50 transition-colors"
              >
                <span className="text-lg font-semibold">{category.title}</span>
                <svg
                  className={`w-5 h-5 text-gray-400 transform transition-transform ${
                    openCategory === category.id ? 'rotate-180' : ''
                  }`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {/* Questions */}
              {openCategory === category.id && (
                <div className="border-t border-gray-800">
                  {category.questions.map((item, index) => (
                    <div key={index} className={`border-b border-gray-800 last:border-b-0 ${index !== 0 ? 'border-t' : ''}`}>
                      <button
                        onClick={() => toggleQuestion(`${category.id}-${index}`)}
                        className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-gray-800/30 transition-colors"
                      >
                        <span className="text-gray-300 pr-4">{item.q}</span>
                        <svg
                          className={`w-4 h-4 text-gray-500 flex-shrink-0 transform transition-transform ${
                            openQuestion === `${category.id}-${index}` ? 'rotate-180' : ''
                          }`}
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </button>
                      {openQuestion === `${category.id}-${index}` && (
                        <div className="px-6 pb-4 text-gray-400 leading-relaxed">
                          {item.a}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Contact CTA */}
        <div className="mt-16 text-center">
          <p className="text-gray-400 mb-4">Can not find what you are looking for?</p>
          <a
            href="mailto:support@skillforge.io"
            className="inline-flex items-center px-6 py-3 bg-violet-600 hover:bg-violet-700 text-white font-semibold rounded-lg transition-colors"
          >
            Contact Support
          </a>
        </div>
      </div>
    </div>
  );
}
