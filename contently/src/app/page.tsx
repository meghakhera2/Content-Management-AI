import {
  Header,
  Hero,
  Testimonials,
  Stats,
  Features,
  Footer,
  ChatBubble,
} from '@/components';

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Testimonials />
        <Stats />
        <Features />
      </main>
      <Footer />
      <ChatBubble />
    </>
  );
}
