import { ArrowRight, Calendar, Grid3X3, Zap, Sparkles, BarChart3, Brain } from 'lucide-react';
import Link from 'next/link';

interface Feature {
  id: string;
  badge: string;
  badgeIcon: React.ReactNode;
  title: string;
  titleHighlight: string;
  description: string;
  primaryCta: string;
  primaryCtaLink: string;
  secondaryCta?: string;
  secondaryCtaLink?: string;
  imagePosition: 'left' | 'right';
}

const features: Feature[] = [
  {
    id: 'content-management',
    badge: 'CONTENT MANAGEMENT',
    badgeIcon: <Grid3X3 className="w-4 h-4" />,
    title: 'Manage content',
    titleHighlight: 'efficiently',
    description:
      'View all your scheduled and published posts in one place. Track what\'s been posted, edit upcoming posts, and stay on top of your content strategy.',
    primaryCta: 'Get started',
    primaryCtaLink: '/signup',
    secondaryCta: 'See pricing',
    secondaryCtaLink: '/pricing',
    imagePosition: 'right',
  },
  {
    id: 'scheduling',
    badge: 'SCHEDULING',
    badgeIcon: <Calendar className="w-4 h-4" />,
    title: 'Schedule posts',
    titleHighlight: 'effortlessly',
    description:
      'Plan your content strategy ahead of time. Schedule posts across all platforms. Customize your posts perfectly per platform. Queue up your posts and let Contently handle the rest.',
    primaryCta: 'Start scheduling',
    primaryCtaLink: '/signup',
    secondaryCta: 'View demo',
    secondaryCtaLink: '/demo',
    imagePosition: 'left',
  },
  {
    id: 'cross-posting',
    badge: 'CROSS-POSTING',
    badgeIcon: <Zap className="w-4 h-4" />,
    title: 'Post to all platforms',
    titleHighlight: 'instantly',
    description:
      'Publish everywhere in 30 seconds, not 30 minutes. Manage all your personal and brand accounts without switching back and forth. Connect your social media accounts and publish your content across all platforms with a single click – no learning curve required.',
    primaryCta: 'Start posting',
    primaryCtaLink: '/signup',
    secondaryCta: 'View platforms',
    secondaryCtaLink: '/platforms',
    imagePosition: 'right',
  },
  {
    id: 'ai-generation',
    badge: 'AI-POWERED',
    badgeIcon: <Sparkles className="w-4 h-4" />,
    title: 'Generate captions',
    titleHighlight: 'with AI',
    description:
      'Stop staring at a blank screen. Our AI analyzes your content and generates engaging captions, hooks, and hashtags tailored to each platform. Trained on what works, personalized to your voice.',
    primaryCta: 'Try AI features',
    primaryCtaLink: '/signup',
    secondaryCta: 'Learn more',
    secondaryCtaLink: '/ai',
    imagePosition: 'left',
  },
  {
    id: 'analytics',
    badge: 'ANALYTICS',
    badgeIcon: <BarChart3 className="w-4 h-4" />,
    title: 'Track performance',
    titleHighlight: 'inline',
    description:
      'No more switching to a separate dashboard. See how each post is performing right where you create it. Understand what works with plain-language AI insights attached directly to your content.',
    primaryCta: 'See analytics',
    primaryCtaLink: '/signup',
    secondaryCta: 'View demo',
    secondaryCtaLink: '/demo',
    imagePosition: 'right',
  },
  {
    id: 'learning',
    badge: 'SMART LEARNING',
    badgeIcon: <Brain className="w-4 h-4" />,
    title: 'AI that learns',
    titleHighlight: 'from you',
    description:
      'Contently gets smarter with every post. It learns what hooks work, what times perform best, and suggests improvements based on your actual results. Your content strategy, continuously optimized.',
    primaryCta: 'Get started',
    primaryCtaLink: '/signup',
    imagePosition: 'left',
  },
];

// Placeholder for feature images/mockups
function FeatureMockup({ feature }: { feature: Feature }) {
  const mockupStyles: Record<string, { bg: string; icon: React.ReactNode }> = {
    'content-management': {
      bg: 'from-emerald-50 to-green-100',
      icon: <Grid3X3 className="w-16 h-16 text-emerald-500" />,
    },
    'scheduling': {
      bg: 'from-blue-50 to-indigo-100',
      icon: <Calendar className="w-16 h-16 text-blue-500" />,
    },
    'cross-posting': {
      bg: 'from-violet-50 to-purple-100',
      icon: <Zap className="w-16 h-16 text-violet-500" />,
    },
    'ai-generation': {
      bg: 'from-amber-50 to-orange-100',
      icon: <Sparkles className="w-16 h-16 text-amber-500" />,
    },
    'analytics': {
      bg: 'from-cyan-50 to-teal-100',
      icon: <BarChart3 className="w-16 h-16 text-cyan-500" />,
    },
    'learning': {
      bg: 'from-pink-50 to-rose-100',
      icon: <Brain className="w-16 h-16 text-pink-500" />,
    },
  };

  const style = mockupStyles[feature.id] || mockupStyles['content-management'];

  return (
    <div className={`bg-gradient-to-br ${style.bg} rounded-2xl p-8 aspect-[4/3] flex items-center justify-center shadow-lg`}>
      <div className="bg-white rounded-xl shadow-xl p-8 w-full max-w-sm">
        <div className="flex items-center gap-3 mb-4">
          {style.icon}
          <div>
            <div className="h-3 w-24 bg-gray-200 rounded mb-2"></div>
            <div className="h-2 w-16 bg-gray-100 rounded"></div>
          </div>
        </div>
        <div className="space-y-3">
          <div className="h-3 w-full bg-gray-100 rounded"></div>
          <div className="h-3 w-5/6 bg-gray-100 rounded"></div>
          <div className="h-3 w-4/6 bg-gray-100 rounded"></div>
        </div>
        <div className="mt-6 flex gap-2">
          <div className="h-8 w-20 bg-primary/20 rounded-full"></div>
          <div className="h-8 w-16 bg-gray-100 rounded-full"></div>
        </div>
      </div>
    </div>
  );
}

// Platform connection visualization
function PlatformNetwork() {
  return (
    <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-8 aspect-[4/3] flex items-center justify-center">
      <div className="relative w-64 h-64">
        {/* Center hub */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-white rounded-full shadow-lg flex items-center justify-center border-2 border-primary z-10">
          <Zap className="w-8 h-8 text-primary" />
        </div>
        
        {/* User icon */}
        <div className="absolute top-1/2 left-0 transform -translate-y-1/2 -translate-x-1/2 w-12 h-12 bg-white rounded-full shadow-md flex items-center justify-center">
          <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
        </div>
        
        {/* Platform icons positioned around */}
        {[
          { angle: 0, icon: '📘', label: 'Facebook' },
          { angle: 60, icon: '📸', label: 'Instagram' },
          { angle: 120, icon: '🐦', label: 'Twitter' },
          { angle: 180, icon: '💼', label: 'LinkedIn' },
          { angle: 240, icon: '🎵', label: 'TikTok' },
        ].map((platform, i) => {
          const x = Math.cos((platform.angle * Math.PI) / 180) * 100 + 128;
          const y = Math.sin((platform.angle * Math.PI) / 180) * 100 + 128;
          return (
            <div
              key={i}
              className="absolute w-12 h-12 bg-white rounded-full shadow-md flex items-center justify-center text-xl"
              style={{ left: `${x - 24}px`, top: `${y - 24}px` }}
            >
              {platform.icon}
            </div>
          );
        })}
        
        {/* Connection lines */}
        <svg className="absolute inset-0 w-full h-full" style={{ zIndex: 0 }}>
          {[0, 60, 120, 180, 240].map((angle, i) => {
            const x = Math.cos((angle * Math.PI) / 180) * 80 + 128;
            const y = Math.sin((angle * Math.PI) / 180) * 80 + 128;
            return (
              <line
                key={i}
                x1="128"
                y1="128"
                x2={x}
                y2={y}
                stroke="#e5e7eb"
                strokeWidth="2"
              />
            );
          })}
        </svg>
      </div>
    </div>
  );
}

export default function Features() {
  return (
    <section id="features" className="py-16 lg:py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {features.map((feature) => (
          <div
            key={feature.id}
            className={`flex flex-col gap-12 lg:gap-20 items-center mb-24 lg:mb-32 last:mb-0 ${
              feature.imagePosition === 'left' ? 'lg:flex-row-reverse' : 'lg:flex-row'
            }`}
          >
            {/* Content */}
            <div className="flex-1 max-w-xl">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 text-primary text-sm font-semibold tracking-wider mb-6">
                {feature.badgeIcon}
                {feature.badge}
              </div>

              {/* Title */}
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
                {feature.title}
                <br />
                <span className="text-primary">{feature.titleHighlight}</span>
              </h2>

              {/* Description */}
              <p className="text-gray-500 text-lg leading-relaxed mb-8">
                {feature.description}
              </p>

              {/* CTAs */}
              <div className="flex flex-wrap gap-4">
                <Link
                  href={feature.primaryCtaLink}
                  className="btn-primary text-sm"
                >
                  {feature.primaryCta}
                  <ArrowRight className="w-4 h-4 ml-1" />
                </Link>
                {feature.secondaryCta && (
                  <Link
                    href={feature.secondaryCtaLink || '#'}
                    className="btn-secondary text-sm"
                  >
                    {feature.secondaryCta}
                  </Link>
                )}
              </div>
            </div>

            {/* Image/Mockup */}
            <div className="flex-1 w-full max-w-xl">
              {feature.id === 'cross-posting' ? (
                <PlatformNetwork />
              ) : (
                <FeatureMockup feature={feature} />
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
