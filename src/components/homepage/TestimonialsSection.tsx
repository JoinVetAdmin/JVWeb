import Image from "next/image";
import { Quote, Star, Heart, MessageCircle } from "lucide-react";

const testimonials = [
  { 
    name: "Adrian Kulik", 
    role: "Pet Parent", 
    img: "/images/adrian.jpg", 
    rating: 5,
    quote: "JoinVet has been a lifesaver for my anxious dog. The video consultations are so convenient and the vets are incredibly caring and knowledgeable. Highly recommend!",
    pet: "Golden Retriever"
  },
  { 
    name: "Helen Brewster", 
    role: "Pet Parent", 
    img: "/images/helen.jpg", 
    rating: 5,
    quote: "The quality of care my cat receives through JoinVet is outstanding. The platform is easy to use and the follow-up care is exceptional. My cat is healthier than ever!",
    pet: "Persian Cat"
  },
  { 
    name: "Sarah Johnson", 
    role: "Pet Parent", 
    img: "/images/testimonial-1.jpg", 
    rating: 5,
    quote: "As a busy professional, JoinVet has made pet care so much more accessible. The 24/7 availability and expert advice have given me peace of mind.",
    pet: "Mixed Breed"
  },
];

const TestimonialsSection = () => (
  <section className="py-24 relative overflow-hidden">
    {/* Background gradient */}
    <div className="absolute inset-0 bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50"></div>
    
    {/* Floating elements */}
    <div className="absolute top-32 right-20 w-24 h-24 bg-pink-200 rounded-full opacity-20 animate-float"></div>
    <div className="absolute bottom-32 left-20 w-20 h-20 bg-orange-200 rounded-full opacity-20 animate-float-delayed"></div>
    <div className="absolute top-1/3 left-1/3 w-16 h-16 bg-purple-200 rounded-full opacity-20 animate-float"></div>
    
    <div className="container mx-auto px-4 relative z-10">
      {/* Header */}
      <div className="text-center mb-16">
        <div className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-2 rounded-full text-sm font-medium mb-4">
          <Heart className="w-4 h-4" />
          Client Stories
        </div>
        <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent mb-4">
          What Pet Parents Say
        </h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Real experiences from families who trust us with their beloved pets
        </p>
      </div>

      {/* Testimonials Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {testimonials.map((testimonial, idx) => (
          <div 
            key={idx} 
            className="group relative bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-white/20"
          >
            {/* Card background gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/50 to-purple-50/30 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            
            <div className="relative z-10">
              {/* Quote icon */}
              <div className="mb-6">
                <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                  <Quote className="w-6 h-6 text-white" />
                </div>
              </div>

              {/* Rating */}
              <div className="flex items-center gap-1 mb-4">
                {Array.from({ length: testimonial.rating }, (_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              {/* Quote text */}
              <p className="text-gray-700 mb-6 text-lg leading-relaxed italic">
                &quot;{testimonial.quote}&quot;
              </p>

              {/* Author info */}
              <div className="flex items-center gap-4">
                <div className="relative">
                  <div className="w-16 h-16 relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-600 rounded-full p-1">
                      <Image 
                        src={testimonial.img} 
                        alt={testimonial.name} 
                        width={64} 
                        height={64} 
                        className="w-full h-full rounded-full object-cover" 
                      />
                    </div>
                  </div>
                </div>
                <div className="flex-1">
                  <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                  <p className="text-purple-600 text-sm font-medium">{testimonial.role}</p>
                  <p className="text-gray-500 text-sm">Parent of {testimonial.pet}</p>
                </div>
              </div>

              {/* Hover effect overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600/5 to-pink-600/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom stats */}
      <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="text-center">
          <div className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
            98%
          </div>
          <p className="text-gray-600">Satisfaction Rate</p>
        </div>
        <div className="text-center">
          <div className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
            10K+
          </div>
          <p className="text-gray-600">Happy Pet Parents</p>
        </div>
        <div className="text-center">
          <div className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
            24/7
          </div>
          <p className="text-gray-600">Expert Support</p>
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="text-center mt-12">
        <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm px-6 py-3 rounded-full shadow-lg">
          <MessageCircle className="w-5 h-5 text-purple-500" />
          <span className="text-gray-700 font-medium">Join thousands of satisfied pet parents</span>
        </div>
      </div>
    </div>
  </section>
);

export default TestimonialsSection; 