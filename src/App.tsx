import { useState, useEffect } from 'react';
import { Menu, X, Instagram } from 'lucide-react';
import heroGraffiti from '../HERO GRAFFITI.jpeg';
import studioLogo from '../STUDIO 08 LOGO.png';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-white text-black overflow-x-hidden">
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          isScrolled ? 'bg-black shadow-lg' : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center space-x-3">
              <img
                src={studioLogo}
                alt="STUDIO 08 logo"
                className="h-10 w-10 object-contain"
              />
              <h1 className="text-2xl font-bold tracking-wider text-white">
                S T U D I O 08
              </h1>
            </div>

            <div className="hidden md:flex space-x-8">
              {['About', 'Classes', 'Membership', 'Gallery', 'Contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className="text-white hover:text-gray-300 transition-colors duration-200 font-medium"
                >
                  {item}
                </button>
              ))}
            </div>

            <button
              className="md:hidden text-white"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden bg-black">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {['About', 'Classes', 'Membership', 'Gallery', 'Contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className="block w-full text-left px-3 py-2 text-white hover:bg-gray-900 transition-colors"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      <section
        className="relative h-screen flex items-center justify-center bg-black text-white overflow-hidden"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url(${heroGraffiti})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="text-center z-10 px-4">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-widest mb-6 animate-fade-in">
            S T U D I O 08
          </h1>
          <p className="text-2xl md:text-4xl font-light mb-4 tracking-wide">
            Create Your OUVRE
          </p>
          <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto font-light">
            Join the ultimate wrestling and fitness community. Train. Compete. Transform.
          </p>
          <button
            onClick={() => scrollToSection('footer')}
            className="bg-white text-black px-10 py-4 text-lg font-bold hover:bg-gray-200 transition-all duration-300 transform hover:scale-105"
          >
            Book Your Free Trial
          </button>
        </div>
      </section>

      <section id="about" className="py-20 bg-white text-black">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-black mb-6 tracking-tight">
                Your Journey Begins Here
              </h2>
              <p className="text-lg leading-relaxed mb-6">
                At <span className="font-bold">S T U D I O 08</span>, we believe that every athlete has a unique masterpiece within them.
                Our mission is to help you <span className="font-bold">Create Your OUVRE</span> – your life's work, your personal
                legacy of strength, discipline, and excellence.
              </p>
              <p className="text-lg leading-relaxed mb-6">
                We're not just a gym. We're a community of warriors, dreamers, and champions who push each other to new heights.
                Whether you're stepping onto the mat for the first time or you're a seasoned competitor, we provide world-class
                training in wrestling, Brazilian Jiu-Jitsu, and functional fitness.
              </p>
              <p className="text-lg leading-relaxed">
                Our coaches are dedicated professionals who've competed at the highest levels. Our facility is equipped with
                professional-grade equipment. But most importantly, our culture is built on respect, growth, and the relentless
                pursuit of becoming your best self.
              </p>
            </div>
            <div className="relative">
              <img
                src="/574733975_17890190901390571_1496054305592677672_n.jpg"
                alt="Studio 08 training space"
                className="w-full h-auto shadow-2xl"
              />
              <div className="absolute -bottom-6 -left-6 w-48 h-48 bg-black flex items-center justify-center">
                <div className="text-center text-white">
                  <div className="text-4xl font-black">08</div>
                  <div className="text-sm font-light tracking-widest">STUDIO</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="classes" className="py-20 bg-black text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-black mb-4 text-center tracking-tight">
            Programs & Classes
          </h2>
          <p className="text-center text-xl mb-12 font-light">
            Find the perfect path for your journey
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: 'Kids Program',
                age: 'Ages 5-12',
                description: 'Build confidence, discipline, and coordination through age-appropriate wrestling and grappling fundamentals. Our kids program focuses on fun, safety, and character development.',
              },
              {
                title: 'Teens Program',
                age: 'Ages 13-17',
                description: 'Competitive training for young athletes. Develop technical skills, strength, and mental toughness while preparing for tournaments and building lifelong friendships.',
              },
              {
                title: 'Adult Beginner',
                age: '18+',
                description: 'Never too late to start. Learn the fundamentals of wrestling and jiu-jitsu in a supportive, beginner-friendly environment. Get fit while learning real self-defense skills.',
              },
              {
                title: 'Advanced Training',
                age: 'All Ages',
                description: 'For experienced grapplers and competitors. High-intensity drilling, live sparring, and competition preparation with our elite coaching staff.',
              },
              {
                title: 'Open Mat',
                age: 'All Levels',
                description: 'Freestyle training sessions where all skill levels come together to drill techniques, roll, and learn from each other in a relaxed atmosphere.',
              },
              {
                title: 'Private Coaching',
                age: 'Custom',
                description: 'One-on-one attention tailored to your specific goals. Perfect for rapid skill development, competition prep, or specialized technique work.',
              },
            ].map((program, index) => (
              <div
                key={index}
                className="bg-white text-black p-8 hover:transform hover:scale-105 transition-all duration-300 border-4 border-white hover:border-gray-300"
              >
                <h3 className="text-2xl font-black mb-2">{program.title}</h3>
                <p className="text-sm font-bold mb-4 text-gray-600">{program.age}</p>
                <p className="leading-relaxed">{program.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="membership" className="py-20 bg-white text-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-black mb-4 text-center tracking-tight">
            Membership Options
          </h2>
          <p className="text-center text-xl mb-12 font-light">
            Invest in yourself
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: 'Drop-In',
                price: '$25',
                period: 'per class',
                features: [
                  'Access to any single class',
                  'No commitment required',
                  'Try before you commit',
                  'All equipment provided',
                ],
              },
              {
                name: 'Monthly Unlimited',
                price: '600 EGP',
                period: 'per month',
                features: [
                  'Unlimited class access',
                  'Open mat sessions included',
                  'Access to all programs',
                  'Community events',
                  'Discounted private lessons',
                ],
                featured: true,
              },
              {
                name: 'Premium',
                price: '$250',
                period: 'per month',
                features: [
                  'Everything in Monthly',
                  '2 private lessons per month',
                  'Priority class registration',
                  'Exclusive workshops',
                  'Competition team access',
                  'Nutrition guidance',
                ],
              },
            ].map((tier, index) => (
              <div
                key={index}
                className={`p-8 border-4 ${
                  tier.featured
                    ? 'bg-black text-white border-black transform scale-105'
                    : 'bg-white text-black border-black'
                } hover:transform hover:scale-110 transition-all duration-300`}
              >
                <h3 className="text-2xl font-black mb-2">{tier.name}</h3>
                <div className="mb-6">
                  <span className="text-5xl font-black">{tier.price}</span>
                  <span className="text-lg">/{tier.period}</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {tier.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start">
                      <span className="mr-2">•</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => scrollToSection('footer')}
                  className={`w-full py-3 font-bold transition-all duration-300 ${
                    tier.featured
                      ? 'bg-white text-black hover:bg-gray-200'
                      : 'bg-black text-white hover:bg-gray-800'
                  }`}
                >
                  Join Today
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="gallery" className="py-20 bg-black text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-black mb-4 text-center tracking-tight">
            Our Community
          </h2>
          <p className="text-center text-xl mb-12 font-light">
            Where masterpieces are made
          </p>

          <div className="grid md:grid-cols-2 gap-6 mb-16">
            <img
              src="/snapinsta.to_559160229_17883036534390571_1715008969759116860_n.jpg"
              alt="Athlete training"
              className="w-full h-96 object-cover hover:opacity-90 transition-opacity"
            />
            <img
              src="/476962200_17852711808390571_8571845236171983266_n.jpg"
              alt="Training space"
              className="w-full h-96 object-cover hover:opacity-90 transition-opacity"
            />
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                quote: "S T U D I O 08 transformed my life. I came in as a complete beginner and now I'm competing at the state level. The coaches genuinely care about your progress.",
                name: 'Marcus Thompson',
                role: 'Adult Member, 2 years',
              },
              {
                quote: "Best decision I made for my son. He's more confident, disciplined, and focused in school. The community here is like a second family to us.",
                name: 'Sarah Martinez',
                role: 'Parent of Youth Member',
              },
              {
                quote: "After training at multiple gyms, I can say this is the real deal. World-class instruction, incredible training partners, and an atmosphere that pushes you to excel.",
                name: 'David Chen',
                role: 'Competitive Athlete',
              },
            ].map((testimonial, index) => (
              <div key={index} className="bg-white text-black p-8">
                <p className="text-lg mb-6 leading-relaxed">"{testimonial.quote}"</p>
                <div className="border-t-2 border-black pt-4">
                  <p className="font-black">{testimonial.name}</p>
                  <p className="text-sm text-gray-600">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer id="footer" className="bg-black text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid gap-8 md:grid-cols-2 items-start">
          <div className="text-center md:text-left">
            <h2 className="text-3xl font-black tracking-widest mb-2">S T U D I O 08</h2>
            <p className="text-sm font-light tracking-wide">Create Your OUVRE</p>
            <p className="mt-4 text-sm">© 2024 Studio 08. All rights reserved.</p>
          </div>
          <div className="text-sm space-y-4 md:text-right">
            <h3 className="text-xl font-black">Get In Touch</h3>
                  <div>
                    <p className="font-bold">Location</p>
              <p>عند سوبر بورسعيد-بورفؤاد ماركت ممدوح بجوار قسم اول</p>
                </div>
                  <div>
                    <p className="font-bold">Phone</p>
                    <p>(555) 123-4567</p>
                  </div>
            <div>
              <p className="font-bold">Follow Us</p>
              <a
                href="https://www.instagram.com/oviii.08/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center bg-white text-black px-4 py-2 font-semibold hover:bg-gray-200 transition-colors"
              >
                <Instagram size={20} className="mr-2" />
                <span>@oviii.08</span>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
