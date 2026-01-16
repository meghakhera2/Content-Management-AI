import { Star } from 'lucide-react';

interface Testimonial {
  id: number;
  content: string;
  author: string;
  handle: string;
  avatar: string;
  highlighted?: string[];
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    content: "Contently is amazing, makes my life so much easier!",
    author: "Julian",
    handle: "@BuiltByJulian",
    avatar: "/avatars/julian.jpg",
    highlighted: ["makes my life so much easier!"],
  },
  {
    id: 2,
    content: "I wanted to say thank you for creating Contently. Your content studio has saved me WEEKS of time in literally less than a couple hours. This software is goated brotha.",
    author: "Dominick",
    handle: "@dominickbdiaz",
    avatar: "/avatars/dominick.jpg",
    highlighted: ["saved me WEEKS of time"],
  },
  {
    id: 3,
    content: "Thank u for making this!!!! All current scheduling tools are so complicated and overwhelming. This is exactly what I needed.",
    author: "Sarah",
    handle: "@sarahcreates",
    avatar: "/avatars/sarah.jpg",
    highlighted: ["exactly what I needed"],
  },
  {
    id: 4,
    content: "The AI caption generator alone is worth it. I used to spend 30 minutes writing captions, now it takes 30 seconds.",
    author: "Marcus",
    handle: "@marcusbuilds",
    avatar: "/avatars/marcus.jpg",
    highlighted: ["30 seconds"],
  },
];

function StarRating() {
  return (
    <div className="flex gap-0.5">
      {[...Array(5)].map((_, i) => (
        <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
      ))}
    </div>
  );
}

function HighlightedText({ text, highlights }: { text: string; highlights?: string[] }) {
  if (!highlights || highlights.length === 0) {
    return <span>{text}</span>;
  }

  const result = text;
  const elements: React.ReactNode[] = [];
  let lastIndex = 0;

  highlights.forEach((highlight) => {
    const index = result.indexOf(highlight);
    if (index !== -1) {
      if (index > lastIndex) {
        elements.push(result.substring(lastIndex, index));
      }
      elements.push(
        <span key={highlight} className="bg-accent-yellow px-1 rounded">
          {highlight}
        </span>
      );
      lastIndex = index + highlight.length;
    }
  });

  if (lastIndex < result.length) {
    elements.push(result.substring(lastIndex));
  }

  return <>{elements}</>;
}

// Placeholder avatar component
function AvatarPlaceholder({ name }: { name: string }) {
  const colors = [
    'bg-blue-500',
    'bg-green-500',
    'bg-purple-500',
    'bg-pink-500',
    'bg-indigo-500',
    'bg-teal-500',
  ];
  const colorIndex = name.charCodeAt(0) % colors.length;
  
  return (
    <div className={`w-10 h-10 rounded-full ${colors[colorIndex]} flex items-center justify-center text-white font-semibold text-sm`}>
      {name.charAt(0).toUpperCase()}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section id="reviews" className="py-16 lg:py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900">
            Contently is loved by{' '}
            <span className="text-primary">2,847 creators</span>.
          </h2>
          <p className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mt-2">
            Here&apos;s what they are saying.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {/* Featured testimonial with image */}
          <div className="md:row-span-2 bg-gray-100 rounded-2xl overflow-hidden">
            <div className="h-64 md:h-full bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center">
              <div className="text-6xl">🎬</div>
            </div>
          </div>

          {/* Regular testimonials */}
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow"
            >
              <StarRating />
              <p className="mt-4 text-gray-700 text-sm leading-relaxed">
                <HighlightedText
                  text={testimonial.content}
                  highlights={testimonial.highlighted}
                />
              </p>
              <div className="mt-4 flex items-center gap-3">
                <AvatarPlaceholder name={testimonial.author} />
                <div>
                  <p className="font-semibold text-gray-900 text-sm">
                    {testimonial.author}
                  </p>
                  <p className="text-gray-500 text-xs">{testimonial.handle}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
