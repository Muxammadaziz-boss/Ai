import { AnimatedHeading } from './components/AnimatedHeading';
import { FadeIn } from './components/FadeIn';

function App() {
  return (
    <div className="relative min-h-screen w-full flex flex-col text-white overflow-hidden bg-black selection:bg-white selection:text-black">
      {/* Video Background */}
      <video
        className="absolute inset-0 w-full h-full object-cover z-0"
        autoPlay
        loop
        muted
        playsInline
        src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260403_050628_c4e32401-fab4-4a27-b7a8-6e9291cd5959.mp4"
      />

      {/* Navbar Container */}
      <header className="relative w-full px-6 md:px-12 lg:px-16 pt-6 z-10">
        <nav className="liquid-glass rounded-xl px-4 py-2 flex items-center justify-between">
          {/* Left: Logo */}
          <div className="text-2xl font-semibold tracking-tight">
            VEX
          </div>

          {/* Center Links (hidden on mobile, visible md+) */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#tarix" className="text-sm text-white hover:text-gray-300 transition-colors duration-200">
              Tarix
            </a>
            <a href="#investitsiya" className="text-sm text-white hover:text-gray-300 transition-colors duration-200">
              Investitsiya
            </a>
            <a href="#qurilish" className="text-sm text-white hover:text-gray-300 transition-colors duration-200">
              Qurilish
            </a>
            <a href="#maslahat" className="text-sm text-white hover:text-gray-300 transition-colors duration-200">
              Maslahat
            </a>
          </div>

          {/* Right Button */}
          <div>
            <a
              href="#chat"
              className="bg-white text-black px-6 py-2 rounded-lg text-sm font-medium hover:bg-gray-100 transition-colors duration-200 inline-block"
            >
              Suhbatni boshlash
            </a>
          </div>
        </nav>
      </header>

      {/* Hero Content (Bottom of viewport) */}
      <main className="relative w-full px-6 md:px-12 lg:px-16 pb-12 lg:pb-16 flex-1 flex flex-col justify-end z-10">
        <div className="lg:grid lg:grid-cols-2 lg:items-end gap-8">
          
          {/* Left Column - Main content */}
          <div className="flex flex-col">
            {/* Heading */}
            <AnimatedHeading
              text={"Kelajakni\ntasavvur va harakat bilan shakllantiramiz."}
              className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-normal mb-4"
              style={{ letterSpacing: '-0.04em' }}
            />

            {/* Subheading */}
            <FadeIn delay={800} duration={1000}>
              <p className="text-base md:text-lg text-gray-300 mb-5 max-w-xl">
                Biz kelajakni belgilab beruvchi g'oyalarni qo'llab-quvvatlaymiz va loyihalar yaratamiz.
              </p>
            </FadeIn>

            {/* Buttons Row */}
            <FadeIn delay={1200} duration={1000}>
              <div className="flex flex-wrap gap-4">
                <a
                  href="#chat"
                  className="bg-white text-black px-8 py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors duration-200 inline-block"
                >
                  Suhbatni boshlash
                </a>
                <a
                  href="#explore"
                  className="liquid-glass border border-white/20 text-white px-8 py-3 rounded-lg font-medium hover:bg-white hover:text-black transition-colors duration-200 inline-block"
                >
                  Hozir o'rganish
                </a>
              </div>
            </FadeIn>
          </div>

          {/* Right Column - Tag */}
          <div className="flex items-end justify-start lg:justify-end mt-8 lg:mt-0">
            <FadeIn delay={1400} duration={1000}>
              <div className="liquid-glass border border-white/20 px-6 py-3 rounded-xl">
                <span className="text-lg md:text-xl lg:text-2xl font-light tracking-wide whitespace-nowrap">
                  Investitsiya. Qurilish. Maslahat.
                </span>
              </div>
            </FadeIn>
          </div>

        </div>
      </main>
    </div>
  );
}

export default App;
