import { useEffect, useState } from "react";
import { PawPrint, ShoppingBag, Users, Star } from "lucide-react";

const stats = [
  { value: 2940, label: "Pets Saved", icon: PawPrint },
  { value: 3542, label: "Products", icon: ShoppingBag },
  { value: 530, label: "Professionals", icon: Users },
  { value: 4050, label: "Customers", icon: Star },
];

const StatCard = ({ value, label, icon: Icon, delay }: { value: number; label: string; icon: React.ComponentType<React.SVGProps<SVGSVGElement>>; delay: number }) => {
  const [count, setCount] = useState(0);
  useEffect(() => {
    let start = 0;
    const duration = 1200;
    const increment = value / (duration / 16);
    let raf: number;
    const animate = () => {
      start += increment;
      if (start < value) {
        setCount(Math.floor(start));
        raf = requestAnimationFrame(animate);
      } else {
        setCount(value);
      }
    };
    const timeout = setTimeout(() => animate(), delay);
    return () => {
      clearTimeout(timeout);
      cancelAnimationFrame(raf);
    };
  }, [value, delay]);
  return (
    <div className="flex flex-col items-center bg-white rounded-xl shadow-md border-t-4 border-blue-500 p-8 min-w-[180px] transition-all duration-500 hover:shadow-xl hover:-translate-y-1">
      <Icon className="w-10 h-10 text-blue-500 mb-2 animate-fade-in" />
      <span className="text-4xl font-extrabold text-blue-600 mb-1 animate-fade-in" style={{ animationDelay: `${delay}ms` }}>{count}</span>
      <span className="text-lg font-semibold text-gray-700 animate-fade-in" style={{ animationDelay: `${delay + 100}ms` }}>{label}</span>
    </div>
  );
};

const StatsSection = () => (
  <section className="py-16 bg-blue-50">
    <div className="container mx-auto px-4">
      <div className="flex flex-col md:flex-row justify-center items-center gap-8 md:gap-12">
        {stats.map((stat, idx) => (
          <StatCard key={stat.label} {...stat} delay={idx * 200} />
        ))}
      </div>
    </div>
    <style jsx>{`
      @keyframes fade-in {
        from { opacity: 0; transform: translateY(20px); }
        to { opacity: 1; transform: none; }
      }
      .animate-fade-in {
        animation: fade-in 0.8s both;
      }
    `}</style>
  </section>
);

export default StatsSection; 