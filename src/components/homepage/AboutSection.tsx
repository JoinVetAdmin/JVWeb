import Image from "next/image";
import { useState, useEffect } from "react";
import { CheckCircle, Heart, Users, Award, ArrowRight } from "lucide-react";
import { Button } from "../ui/button";
import Link from "next/link";

const AboutSection = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry && entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const element = document.getElementById('about');
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, []);

  const features = [
    "Licensed veterinarians with 10+ years experience",
    "HIPAA-compliant secure platform",
    "24/7 emergency care availability",
    "Comprehensive medical records management",
    "Multi-pet household support",
    "Prescription and treatment plans"
  ];

  const stats = [
    { icon: Users, value: "10,000+", label: "Happy Pet Owners", color: "from-blue-500 to-indigo-500" },
    { icon: Heart, value: "98%", label: "Satisfaction Rate", color: "from-green-500 to-emerald-500" },
    { icon: Award, value: "24/7", label: "Emergency Support", color: "from-purple-500 to-violet-500" },
  ];

  return (
    <section id="about" className="py-24 bg-gradient-to-br from-gray-50 to-blue-50 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
        <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-indigo-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          {/* Left Content - Image */}
          <div className="flex-1">
            <div className={`relative transition-all duration-1000 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}`}>
              <div className="relative">
                {/* Background gradient */}
                <div className="absolute -inset-4 bg-gradient-to-r from-blue-400 to-indigo-400 rounded-3xl blur-xl opacity-20 animate-pulse"></div>
                
                {/* Main image */}
                <div className="relative bg-white rounded-3xl p-2 shadow-2xl">
                  <Image 
                    src="/images/feature-consultation.jpg" 
                    alt="Veterinary consultation" 
                    width={600} 
                    height={400} 
                    className="w-full h-auto rounded-2xl object-cover"
                  />
                </div>

                {/* Floating card */}
                <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl p-6 shadow-xl border border-blue-100">
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-r from-green-500 to-emerald-500 text-white">
                      <CheckCircle className="h-6 w-6" />
                    </div>
                    <div>
                      <div className="text-lg font-bold text-gray-900">Expert Care</div>
                      <div className="text-sm text-gray-600">Licensed Professionals</div>
                    </div>
                  </div>
                </div>

                {/* Experience badges */}
                <div className="absolute -top-4 -left-4 bg-white rounded-2xl p-4 shadow-xl border border-blue-100">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-600">15+</div>
                    <div className="text-sm text-gray-600">Years Experience</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Content - Text */}
          <div className="flex-1 space-y-8">
            <div className={`transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 text-blue-700 text-sm font-medium mb-6">
                <Heart className="h-4 w-4" />
                About JoinVet
              </div>
              
              <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                Revolutionizing Pet Care
                <br />
                <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                  Through Technology
                </span>
              </h2>
              
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                JoinVet is a leading telehealth platform that connects pet owners with licensed veterinarians 
                through secure video consultations. We&apos;re committed to making quality pet care accessible, 
                convenient, and affordable for everyone.
              </p>

              {/* Features List */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>

              {/* CTA Button */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild size="lg" className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:from-blue-700 hover:to-indigo-700 font-bold shadow-lg hover:shadow-xl transition-all duration-300">
                  <Link href="/auth/register">
                    Get Started Today
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button variant="outline" size="lg" className="border-2 border-blue-600 text-blue-600 hover:bg-blue-50 font-bold">
                  Learn More
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className={`mt-20 transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center group">
                <div className={`flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-r ${stat.color} text-white shadow-lg mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <stat.icon className="h-10 w-10" />
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection; 