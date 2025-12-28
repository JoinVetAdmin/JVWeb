import Image from "next/image";
import { Button } from "../ui/button";
import Link from "next/link";
import { Mail, Phone, ArrowRight, Play, Shield, Users, Clock } from "lucide-react";
import { useState, useEffect } from "react";

const FloatingHeader = () => (
  <header className="fixed top-0 left-0 w-full z-50 bg-white/95 backdrop-blur-md border-b border-blue-100/50 shadow-lg">
    <div className="container mx-auto flex flex-col md:flex-row md:items-center justify-between px-4 py-4 gap-3">
      <div className="flex flex-col md:flex-row md:items-center gap-3 md:gap-8">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="flex items-center justify-center">
            <Image src="/JVLogo.png" alt="JoinVet Logo" width={108} height={108} />
          </div>

        </Link>
        <div className="hidden lg:flex items-center gap-6 text-sm">
          <div className="flex items-center gap-2 text-blue-600">
            <Phone className="w-4 h-4" />
            <span className="font-medium">(+1) 234-567-8901</span>
          </div>
          <div className="flex items-center gap-2 text-blue-600">
            <Mail className="w-4 h-4" />
            <span className="font-medium">info@joinvet.com</span>
          </div>
        </div>
      </div>
      <div className="flex gap-3">
        <Link href="/auth/signin">
          <Button variant="outline" className="border-blue-600 text-blue-600 hover:bg-blue-50 font-medium">
            Sign In
          </Button>
        </Link>
        <Link href="/auth/register">
          <Button className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:from-blue-700 hover:to-indigo-700 font-medium shadow-lg hover:shadow-xl transition-all duration-300">
            Get Started
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </Link>
      </div>
    </div>
  </header>
);

const FeatureCard = ({ icon: Icon, title, description }: { icon: React.ComponentType<{ className?: string }>; title: string; description: string }) => (
  <div className="flex items-start gap-4 p-4 rounded-xl bg-white/80 backdrop-blur-sm border border-blue-100/50 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-r from-blue-500 to-indigo-500 text-white shadow-lg">
      <Icon className="h-6 w-6" />
    </div>
    <div>
      <h3 className="font-semibold text-gray-900 mb-1">{title}</h3>
      <p className="text-sm text-gray-600">{description}</p>
    </div>
  </div>
);

const LandingPageHero = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 relative overflow-hidden">
      <FloatingHeader />

      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 h-32 w-32 rounded-full bg-blue-200 opacity-20 animate-bounce" style={{ animationDelay: '0s' }}></div>
        <div className="absolute top-40 right-20 h-24 w-24 rounded-full bg-indigo-200 opacity-20 animate-bounce" style={{ animationDelay: '1s' }}></div>
        <div className="absolute bottom-20 left-20 h-20 w-20 rounded-full bg-purple-200 opacity-20 animate-bounce" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="container mx-auto px-4 pt-24 pb-16">
        <div className="flex flex-col lg:flex-row items-center gap-16 min-h-[calc(100vh-6rem)]">
          {/* Left Content */}
          <div className="flex-1 text-center lg:text-left space-y-8">
            <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 text-blue-700 text-sm font-medium mb-6">
                <Shield className="h-4 w-4" />
                Trusted by 10,000+ Pet Owners
              </div>

              <h1 className="text-5xl lg:text-7xl font-bold mb-6 leading-tight">
                <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                  Modern Pet Care
                </span>
                <br />
                <span className="text-gray-900">at Your Fingertips</span>
              </h1>

              <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto lg:mx-0">
                Connect with licensed veterinarians instantly through our secure telehealth platform.
                Get expert care for your pets from the comfort of your home, 24/7.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Button asChild size="lg" className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:from-blue-700 hover:to-indigo-700 font-bold shadow-lg hover:shadow-xl transition-all duration-300">
                  <Link href="/auth/register">
                    Start Free Consultation
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button variant="outline" size="lg" className="border-2 border-blue-600 text-blue-600 hover:bg-blue-50 font-bold">
                  <Play className="mr-2 h-5 w-5" />
                  Watch Demo
                </Button>
              </div>
            </div>

            {/* Feature Cards */}
            <div className={`grid grid-cols-1 md:grid-cols-3 gap-4 mt-12 transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              <FeatureCard
                icon={Clock}
                title="24/7 Availability"
                description="Get help anytime, day or night"
              />
              <FeatureCard
                icon={Users}
                title="Expert Vets"
                description="Licensed professionals at your service"
              />
              <FeatureCard
                icon={Shield}
                title="Secure & Private"
                description="HIPAA compliant platform"
              />
            </div>
          </div>

          {/* Right Content - Hero Image */}
          <div className="flex-1 flex justify-center lg:justify-end">
            <div className={`relative transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}>
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-r from-blue-400 to-indigo-400 rounded-3xl blur-xl opacity-20 animate-pulse"></div>
                <div className="relative bg-white rounded-3xl p-2 shadow-2xl">
                  <Image
                    src="/images/pet-telehealth-hero.jpeg"
                    alt="Telehealth consultation with pet"
                    width={600}
                    height={700}
                    className="w-full max-w-lg h-auto rounded-2xl object-cover"
                    priority
                  />
                </div>

                {/* Floating Stats Card */}
                <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-4 shadow-xl border border-blue-100">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-100">
                      <Image src="/JVLogo.png" alt="JoinVet Logo" width={24} height={24} />
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-gray-900">98%</div>
                      <div className="text-sm text-gray-600">Satisfaction Rate</div>
                    </div>
                  </div>
                </div>

                {/* Floating Time Card */}
                <div className="absolute -top-6 -right-6 bg-white rounded-2xl p-4 shadow-xl border border-blue-100">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100">
                      <Clock className="h-6 w-6 text-blue-600" />
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-gray-900">5min</div>
                      <div className="text-sm text-gray-600">Average Wait</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LandingPageHero; 