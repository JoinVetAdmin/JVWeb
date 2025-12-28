import { useState, useEffect } from "react";
import {
  Video,
  Stethoscope,
  Clock,
  Shield,
  FileText,
  MessageCircle,
  Heart,
  Zap,
  ArrowRight,
  CheckCircle
} from "lucide-react";
import { Button } from "../ui/button";
import Link from "next/link";

const services = [
  {
    icon: Video,
    title: "Video Consultations",
    description: "Connect with licensed veterinarians through secure video calls from anywhere.",
    features: ["HD video quality", "Screen sharing", "Recording available"],
    color: "from-blue-500 to-indigo-500"
  },
  {
    icon: Stethoscope,
    title: "Expert Diagnosis",
    description: "Get professional medical advice and treatment plans from experienced vets.",
    features: ["Specialized care", "Treatment plans", "Follow-up care"],
    color: "from-green-500 to-emerald-500"
  },
  {
    icon: Clock,
    title: "24/7 Emergency Care",
    description: "Round-the-clock emergency consultations when your pet needs immediate attention.",
    features: ["Instant access", "Emergency protocols", "Quick response"],
    color: "from-red-500 to-pink-500"
  },
  {
    icon: Shield,
    title: "Secure & Private",
    description: "HIPAA-compliant platform ensuring your pet&apos;s medical information stays private.",
    features: ["Data encryption", "HIPAA compliant", "Secure storage"],
    color: "from-purple-500 to-violet-500"
  },
  {
    icon: FileText,
    title: "Digital Records",
    description: "Access your pet&apos;s complete medical history and prescriptions anytime, anywhere.",
    features: ["Complete history", "Prescriptions", "Vaccination records"],
    color: "from-orange-500 to-amber-500"
  },
  {
    icon: MessageCircle,
    title: "Chat Support",
    description: "Get quick answers to your questions through our secure messaging system.",
    features: ["Instant messaging", "Photo sharing", "Voice messages"],
    color: "from-teal-500 to-cyan-500"
  },
];

const ServiceCard = ({ service, index }: { service: typeof services[0]; index: number }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), index * 200);
    return () => clearTimeout(timer);
  }, [index]);

  return (
    <div
      className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="group relative h-full bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 hover:border-blue-200">
        {/* Background gradient on hover */}
        <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}></div>

        {/* Icon */}
        <div className="relative mb-6">
          <div className={`flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-r ${service.color} text-white shadow-lg group-hover:scale-110 transition-transform duration-300`}>
            <service.icon className="h-8 w-8" />
          </div>
        </div>

        {/* Content */}
        <div className="relative">
          <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors duration-300">
            {service.title}
          </h3>
          <p className="text-gray-600 mb-6 leading-relaxed">
            {service.description}
          </p>

          {/* Features */}
          <div className="space-y-2 mb-6">
            {service.features.map((feature, idx) => (
              <div key={idx} className="flex items-center gap-2 text-sm text-gray-600">
                <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0" />
                <span>{feature}</span>
              </div>
            ))}
          </div>

          {/* Learn More Button */}
          <div className={`transition-all duration-300 ${isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'}`}>
            <Button variant="outline" size="sm" className="w-full border-blue-200 text-blue-600 hover:bg-blue-50 hover:border-blue-300">
              Learn More
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Hover effect overlay */}
        <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}></div>
      </div>
    </div>
  );
};

const ServicesSection = () => {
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

    const element = document.getElementById('services');
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <section id="services" className="py-24 bg-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-100 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-indigo-100 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob" style={{ animationDelay: '2s' }}></div>
        <div className="absolute -bottom-8 left-1/3 w-96 h-96 bg-purple-100 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob" style={{ animationDelay: '4s' }}></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 text-blue-700 text-sm font-medium mb-6">
            <Zap className="h-4 w-4" />
            Our Services
          </div>

          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Comprehensive Pet Care
            <br />
            <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              Telehealth Solutions
            </span>
          </h2>

          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From routine checkups to emergency care, we provide comprehensive veterinary services
            through our secure, user-friendly telehealth platform.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {services.map((service, index) => (
            <ServiceCard key={index} service={service} index={index} />
          ))}
        </div>

        {/* CTA Section */}
        <div className={`text-center transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-3xl p-12 border border-blue-100">
            <div className="flex items-center justify-center mb-6">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg">
                <Heart className="h-8 w-8" />
              </div>
            </div>

            <h3 className="text-3xl font-bold text-gray-900 mb-4">
              Ready to Get Started?
            </h3>

            <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
              Join thousands of pet owners who trust JoinVet for their pet&apos;s healthcare needs.
              Start your first consultation today.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:from-blue-700 hover:to-indigo-700 font-bold shadow-lg hover:shadow-xl transition-all duration-300">
                <Link href="/auth/register">
                  Start Free Consultation
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" className="border-2 border-blue-600 text-blue-600 hover:bg-blue-50 font-bold">
                View Pricing
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection; 