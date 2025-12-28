import Image from "next/image";
import { Check, Star, Zap, Crown, Shield, Clock, Users, MessageCircle } from "lucide-react";

const plans = [
  { 
    title: "Monthly Plan", 
    price: "$200", 
    period: "per month",
    img: "/images/cat.jpg", 
    popular: false,
    savings: null,
    features: [
      "Unlimited video consultations",
      "24/7 emergency support",
      "Digital health records",
      "Prescription management",
      "Follow-up care included",
      "Multi-pet support"
    ],
    cta: "Start Monthly Plan",
    gradient: "from-blue-500 to-cyan-500"
  },
  { 
    title: "Annual Plan", 
    price: "$2,300", 
    period: "per year",
    img: "/images/dog.jpg", 
    popular: true,
    savings: "Save $1,100",
    features: [
      "All monthly features included",
      "2 months completely free",
      "Priority appointment booking",
      "Dedicated care coordinator",
      "Annual health reports",
      "Exclusive wellness programs"
    ],
    cta: "Start Annual Plan",
    gradient: "from-purple-500 to-pink-500"
  },
];

const PricingSection = () => (
  <section className="py-24 relative overflow-hidden">
    {/* Background gradient */}
    <div className="absolute inset-0 bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50"></div>
    
    {/* Floating elements */}
    <div className="absolute top-20 right-10 w-24 h-24 bg-emerald-200 rounded-full opacity-20 animate-float"></div>
    <div className="absolute bottom-20 left-10 w-20 h-20 bg-teal-200 rounded-full opacity-20 animate-float-delayed"></div>
    <div className="absolute top-1/2 right-1/4 w-16 h-16 bg-cyan-200 rounded-full opacity-20 animate-float"></div>
    
    <div className="container mx-auto px-4 relative z-10">
      {/* Header */}
      <div className="text-center mb-16">
        <div className="inline-flex items-center gap-2 bg-gradient-to-r from-emerald-600 to-teal-600 text-white px-4 py-2 rounded-full text-sm font-medium mb-4">
          <Crown className="w-4 h-4" />
          Choose Your Plan
        </div>
        <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent mb-4">
          Simple, Transparent Pricing
        </h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Choose the plan that best fits your pet care needs. All plans include our core telehealth services.
        </p>
      </div>

      {/* Pricing Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
        {plans.map((plan, idx) => (
          <div 
            key={idx} 
            className={`group relative ${plan.popular ? 'lg:scale-105' : ''} bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border-2 ${plan.popular ? 'border-emerald-500' : 'border-white/20'}`}
          >
            {/* Popular badge */}
            {plan.popular && (
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-6 py-2 rounded-full text-sm font-medium">
                <Star className="w-4 h-4 inline mr-2" />
                Most Popular
              </div>
            )}

            {/* Card background gradient */}
            <div className={`absolute inset-0 bg-gradient-to-br from-white/50 to-${plan.gradient.split('-')[1]}-50/30 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
            
            <div className="relative z-10">
              {/* Plan image and header */}
              <div className="text-center mb-8">
                <div className="relative w-24 h-24 mx-auto mb-4">
                  <div className={`absolute inset-0 bg-gradient-to-r ${plan.gradient} rounded-full p-1`}>
                    <Image 
                      src={plan.img} 
                      alt={plan.title} 
                      width={96} 
                      height={96} 
                      className="w-full h-full rounded-full object-cover" 
                    />
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.title}</h3>
                {plan.savings && (
                  <div className="inline-flex items-center gap-1 bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-3 py-1 rounded-full text-sm font-medium mb-3">
                    <Zap className="w-4 h-4" />
                    {plan.savings}
                  </div>
                )}
              </div>

              {/* Pricing */}
              <div className="text-center mb-8">
                <div className="flex items-baseline justify-center gap-2">
                  <span className="text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
                    {plan.price}
                  </span>
                  <span className="text-gray-600">{plan.period}</span>
                </div>
              </div>

              {/* Features */}
              <div className="space-y-4 mb-8">
                {plan.features.map((feature, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-6 h-6 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full flex items-center justify-center flex-shrink-0">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>

              {/* CTA Button */}
              <button className={`w-full py-4 px-6 rounded-xl font-semibold text-white transition-all duration-300 transform hover:scale-105 bg-gradient-to-r ${plan.gradient} hover:shadow-lg`}>
                {plan.cta}
              </button>

              {/* Hover effect overlay */}
              <div className={`absolute inset-0 bg-gradient-to-r ${plan.gradient.replace('500', '600')}/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom features */}
      <div className="mt-16 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="text-center">
          <div className="w-16 h-16 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <Shield className="w-8 h-8 text-white" />
          </div>
          <h4 className="font-semibold text-gray-900 mb-2">Secure & Private</h4>
          <p className="text-gray-600 text-sm">HIPAA compliant video consultations</p>
        </div>
        <div className="text-center">
          <div className="w-16 h-16 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <Clock className="w-8 h-8 text-white" />
          </div>
          <h4 className="font-semibold text-gray-900 mb-2">24/7 Availability</h4>
          <p className="text-gray-600 text-sm">Emergency care when you need it</p>
        </div>
        <div className="text-center">
          <div className="w-16 h-16 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <Users className="w-8 h-8 text-white" />
          </div>
          <h4 className="font-semibold text-gray-900 mb-2">Expert Vets</h4>
          <p className="text-gray-600 text-sm">Licensed and experienced professionals</p>
        </div>
        <div className="text-center">
          <div className="w-16 h-16 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <MessageCircle className="w-8 h-8 text-white" />
          </div>
          <h4 className="font-semibold text-gray-900 mb-2">Always Support</h4>
          <p className="text-gray-600 text-sm">Dedicated customer support team</p>
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="text-center mt-12">
        <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm px-6 py-3 rounded-full shadow-lg">
          <Crown className="w-5 h-5 text-emerald-500" />
          <span className="text-gray-700 font-medium">Start your pet&apos;s health journey today</span>
        </div>
      </div>
    </div>
  </section>
);

export default PricingSection; 