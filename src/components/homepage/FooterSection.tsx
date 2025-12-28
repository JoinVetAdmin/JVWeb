import Link from "next/link";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Activity, Instagram, Twitter, Facebook, Linkedin, Github } from "lucide-react";

const FooterSection = () => (
  <footer className="bg-slate-900 text-slate-300 py-16 lg:py-24 border-t border-slate-800">
    <div className="container mx-auto px-4 max-w-7xl">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-16">

        {/* Brand Column */}
        <div className="lg:col-span-4 space-y-6">
          <Link href="/" className="flex items-center gap-2 group w-fit">
            <div className="h-8 w-8 bg-blue-600 rounded-lg flex items-center justify-center text-white">
              <Activity className="h-5 w-5" />
            </div>
            <span className="font-bold text-white tracking-tight text-xl">JoinVet</span>
          </Link>
          <p className="text-slate-400 leading-relaxed max-w-sm">
            Revolutionizing pet care with instant access to top-tier veterinarians.
            Because your best friend deserves the best care.
          </p>
          <div className="flex gap-4">
            {[Twitter, Facebook, Instagram, Linkedin].map((Icon, i) => (
              <a key={i} href="#" className="h-10 w-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-blue-600 hover:text-white transition-all duration-300">
                <Icon className="h-5 w-5" />
              </a>
            ))}
          </div>
        </div>

        {/* Links Columns */}
        <div className="lg:col-span-2 space-y-6">
          <h4 className="font-bold text-white text-lg">Services</h4>
          <ul className="space-y-3">
            <li><Link href="#" className="hover:text-blue-400 transition-colors">Video Consult</Link></li>
            <li><Link href="#" className="hover:text-blue-400 transition-colors">Urgent Care</Link></li>
            <li><Link href="#" className="hover:text-blue-400 transition-colors">Pharmacy</Link></li>
            <li><Link href="#" className="hover:text-blue-400 transition-colors">Lab Tests</Link></li>
          </ul>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <h4 className="font-bold text-white text-lg">Company</h4>
          <ul className="space-y-3">
            <li><Link href="#" className="hover:text-blue-400 transition-colors">About Us</Link></li>
            <li><Link href="#" className="hover:text-blue-400 transition-colors">Careers</Link></li>
            <li><Link href="#" className="hover:text-blue-400 transition-colors">Blog</Link></li>
            <li><Link href="#" className="hover:text-blue-400 transition-colors">Contact</Link></li>
          </ul>
        </div>

        {/* Newsletter Column */}
        <div className="lg:col-span-4 space-y-6">
          <h4 className="font-bold text-white text-lg">Stay Updated</h4>
          <p className="text-slate-400">Subscribe for pet health tips and exclusive offers.</p>
          <form className="flex gap-2">
            <Input
              type="email"
              placeholder="Enter your email"
              className="bg-slate-800 border-slate-700 text-white placeholder:text-slate-500 focus-visible:ring-blue-600 rounded-lg h-11"
            />
            <Button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-6 h-11 rounded-lg">
              Subscribe
            </Button>
          </form>
        </div>

      </div>

      <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500">
        <div>© {new Date().getFullYear()} AVAppByAG. All rights reserved.</div>
        <div className="flex gap-8">
          <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
          <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
          <Link href="#" className="hover:text-white transition-colors">Cookie Settings</Link>
        </div>
      </div>
    </div>
  </footer>
);

export default FooterSection; 