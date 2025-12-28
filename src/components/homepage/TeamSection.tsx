import Image from "next/image";
import { Users, Award, Star } from "lucide-react";

const team = [
  { 
    name: "Dr. Thelma Cunha", 
    role: "Senior Veterinarian", 
    specialty: "Emergency Care",
    experience: "15+ years",
    img: "/images/thelma.jpg",
    achievements: ["Board Certified", "Emergency Specialist", "Mentor"]
  },
  { 
    name: "Dr. Robin Smith", 
    role: "Specialist Veterinarian", 
    specialty: "Surgery",
    experience: "12+ years",
    img: "/images/robinsmith.jpg",
    achievements: ["Surgical Expert", "Research Leader", "Innovator"]
  },
  { 
    name: "Dr. Mary Daley", 
    role: "General Practitioner", 
    specialty: "Preventive Care",
    experience: "10+ years",
    img: "/images/mary.jpg",
    achievements: ["Wellness Expert", "Client Advocate", "Educator"]
  },
];

const TeamSection = () => (
  <section className="py-24 relative overflow-hidden">
    {/* Background gradient */}
    <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50"></div>
    
    {/* Floating elements */}
    <div className="absolute top-20 left-10 w-20 h-20 bg-blue-200 rounded-full opacity-20 animate-float"></div>
    <div className="absolute bottom-20 right-10 w-16 h-16 bg-purple-200 rounded-full opacity-20 animate-float-delayed"></div>
    <div className="absolute top-1/2 left-1/4 w-12 h-12 bg-indigo-200 rounded-full opacity-20 animate-float"></div>
    
    <div className="container mx-auto px-4 relative z-10">
      {/* Header */}
      <div className="text-center mb-16">
        <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-full text-sm font-medium mb-4">
          <Users className="w-4 h-4" />
          Meet Our Experts
        </div>
        <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent mb-4">
          Our Veterinary Team
        </h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Experienced professionals dedicated to providing exceptional care for your beloved pets
        </p>
      </div>

      {/* Team Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {team.map((member, idx) => (
          <div 
            key={idx} 
            className="group relative bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-white/20"
          >
            {/* Card background gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/50 to-blue-50/30 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            
            <div className="relative z-10">
              {/* Image container */}
              <div className="relative mb-6">
                <div className="w-32 h-32 mx-auto relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full p-1">
                    <Image
                      src={member.img}
                      alt={member.name}
                      width={128}
                      height={128}
                      className="w-full h-full rounded-full object-cover"
                    />
                  </div>
                </div>
                {/* Experience badge */}
                <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-green-500 to-emerald-600 text-white px-3 py-1 rounded-full text-xs font-medium">
                  {member.experience}
                </div>
              </div>

              {/* Member info */}
              <div className="text-center mb-6">
                <h3 className="text-xl font-bold text-gray-900 mb-1">{member.name}</h3>
                <p className="text-blue-600 font-semibold mb-2">{member.role}</p>
                <p className="text-gray-600 text-sm mb-4">{member.specialty}</p>
              </div>

              {/* Achievements */}
              <div className="space-y-2">
                {member.achievements.map((achievement, i) => (
                  <div key={i} className="flex items-center gap-2 text-sm text-gray-600">
                    <Award className="w-4 h-4 text-yellow-500" />
                    <span>{achievement}</span>
                  </div>
                ))}
              </div>

              {/* Hover effect overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-purple-600/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom CTA */}
      <div className="text-center mt-16">
        <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm px-6 py-3 rounded-full shadow-lg">
          <Star className="w-5 h-5 text-yellow-500" />
          <span className="text-gray-700 font-medium">Join our team of experts</span>
        </div>
      </div>
    </div>
  </section>
);

export default TeamSection; 