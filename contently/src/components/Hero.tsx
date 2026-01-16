import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

// Social Media Icons as SVG components
const TwitterIcon = () => (
  <svg viewBox="0 0 24 24" className="w-6 h-6" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" className="w-6 h-6">
    <defs>
      <linearGradient id="instagram-gradient" x1="0%" y1="100%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#FFDC80" />
        <stop offset="50%" stopColor="#F56040" />
        <stop offset="100%" stopColor="#833AB4" />
      </linearGradient>
    </defs>
    <rect x="2" y="2" width="20" height="20" rx="5" fill="url(#instagram-gradient)" />
    <circle cx="12" cy="12" r="4" fill="none" stroke="white" strokeWidth="2" />
    <circle cx="17.5" cy="6.5" r="1.5" fill="white" />
  </svg>
);

const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" className="w-6 h-6">
    <rect width="24" height="24" rx="4" fill="#0A66C2" />
    <path d="M8 10v8H5v-8h3zM6.5 8.5a1.5 1.5 0 110-3 1.5 1.5 0 010 3zM19 18h-3v-4c0-1.5-1-2-1.5-2s-1.5.5-1.5 2v4h-3v-8h3v1s1-1 2.5-1c1.5 0 3.5 1 3.5 4v4z" fill="white" />
  </svg>
);

const FacebookIcon = () => (
  <svg viewBox="0 0 24 24" className="w-6 h-6">
    <circle cx="12" cy="12" r="10" fill="#1877F2" />
    <path d="M15.5 8H14c-1 0-1.5.5-1.5 1.5V11h3l-.5 3h-2.5v7h-3v-7H8v-3h1.5V9c0-2 1.5-3.5 3.5-3.5h2.5v2.5z" fill="white" />
  </svg>
);

const TikTokIcon = () => (
  <svg viewBox="0 0 24 24" className="w-6 h-6">
    <rect width="24" height="24" rx="4" fill="#000000" />
    <path d="M16.5 8.5c-1.5 0-2.5-1-2.5-2.5V5h-2v10c0 1.5-1 2.5-2.5 2.5S7 16.5 7 15s1-2.5 2.5-2.5c.3 0 .5 0 .5.1V10c-3 0-5 2-5 5s2 5 5 5 5-2 5-5V9.5c1 .5 2 1 3 1V8.5h-.5z" fill="white" />
  </svg>
);

const YouTubeIcon = () => (
  <svg viewBox="0 0 24 24" className="w-6 h-6">
    <rect width="24" height="24" rx="6" fill="#FF0000" />
    <path d="M10 15l5-3-5-3v6z" fill="white" />
  </svg>
);

const BlueskyIcon = () => (
  <svg viewBox="0 0 24 24" className="w-6 h-6">
    <rect width="24" height="24" rx="4" fill="#0085FF" />
    <path d="M12 6c2 2 4 5 4 7s-1 3-2.5 3c-1 0-1.5-.5-1.5-1.5 0 1-.5 1.5-1.5 1.5C9 16 8 15 8 13s2-5 4-7z" fill="white" />
  </svg>
);

const ThreadsIcon = () => (
  <svg viewBox="0 0 24 24" className="w-6 h-6">
    <circle cx="12" cy="12" r="10" fill="#000000" />
    <path d="M15 9c-1-1-2.5-1.5-4-1.5C9 7.5 7.5 9 7.5 11c0 2 1.5 3.5 3.5 3.5 1 0 2-.3 2.5-1 .5.7 1.5 1 2.5 1 2 0 3.5-1.5 3.5-3.5C19.5 9 18 7.5 16 7.5" stroke="white" strokeWidth="1.5" fill="none" />
  </svg>
);

const PinterestIcon = () => (
  <svg viewBox="0 0 24 24" className="w-6 h-6">
    <circle cx="12" cy="12" r="10" fill="#E60023" />
    <path d="M12 7c-3 0-5 2-5 4.5 0 1.5.5 2.5 2 3-.1-.5 0-1.5.2-2 .2-.5.8-3 .8-3s-.2-.5-.2-1c0-1 .5-1.5 1.2-1.5.5 0 .8.4.8 1 0 .5-.5 1.5-.5 2.5 0 1 .5 1.5 1.5 1.5 2 0 3-2 3-4 0-2-1.5-3.5-4-3.5z" fill="white" />
  </svg>
);

export default function Hero() {
  return (
    <section className="pt-28 pb-16 lg:pt-36 lg:pb-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Social Media Icons Row */}
        <div className="flex items-center justify-center gap-3 mb-10">
          <TwitterIcon />
          <InstagramIcon />
          <LinkedInIcon />
          <FacebookIcon />
          <TikTokIcon />
          <YouTubeIcon />
          <BlueskyIcon />
          <ThreadsIcon />
          <PinterestIcon />
        </div>

        {/* Main Heading */}
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 tracking-tight mb-6">
          The AI-powered content
          <br />
          <span className="text-gray-900">platform</span>{' '}
          <span className="text-primary">for creators</span>
        </h1>

        {/* Subheading */}
        <p className="text-lg sm:text-xl text-gray-500 max-w-2xl mx-auto mb-10">
          For creators, business, and more! Create once, publish everywhere.
          <br className="hidden sm:block" />
          AI handles captions, hooks, and formatting. You focus on creating.
        </p>

        {/* CTA Button */}
        <Link
          href="/signup"
          className="btn-primary text-base inline-flex items-center"
        >
          Try it for free
          <ArrowRight className="w-4 h-4 ml-1" />
        </Link>

        {/* Trust Indicator */}
        <p className="mt-6 text-sm text-gray-400">
          No credit card required • Free plan available
        </p>
      </div>
    </section>
  );
}
