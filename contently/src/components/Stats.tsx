interface Stat {
  value: string;
  label: string;
}

const stats: Stat[] = [
  {
    value: '9',
    label: 'SOCIAL PLATFORMS SUPPORTED',
  },
  {
    value: '1.2M+',
    label: 'POSTS PUBLISHED BY USERS',
  },
  {
    value: '2 min',
    label: 'AVERAGE TIME TO POST EVERYWHERE',
  },
];

export default function Stats() {
  return (
    <section className="py-16 lg:py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-12">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-white border border-gray-200 rounded-2xl p-8 text-center hover:border-gray-300 transition-colors"
            >
              <p className="text-4xl lg:text-5xl font-bold text-gray-900 mb-2">
                {stat.value}
              </p>
              <p className="text-xs font-medium text-gray-500 tracking-wider uppercase">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <div className="text-center">
          <a
            href="/signup"
            className="btn-primary text-base inline-flex items-center"
          >
            Try it for free
            <svg
              className="w-4 h-4 ml-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
