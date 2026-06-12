/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { 
  Phone, 
  Mail, 
  MapPin, 
  CheckCircle2, 
  Check,
  Wifi, 
  Coffee, 
  ShieldCheck, 
  Sparkles, 
  Compass, 
  X, 
  Download, 
  Send, 
  ChevronRight, 
  ChevronLeft, 
  Star, 
  Clock, 
  FileText, 
  Eye, 
  ExternalLink,
  ChevronDown,
  Info,
  Calendar,
  Lock,
  UserCheck,
  User,
  Heart,
  Search,
  CheckCircle,
  HelpCircle,
  Activity,
  Award,
  Users,
  Grid,
  Map,
  DollarSign,
  AlertTriangle
} from "lucide-react";

// Types corresponding to properties
interface Property {
  id: string;
  name: string;
  gender: "Boys" | "Girls";
  photo: string;
  about: string;
  facilities: string[];
  roomType: string;
  pricing: string;
  googleMapLink: string;
  landmark: string;
  address: string;
  spotsLeft: number;
}

interface Inquiry {
  id: string;
  name: string;
  phone: string;
  email: string;
  collegeOrOffice: string;
  hostelPreference: string;
  roomPreference: string;
  message: string;
  status: 'Pending' | 'Contacted' | 'Confirmed';
  createdAt: string;
}

export default function App() {
  const [activeSection, setActiveSection] = useState("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'info' | 'error' } | null>(null);

  // Modal / Interactive states
  const [inquiryModalOpen, setInquiryModalOpen] = useState(false);
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [brochureOpen, setBrochureOpen] = useState(false);
  const [lightboxImage, setLightboxImage] = useState<{ url: string; title: string } | null>(null);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [genderFilter, setGenderFilter] = useState<'all' | 'Boys' | 'Girls'>('all');
  
  // Gallery category state
  const [galleryCategory, setGalleryCategory] = useState<'all' | 'building' | 'rooms' | 'study' | 'common' | 'security'>('all');

  // Interactive Calculator State
  const [calcProperty, setCalcProperty] = useState<string>("atul-plaza");
  const [calcDuration, setCalcDuration] = useState<number>(3); // months
  const [calcFoodPackage, setCalcFoodPackage] = useState<"standard" | "premium">("standard");
  const [calcAcRoom, setCalcAcRoom] = useState<boolean>(false);

  // Form Inputs
  const [inquiryForm, setInquiryForm] = useState({
    name: "",
    phone: "",
    email: "",
    collegeOrOffice: "",
    hostelPreference: "Atul Plaza – Lucky Girls Hostel",
    roomPreference: "2 Sharing Room",
    message: ""
  });

  // Admin Portal State
  const [adminMode, setAdminMode] = useState(false);
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);

  // Curated Hostels data based strictly on user content
  const hostels: Property[] = [
    {
      id: "atul-plaza",
      name: "Atul Plaza – Lucky Girls Hostel",
      gender: "Girls",
      photo: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&q=80&w=800",
      about: "Lucky Girls Hostel at Atul Plaza offers a safe, comfortable, and secure accommodation exclusively for girls. Designed for students and working professionals, the hostel provides modern amenities and a peaceful environment that supports learning and personal growth.",
      facilities: [
        "Fully Furnished Rooms",
        "High-Speed Wi-Fi",
        "Study Table & Chair",
        "Daily Housekeeping",
        "Fingerprint Entry",
        "CCTV Security",
        "Doctor on Call",
        "Drinking Water Facility"
      ],
      roomType: "2 Sharing Room",
      pricing: "Starting From ₹5,000/Month",
      address: "Atul Plaza, Near Bharati Vidyapeeth University Campus, Katraj, Pune, Maharashtra 411046",
      landmark: "Near Bharati Vidyapeeth Campus Main Gate",
      googleMapLink: "https://maps.google.com/?q=Bharati+Vidyapeeth+Katraj+Pune",
      spotsLeft: 3
    },
    {
      id: "pratibha-angan",
      name: "Pratibha Angan – Lucky Boys Hostel",
      gender: "Boys",
      photo: "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&q=80&w=800",
      about: "Pratibha Angan provides comfortable and affordable accommodation for boys with spacious rooms, modern amenities, and a disciplined environment. The hostel is ideal for students and working professionals looking for a safe and productive place to stay.",
      facilities: [
        "Fully Furnished Rooms",
        "Wi-Fi Connectivity",
        "Daily Cleaning",
        "Hot Water Facility",
        "Fingerprint Access",
        "CCTV Security",
        "Sit-Out Area",
        "Doctor on Call"
      ],
      roomType: "2 Sharing Room",
      pricing: "Starting From ₹5,000/Month",
      address: "Pratibha Angan, Near Symbiosis Institute of Technology, Hinjawadi Phase 1, Pune, Maharashtra 411057",
      landmark: "Opposite Symbiosis Hinjawadi Campus Gate No 2",
      googleMapLink: "https://maps.google.com/?q=Symbiosis+Infotech+Campus+Hinjawadi+Pune",
      spotsLeft: 5
    },
    {
      id: "yashwant-apartment",
      name: "Yashwant Apartment – Lucky Boys Hostel",
      gender: "Boys",
      photo: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&q=80&w=800",
      about: "Yashwant Apartment offers modern hostel accommodation with comfortable rooms and excellent facilities. Residents enjoy a clean, secure, and peaceful environment suitable for competitive exam preparation and corporate shift working.",
      facilities: [
        "Fully Furnished Rooms",
        "High-Speed Wi-Fi",
        "Study Area",
        "Daily Housekeeping",
        "CCTV Monitoring",
        "Fingerprint Entry",
        "Hot Water Facility",
        "Water Cooler"
      ],
      roomType: "2 Sharing Room",
      pricing: "Starting From ₹5,000/Month",
      address: "Yashwant Apartment, Opp. VIT College Road, Bibwewadi, Pune, Maharashtra 411037",
      landmark: "2 Mins walk from VIT College Ground",
      googleMapLink: "https://maps.google.com/?q=VIT+College+Bibwewadi+Pune",
      spotsLeft: 2
    },
    {
      id: "teja-shree",
      name: "Teja Shree Sadan – Lucky Boys Hostel",
      gender: "Boys",
      photo: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=800",
      about: "Teja Shree Sadan is designed to provide a comfortable and secure living experience for students and professionals. With modern facilities, study-focused layouts and excellent security measures, residents enjoy a completely worry-free stay.",
      facilities: [
        "Comfortable Furnished Rooms",
        "Wi-Fi Connectivity",
        "Study Table & Chair",
        "Daily Cleaning",
        "Fingerprint Access",
        "CCTV Security",
        "Doctor on Call",
        "Drinking Water Facility"
      ],
      roomType: "2 Sharing Room",
      pricing: "Starting From ₹5,000/Month",
      address: "Teja Shree Sadan, Akurdi Chowk, Near D.Y. Patil International University, Pune, Maharashtra 411035",
      landmark: "Near Akurdi Railway Station Road",
      googleMapLink: "https://maps.google.com/?q=DY+Patil+University+Akurdi+Pune",
      spotsLeft: 6
    }
  ];

  // Curated high-res images representing gallery categories
  const galleryImages = [
    { id: 1, category: "building", url: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=600", title: "Premium Exterior Façade" },
    { id: 2, category: "rooms", url: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&q=80&w=600", title: "Modern Fully Furnished Bedroom" },
    { id: 3, category: "study", url: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=600", title: "Quiet Library & Study Zone" },
    { id: 4, category: "common", url: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=600", title: "Common Sitting Lounge" },
    { id: 5, category: "common", url: "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&q=80&w=600", title: "Rooftop Airing Deck" },
    { id: 6, category: "security", url: "https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&q=80&w=600", title: "Biometric Access Terminal" },
    { id: 7, category: "rooms", url: "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&q=80&w=600", title: "Premium Single Bunk Setup" },
    { id: 8, category: "study", url: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=600", title: "Collaborative Study Area" },
    { id: 9, category: "security", url: "https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?auto=format&fit=crop&q=80&w=600", title: "CCTV Digital Control Station" },
    { id: 10, category: "common", url: "https://images.unsplash.com/photo-1543269865-cbf427effbad?auto=format&fit=crop&q=80&w=600", title: "Clean Dining Hall" },
    { id: 11, category: "building", url: "https://images.unsplash.com/photo-1549556250-3a54979999e7?auto=format&fit=crop&q=80&w=600", title: "Hostel Lobby & Reception" },
    { id: 12, category: "rooms", url: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=600", title: "Hygienic Tiled Bathroom" }
  ];

  // Testimonials
  const testimonials = [
    {
      id: 1,
      name: "Rohit Deshmukh",
      role: "Student, VIT Pune",
      text: "The study rooms are exceptionally quiet, and fingerprint entry ensures absolute safety. Daily housekeeping team sweeps the bathroom nicely. Perfect hostel at starting price of 5,000.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=120"
    },
    {
      id: 2,
      name: "Shreya Ghoshal",
      role: "Software Professional, Hinjawadi Phase 1",
      text: "My parents were so worried about my safety when I relocated to Pune. Thanks to NextGen Living's biometric locks and warden support, they sleep completely worry-free! Brilliant accommodation.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=120"
    },
    {
      id: 3,
      name: "Nikhil Joshi",
      role: "Resident, Yashwant Apartment",
      text: "Unlimited high-speed Wi-Fi, drinking water geyser, and very proactive support. This feels premium yet budget-friendly. Strongly recommended for working guys.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=120"
    }
  ];

  // FAQs Accordion Data
  const faqs = [
    { q: "What is the starting rent?", a: "The rent starts from ₹5,000/month for standard sharing options depending on the chosen property." },
    { q: "Is Wi-Fi available?", a: "Yes, we provide unlimited high-speed fiber Wi-Fi throughout the entire hostel premises." },
    { q: "Is security available 24/7?", a: "Absolutely. We employ round-the-clock manual security guards, robust 24/7 CCTV surveillance cameras, and advanced biometric fingerprint entry portals." },
    { q: "Are rooms furnished?", a: "Yes, all our study rooms are fully furnished with premium comfortable beds, mattresses, spacious cupboards, dedicated study tables, and comfortable chairs." },
    { q: "Is housekeeping provided?", a: "Yes, we have dedicated cleaning staff scheduling daily professional cleaning for all washrooms, lobbies, common halls, and study rooms." },
    { q: "Who can stay?", a: "We accommodate registered college students, coaching aspirants, and working corporate professionals after quick verification." }
  ];

  // Load Inquiries on startup
  useEffect(() => {
    const saved = localStorage.getItem("nextgen_inquiries");
    if (saved) {
      setInquiries(JSON.parse(saved));
    } else {
      const initial: Inquiry[] = [
        {
          id: "inq-1",
          name: "Ameya Kulkarni",
          phone: "+91 91234 56789",
          email: "ameya.k@gmail.com",
          collegeOrOffice: "VIT Pune",
          hostelPreference: "Yashwant Apartment – Lucky Boys Hostel",
          roomPreference: "2 Sharing Room",
          message: "Requesting immediate entry from next Monday. Please confirm if 2 sharing spots are available.",
          status: 'Contacted',
          createdAt: new Date().toLocaleString()
        },
        {
          id: "inq-2",
          name: "Pratiksha Patil",
          phone: "+91 98321 44556",
          email: "pratiksha.patil@outlook.com",
          collegeOrOffice: "Bharati Vidyapeeth",
          hostelPreference: "Atul Plaza – Lucky Girls Hostel",
          roomPreference: "2 Sharing Room",
          message: "Would like to walk in for checking the facilities tomorrow morning. Please schedule a visit.",
          status: 'Pending',
          createdAt: new Date().toLocaleString()
        }
      ];
      localStorage.setItem("nextgen_inquiries", JSON.stringify(initial));
      setInquiries(initial);
    }
  }, []);

  const toastMessage = (message: string, type: 'success' | 'info' | 'error' = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inquiryForm.name || !inquiryForm.phone) {
      toastMessage("Please provide your full Name and active Phone number.", "error");
      return;
    }

    const newInq: Inquiry = {
      id: `inq-${Math.random().toString(36).substr(2, 9)}`,
      name: inquiryForm.name,
      phone: inquiryForm.phone,
      email: inquiryForm.email || "N/A",
      collegeOrOffice: inquiryForm.collegeOrOffice || "Independent/Corporate Unit",
      hostelPreference: inquiryForm.hostelPreference,
      roomPreference: inquiryForm.roomPreference,
      message: inquiryForm.message || "Requesting room guidelines and availability.",
      status: 'Pending',
      createdAt: new Date().toLocaleString()
    };

    const updated = [newInq, ...inquiries];
    setInquiries(updated);
    localStorage.setItem("nextgen_inquiries", JSON.stringify(updated));

    toastMessage("🎉 Inquiry submitted successfully! Warden will call you shortly.", "success");
    setInquiryForm({
      name: "",
      phone: "",
      email: "",
      collegeOrOffice: "",
      hostelPreference: hostels[0].name,
      roomPreference: "2 Sharing Room",
      message: ""
    });
    setInquiryModalOpen(false);
  };

  const updateStatus = (id: string, newStatus: 'Pending' | 'Contacted' | 'Confirmed') => {
    const updated = inquiries.map(q => q.id === id ? { ...q, status: newStatus } : q);
    setInquiries(updated);
    localStorage.setItem("nextgen_inquiries", JSON.stringify(updated));
    toastMessage(`Room status updated to: ${newStatus}`, "info");
  };

  const deleteInquiry = (id: string) => {
    const updated = inquiries.filter(q => q.id !== id);
    setInquiries(updated);
    localStorage.setItem("nextgen_inquiries", JSON.stringify(updated));
    toastMessage("Inquiry removed from system.", "info");
  };

  // Helper calculation for custom estimator
  const calculateTotalCost = () => {
    const selectedObj = hostels.find(h => h.id === calcProperty) || hostels[0];
    let base = 5000; // default starting structure
    
    if (selectedObj.id === "atul-plaza") base = 5200;
    if (selectedObj.id === "yashwant-apartment") base = 5000;
    if (selectedObj.id === "pratibha-angan") base = 4800;
    if (selectedObj.id === "teja-shree") base = 4900;

    let foodAddon = calcFoodPackage === "premium" ? 1800 : 900;
    let acAddon = calcAcRoom ? 1500 : 0;
    
    return (base + foodAddon + acAddon) * calcDuration;
  };

  const filteredHostels = genderFilter === 'all' 
    ? hostels 
    : hostels.filter(h => h.gender === genderFilter);

  const filteredGallery = galleryCategory === 'all'
    ? galleryImages
    : galleryImages.filter(g => g.category === galleryCategory);

  return (
    <div className="bg-[#FAF9F6] text-slate-800 font-sans min-h-screen selection:bg-teal-600 selection:text-white smooth-scroll">
      
      {/* Dynamic Toast Alerts */}
      {toast && (
        <div className={`fixed top-5 left-1/2 -translate-x-1/2 z-50 px-6 py-3.5 rounded-xl shadow-xl border flex items-center gap-3 animate-bounce ${
          toast.type === 'success' ? 'bg-teal-950 text-emerald-400 border-teal-700' :
          toast.type === 'error' ? 'bg-rose-950 text-rose-400 border-rose-700' : 'bg-slate-900 text-slate-300 border-slate-700'
        }`}>
          <Sparkles className="w-5 h-5 shrink-0 text-teal-400" />
          <span className="text-sm font-semibold tracking-wide">{toast.message}</span>
        </div>
      )}

      {/* TOP NOTIFICATION HEADER */}
      <div className="bg-slate-950 text-[#F5F5F0] py-2 px-4 shadow-sm text-[11px] md:text-sm font-medium tracking-wide">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-2">
          <div className="flex flex-wrap items-center gap-4 justify-center">
            <span className="bg-teal-500 text-slate-950 text-[9px] font-black uppercase px-2 py-0.5 rounded-md animate-pulse">
              Admissions Open 2026
            </span>
            <span className="flex items-center gap-1.5 text-slate-300">
              <Phone className="w-3.5 h-3.5 text-teal-400" />
              <span>Call: +91 98888 88888</span>
            </span>
            <span className="flex items-center gap-1.5 text-slate-300">
              <Mail className="w-3.5 h-3.5 text-teal-400" />
              <span>info@nextgenliving.in</span>
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span className="hidden lg:inline text-slate-400">📍 Pune Main Branch, Maharashtra</span>
            <span className="h-3 w-px bg-slate-800"></span>
            <button 
              onClick={() => setAdminMode(!adminMode)} 
              className="text-teal-400 hover:text-white transition font-semibold flex items-center gap-1 text-[11px] cursor-pointer"
            >
              <Lock className="w-3 h-3" />
              <span>{adminMode ? "Exit Admin Portal" : "Admin Staff Portal"}</span>
            </button>
          </div>
        </div>
      </div>

      {/* STICKY SWISS NAVIGATION HEADER */}
      <header className="sticky top-0 bg-white/90 backdrop-blur-md z-40 border-b border-slate-200/80 transition-all shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          {/* Logo brand */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="bg-teal-600 group-hover:bg-teal-700 text-white p-2.5 rounded-xl transition duration-300">
              <Compass className="w-6 h-6 rotate-45" />
            </div>
            <div>
              <span className="text-[22px] font-black tracking-tight text-slate-950 block leading-tight">
                NextGen Living
              </span>
              <span className="text-[10px] uppercase font-bold tracking-widest text-teal-600 block mt-0.5">
                Premium Hostel Brand • Pune
              </span>
            </div>
          </a>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-7">
            <a href="#about" className="text-slate-600 hover:text-teal-600 font-bold text-sm tracking-wide transition">About</a>
            <a href="#why-choose" className="text-slate-600 hover:text-teal-600 font-bold text-sm tracking-wide transition">Why Us</a>
            <a href="#facilities" className="text-slate-600 hover:text-teal-600 font-bold text-sm tracking-wide transition">Facilities</a>
            <a href="#hostels" className="text-slate-600 hover:text-teal-600 font-bold text-sm tracking-wide transition">Hostels</a>
            <a href="#gallery" className="text-slate-600 hover:text-teal-600 font-bold text-sm tracking-wide transition">Gallery</a>
            <a href="#faq" className="text-slate-600 hover:text-teal-600 font-bold text-sm tracking-wide transition">FAQ</a>
            <a href="#contact" className="text-slate-600 hover:text-teal-600 font-bold text-sm tracking-wide transition">Contact</a>
          </div>

          {/* Booking & action */}
          <div className="hidden md:flex items-center gap-4">
            <button 
              onClick={() => setBrochureOpen(true)}
              className="px-4 py-2 text-slate-700 hover:text-teal-600 font-bold text-xs flex items-center gap-1.5 transition cursor-pointer"
            >
              <FileText className="w-4 h-4 text-slate-500" />
              Download Flyer
            </button>
            <button 
              onClick={() => {
                setInquiryForm(prev => ({ ...prev, hostelPreference: hostels[0].name }));
                setInquiryModalOpen(true);
              }}
              className="bg-teal-600 hover:bg-teal-700 text-white font-extrabold text-xs px-5 py-3 rounded-xl shadow-lg shadow-teal-600/10 transition active:scale-95 cursor-pointer flex items-center gap-1.5"
            >
              <Calendar className="w-4 h-4" />
              Book Room
            </button>
          </div>

          {/* Mobile hamburger menu */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-slate-800 hover:text-teal-600 transition focus:outline-none cursor-pointer"
          >
            <span className="text-xs font-black block tracking-widest uppercase">
              {mobileMenuOpen ? "[ CLOSE ]" : "[ MENU ]"}
            </span>
          </button>

        </div>

        {/* Mobile Navigation Dropdown */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-slate-200 py-4 px-6 animate-fadeIn shadow-inner">
            <div className="flex flex-col gap-4">
              <a href="#about" onClick={() => setMobileMenuOpen(false)} className="text-slate-800 font-bold text-base py-1 border-b border-slate-50">About Us</a>
              <a href="#why-choose" onClick={() => setMobileMenuOpen(false)} className="text-slate-800 font-bold text-base py-1 border-b border-slate-50">Why Choose Us</a>
              <a href="#facilities" onClick={() => setMobileMenuOpen(false)} className="text-slate-800 font-bold text-base py-1 border-b border-slate-50">Amenities & Facilities</a>
              <a href="#hostels" onClick={() => setMobileMenuOpen(false)} className="text-slate-800 font-bold text-base py-1 border-b border-slate-50">Our Hostels ({hostels.length})</a>
              <a href="#gallery" onClick={() => setMobileMenuOpen(false)} className="text-slate-800 font-bold text-base py-1 border-b border-slate-50">Gallery Grid</a>
              <a href="#faq" onClick={() => setMobileMenuOpen(false)} className="text-slate-800 font-bold text-base py-1 border-b border-slate-50">Resident FAQs</a>
              <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="text-slate-800 font-bold text-base py-1">Get In Touch</a>
              
              <div className="grid grid-cols-2 gap-3 pt-4 border-t border-slate-100">
                <button 
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setInquiryModalOpen(true);
                  }}
                  className="bg-teal-600 text-white font-bold py-3 rounded-lg text-xs tracking-wider"
                >
                  🏠 Book Now
                </button>
                <button 
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setBrochureOpen(true);
                  }}
                  className="bg-slate-150 text-slate-700 font-bold py-3 rounded-lg text-xs"
                >
                  📰 View Flyer
                </button>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* 1. HERO SECTION (First Screen) */}
      <section className="relative bg-slate-950 border-b border-slate-800 overflow-hidden min-h-[90vh] flex items-center">
        
        {/* Curated warm ambient background with a slight fade layout */}
        <div className="absolute inset-0 z-0">
          <img 
            className="w-full h-full object-cover object-center opacity-30 brightness-75 scale-102 transform ease-out duration-1000"
            src="https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&q=80&w=1600" 
            alt="NextGen Premium Dormitory Pune"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/80 to-slate-950/25"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-white w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left side hero highlights */}
            <div className="lg:col-span-7">
              
              {/* Premium location indicator */}
              <div className="inline-flex items-center gap-2 bg-teal-500/10 text-teal-400 border border-teal-500/35 px-4.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-6 animate-pulse">
                <Sparkles className="w-3.5 h-3.5" />
                <span>NextGen Living Pune • Premium Girls & Boys Premises</span>
              </div>

              <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-tight mb-6">
                Premium Boys & Girls Hostel Accommodation <span className="text-teal-400 block mt-1 font-serif font-extrabold italic">in Pune</span>
              </h1>

              <p className="text-base sm:text-lg md:text-xl text-slate-300 mb-8 max-w-2xl leading-relaxed">
                Comfortable, Safe & Affordable Living for Students and Working Professionals. Enjoy fully furnished rooms with biometric access, high speed internet, daily housekeeping, and premium supportive communities.
              </p>

              {/* Pricing badge inline block */}
              <div className="inline-flex items-center gap-3 bg-slate-900/90 border border-slate-800 py-3 px-5 rounded-2xl mb-8 shadow-xl">
                <span className="text-teal-400 text-lg">💰</span>
                <div>
                  <span className="block text-slate-400 text-[10px] uppercase font-bold tracking-widest">Aesthetic Living Plans</span>
                  <p className="text-white text-base font-black">Starting From <span className="text-teal-400">₹5,000/Month</span></p>
                </div>
              </div>

              {/* CTA Action Buttons */}
              <div className="flex flex-wrap gap-4 items-center">
                <a 
                  href="#hostels"
                  className="bg-teal-600 hover:bg-teal-500 text-white font-extrabold px-7 py-4 rounded-xl shadow-xl shadow-teal-500/15 text-sm tracking-wider transition-all duration-300 transform hover:-translate-y-0.5 active:scale-95 flex items-center gap-2"
                >
                  <Compass className="w-4 h-4" />
                  Explore Hostels
                </a>
                
                <a 
                  href="tel:+919888888888"
                  className="bg-slate-900 hover:bg-slate-850 text-white border border-slate-800 font-bold px-6 py-4 rounded-xl text-sm transition-all duration-200 hover:-translate-y-0.5 active:scale-95 flex items-center gap-2"
                >
                  <Phone className="w-4 h-4 text-teal-400" />
                  Call Support
                </a>

                <a 
                  href="https://wa.me/919888888888?text=Hello,%20I'm%20interested%20in%20arranging%20a%20visit%20to%20NextGen%20Living%20Pune."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-6 py-4 rounded-xl text-sm transition-all duration-200 hover:-translate-y-0.5 active:scale-95 flex items-center gap-2"
                >
                  💬 WhatsApp Us
                </a>
              </div>

            </div>

            {/* Right side floating interactive grid of features */}
            <div className="lg:col-span-5 bg-slate-900/85 backdrop-blur-md rounded-3xl p-6 md:p-8 border border-white/5 shadow-2xll">
              <span className="text-teal-400 text-xs uppercase tracking-widest font-extrabold block mb-4">Core Standards Row</span>
              <h3 className="text-lg font-black text-white mb-6">Fully Managed Amenity Packages Included:</h3>
              <div className="space-y-4">
                {[
                  { text: "Fully Furnished Rooms", desc: "Equipped beds, private cupboards & study desk setups." },
                  { text: "High-Speed Wi-Fi", desc: "Constant fiber connection for remote work or classes." },
                  { text: "Fingerprint Entry System", desc: "Biometric authentication at the gateway." },
                  { text: "24/7 CCTV Security", desc: "Full camera coverage and female wardens." },
                  { text: "Daily Housekeeping", desc: "Sweeping, mopping, trash disposal, clean washrooms." },
                  { text: "Doctor on Call", desc: "Quick professional medical assistance during emergencies." }
                ].map((item, index) => (
                  <div key={index} className="flex gap-3 items-start border-b border-slate-800/60 pb-3 last:border-0 last:pb-0">
                    <div className="bg-teal-500/10 text-teal-400 p-1.5 rounded-lg shrink-0">
                      <CheckCircle2 className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-white text-sm font-bold">{item.text}</h4>
                      <p className="text-xs text-slate-400">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>

      </section>

      {/* 2. ABOUT US */}
      <section id="about" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column (Creative Grid of Pictures and Badges) */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=800" 
                  alt="Students relaxing at NextGen Living communal spaces" 
                  className="w-full h-[450px] object-cover object-center"
                />
                <div className="absolute inset-0 bg-teal-900/10"></div>
                
                {/* Year established badge */}
                <div className="absolute bottom-6 left-6 right-6 bg-slate-900/95 backdrop-blur-md py-4 px-6 rounded-2xl shadow-xl border border-white/10 flex items-center gap-4 text-white">
                  <span className="text-4xl font-black text-teal-400 font-serif">100%</span>
                  <div className="text-xs text-slate-300 leading-tight">
                    <span className="font-bold block text-white text-sm">Hassle-Free Staying</span>
                    No brokerage or hidden charges. Standard direct PG pricing structures.
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column (Text details about us) */}
            <div className="lg:col-span-7">
              <span className="text-xs uppercase font-extrabold tracking-widest text-teal-600 block mb-2">Our Foundation</span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-6 leading-tight">
                Welcome to NextGen Living <span className="block text-teal-600 text-2xl font-semibold mt-1">Providing safe, comfortable, and affordable spaces in Pune</span>
              </h2>

              <div className="space-y-4 text-slate-600 text-sm md:text-base leading-relaxed">
                <p>
                  <strong>NextGen Living</strong> is a trusted provider of premium hostel accommodation for students and working professionals. We offer safe, comfortable, and affordable living spaces with modern facilities and a supportive community environment.
                </p>
                <p>
                  Our hostels are designed to provide everything residents need for a productive and stress-free lifestyle, including fully furnished rooms, high-speed internet, daily housekeeping, and advanced security systems.
                </p>
                <p className="font-bold text-slate-900 border-l-4 border-teal-500 pl-4 py-1.5 italic bg-slate-50 rounded-r-xl">
                  "Whether you're relocating for education or work, NextGen Living ensures a hassle-free stay with comfort, convenience, and complete peace of mind."
                </p>
              </div>

              {/* Hostels count snapshot */}
              <div className="grid grid-cols-3 gap-6 pt-8 mt-8 border-t border-slate-100">
                <div>
                  <span className="block text-3xl font-extrabold text-slate-950">4</span>
                  <span className="text-xs text-slate-500 font-semibold">Premium Pune Properties</span>
                </div>
                <div>
                  <span className="block text-3xl font-extrabold text-slate-950">500+</span>
                  <span className="text-xs text-slate-500 font-semibold">Happy Alumnae & Alumni</span>
                </div>
                <div>
                  <span className="block text-3xl font-extrabold text-slate-950">Zero</span>
                  <span className="text-xs text-slate-500 font-semibold">Security Violations Tracked</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. WHY CHOOSE NEXTGEN LIVING */}
      <section id="why-choose" className="py-20 bg-slate-50 border-y border-slate-200/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs uppercase font-extrabold tracking-widest text-teal-600 block mb-2">Our Core Standards</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">Why Choose NextGen Living?</h2>
            <p className="mt-4 text-base text-slate-600">
              We stand apart from run-of-the-mill rental lodgings by maintaining systematic service standards and absolute fiscal transparency across all properties.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            
            {/* comfortable-living */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-start gap-4 hover:shadow-md transition duration-300">
              <div className="bg-teal-50 text-teal-700 p-3 rounded-xl font-bold text-xl">
                🏠
              </div>
              <h3 className="text-lg font-black text-slate-950">Comfortable Living</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Fully furnished rooms with all essential furniture like wardrobes, study spaces, mattresses, and proper cross-ventilation.
              </p>
            </div>

            {/* advanced-security */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-start gap-4 hover:shadow-md transition duration-300">
              <div className="bg-rose-50 text-rose-700 p-3 rounded-xl font-bold text-xl">
                🔐
              </div>
              <h3 className="text-lg font-black text-slate-950">Advanced Security</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Protected with modern fingerprint biometric scans at access gate entries, secure building margins, and 24/7 CCTV setups.
              </p>
            </div>

            {/* high-speed-wifi */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-start gap-4 hover:shadow-md transition duration-300">
              <div className="bg-blue-50 text-blue-700 p-3 rounded-xl font-bold text-xl">
                📶
              </div>
              <h3 className="text-lg font-black text-slate-950">High-Speed Wi-Fi</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Reliable super-fast internet connectivity throughout the property for your virtual lectures, research work, or meetings.
              </p>
            </div>

            {/* daily-housekeeping */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-start gap-4 hover:shadow-md transition duration-300">
              <div className="bg-emerald-50 text-emerald-700 p-3 rounded-xl font-bold text-xl">
                🧹
              </div>
              <h3 className="text-lg font-black text-slate-950">Daily Housekeeping</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Clean and highly hygienic study spaces, corridors, bathrooms, and lobbies daily to support healthy stress-free stays.
              </p>
            </div>

            {/* doctor-on-call */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-start gap-4 hover:shadow-md transition duration-300">
              <div className="bg-orange-50 text-orange-700 p-3 rounded-xl font-bold text-xl">
                🏥
              </div>
              <h3 className="text-lg font-black text-slate-950">Doctor on Call</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Professional medical emergency guidelines and direct doctor-on-call arrangements to deal with health issues instantly.
              </p>
            </div>

            {/* affordable-pricing */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-start gap-4 hover:shadow-md transition duration-300">
              <div className="bg-violet-50 text-violet-700 p-3 rounded-xl font-bold text-xl">
                💰
              </div>
              <h3 className="text-lg font-black text-slate-950">Affordable Pricing</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Quality premium accommodation at highly budget-friendly rates. Guaranteed zero brokerage, zero hidden fee listings.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* 4. FACILITIES & AMENITIES */}
      <section id="facilities" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs uppercase font-extrabold tracking-widest text-teal-600 block mb-2">Exclusive Facilities</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">Designed for a Productive Lifestyle</h2>
            <p className="mt-4 text-base text-slate-600">
              We manage all core utilities, allowing you to completely focus on studies or job commitments.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Room Facilities */}
            <div className="bg-[#FAF9F6] p-8 rounded-3xl border border-slate-200 hover:border-teal-400 transition-all shadow-sm">
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-teal-600 text-white p-2.5 rounded-xl">
                  <Compass className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-black text-slate-950">Room Facilities</h3>
              </div>
              <p className="text-slate-500 text-xs mb-4 uppercase tracking-wider font-extrabold">Furniture & Setups:</p>
              <ul className="space-y-4 text-sm text-slate-700">
                <li className="flex items-start gap-3">
                  <span className="text-lg">🛏️</span>
                  <div>
                    <strong className="block text-slate-900 font-bold">Comfortable Bed with Mattress</strong>
                    <span className="text-xs text-slate-500">Premium thickness ortho mattress.</span>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-lg">🧳</span>
                  <div>
                    <strong className="block text-slate-900 font-bold">Spacious Cupboard</strong>
                    <span className="text-xs text-slate-500">Individual heavy metal security locks.</span>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-lg">📚</span>
                  <div>
                    <strong className="block text-slate-900 font-bold">Study Table</strong>
                    <span className="text-xs text-slate-500">Individual table for distraction-free exam prep.</span>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-lg">🪑</span>
                  <div>
                    <strong className="block text-slate-900 font-bold">Comfortable Chair</strong>
                    <span className="text-xs text-slate-500">Padded high-back student chair.</span>
                  </div>
                </li>
              </ul>
            </div>

            {/* Modern Amenities */}
            <div className="bg-[#FAF9F6] p-8 rounded-3xl border border-slate-200 hover:border-teal-400 transition-all shadow-sm">
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-teal-600 text-white p-2.5 rounded-xl">
                  <Coffee className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-black text-slate-950">Modern Amenities</h3>
              </div>
              <p className="text-slate-500 text-xs mb-4 uppercase tracking-wider font-extrabold font-serif">Daily Utilities:</p>
              <ul className="space-y-3.5 text-sm text-slate-700">
                <li className="flex items-center gap-3">
                  <span className="text-teal-600 font-bold">📶</span>
                  <span><strong>High-Speed Wi-Fi</strong>: Available in rooms & study areas</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-teal-600 font-bold">🚿</span>
                  <span><strong>24-Hour Hot Water (Geyser)</strong>: Working round the clock</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-teal-600 font-bold">💧</span>
                  <span><strong>Drinking Water Cooler</strong>: Equipped with modern multi-stage RO filter</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-teal-600 font-bold">🧹</span>
                  <span><strong>Daily Room Cleaning</strong>: Scheduled sweep & sanitize of toilets</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-teal-600 font-bold">🌿</span>
                  <span><strong>Sit-Out Space</strong>: Open terraces/galleries to unwind and chat</span>
                </li>
              </ul>
            </div>

            {/* Security & Safety */}
            <div className="bg-[#FAF9F6] p-8 rounded-3xl border border-slate-200 hover:border-teal-400 transition-all shadow-sm">
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-teal-600 text-white p-2.5 rounded-xl">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-black text-slate-950">Security & Safety</h3>
              </div>
              <p className="text-slate-500 text-xs mb-4 uppercase tracking-wider font-extrabold">Emergency Preparedness:</p>
              <ul className="space-y-4 text-sm text-slate-700">
                <li className="flex items-start gap-3">
                  <span className="text-lg">🔐</span>
                  <div>
                    <strong className="block text-slate-900 font-bold">Fingerprint Entry Door</strong>
                    <span className="text-xs text-slate-500">Only validated fingerprint templates allowed.</span>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-lg">📹</span>
                  <div>
                    <strong className="block text-slate-900 font-bold">CCTV Surveillance</strong>
                    <span className="text-xs text-slate-500">Constant continuous video archiving.</span>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-lg">🛡️</span>
                  <div>
                    <strong className="block text-slate-900 font-bold">24/7 Security Guards</strong>
                    <span className="text-xs text-slate-500">Vigilant male/female security staffs at checkpoints.</span>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-lg">🏥</span>
                  <div>
                    <strong className="block text-slate-900 font-bold">Doctor on Call</strong>
                    <span className="text-xs text-slate-500">Instant contacts with neighboring emergency clinics.</span>
                  </div>
                </li>
              </ul>
            </div>

          </div>

        </div>
      </section>

      {/* 5. OUR HOSTELS */}
      <section id="hostels" className="py-20 bg-slate-50 border-t border-slate-200/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12">
            <div>
              <span className="text-xs uppercase font-extrabold tracking-widest text-teal-600 block mb-2">Our Managed Properties</span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">Select Your NextGen Location</h2>
              <p className="mt-3 text-slate-600 text-sm md:text-base">
                Discover our standard 4 residential complexes in Pune. Completely secure, furnished and connected.
              </p>
            </div>

            {/* Hostel Gender Toggle Filters */}
            <div className="flex items-center gap-1.5 mt-6 md:mt-0 bg-white p-1 rounded-xl border border-slate-200">
              <button
                onClick={() => setGenderFilter('all')}
                className={`px-4.5 py-2 rounded-lg text-xs font-bold transition cursor-pointer ${genderFilter === 'all' ? 'bg-slate-900 text-white shadow' : 'text-slate-600 hover:text-slate-900'}`}
              >
                All premises
              </button>
              <button
                onClick={() => setGenderFilter('Girls')}
                className={`px-4.5 py-2 rounded-lg text-xs font-bold transition flex items-center gap-1 cursor-pointer ${genderFilter === 'Girls' ? 'bg-rose-600 text-white shadow' : 'text-slate-600 hover:text-slate-900'}`}
              >
                <span>♀</span> Girls PG
              </button>
              <button
                onClick={() => setGenderFilter('Boys')}
                className={`px-4.5 py-2 rounded-lg text-xs font-bold transition flex items-center gap-1 cursor-pointer ${genderFilter === 'Boys' ? 'bg-teal-600 text-white shadow' : 'text-slate-600 hover:text-slate-900'}`}
              >
                <span>♂</span> Boys PG
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {filteredHostels.map((hostel) => (
              <div 
                key={hostel.id} 
                className="bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-200 hover:border-teal-500 transition duration-300 flex flex-col group"
                id={`hostel-card-${hostel.id}`}
              >
                
                {/* Image and Gender Flag HUD */}
                <div className="relative h-64 sm:h-72 overflow-hidden">
                  <img 
                    src={hostel.photo} 
                    alt={hostel.name} 
                    className="w-full h-full object-cover group-hover:scale-102 transition duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent"></div>
                  
                  {/* Gender and Availability tag strip */}
                  <div className="absolute top-4 left-4 flex gap-2">
                    <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-wider text-white shadow-md ${
                      hostel.gender === 'Girls' ? 'bg-rose-600' : 'bg-teal-600'
                    }`}>
                      {hostel.gender} Only
                    </span>
                    <span className="bg-slate-900/90 backdrop-blur-md px-3.5 py-1.5 rounded-full text-[10px] font-bold text-teal-400 border border-slate-800">
                      ⚡ 2 Sharing Rooms Available
                    </span>
                  </div>

                  <div className="absolute bottom-4 left-4 right-4 text-white flex justify-between items-end">
                    <div>
                      <span className="block text-[10px] uppercase font-bold tracking-widest text-slate-300">Monthly Plan Starting</span>
                      <p className="text-xl sm:text-2xl font-black text-white">{hostel.pricing}</p>
                    </div>
                    {hostel.spotsLeft <= 3 ? (
                      <span className="bg-rose-600 text-white px-3 py-1 rounded-lg text-[10px] font-bold animate-pulse">
                        Only {hostel.spotsLeft} beds left!
                      </span>
                    ) : (
                      <span className="bg-teal-900/80 text-teal-300 border border-teal-800 px-3 py-1 rounded-lg text-[10px] font-bold">
                        {hostel.spotsLeft} beds open
                      </span>
                    )}
                  </div>
                </div>

                {/* Information Card Body */}
                <div className="p-6 md:p-8 flex flex-col flex-grow">
                  <h3 className="text-xl md:text-2xl font-black text-slate-950 mb-3">{hostel.name}</h3>
                  
                  <div className="flex items-center gap-2 mb-4 text-slate-500 text-xs font-semibold">
                    <MapPin className="w-4 h-4 shrink-0 text-slate-400" />
                    <span>{hostel.address}</span>
                  </div>

                  <p className="text-slate-600 text-sm leading-relaxed mb-6">
                    {hostel.about}
                  </p>

                  {/* Amenities List */}
                  <div className="mb-6 pt-4 border-t border-slate-100 flex-grow">
                    <h4 className="text-slate-500 uppercase font-bold text-[10px] tracking-widest mb-3">Facilities Included:</h4>
                    <div className="grid grid-cols-2 gap-2">
                      {hostel.facilities.map((fac, i) => (
                        <span key={i} className="text-slate-700 text-xs flex items-center gap-1.5">
                          <Check className="w-3.5 h-3.5 text-teal-600 shrink-0" />
                          <span>{fac}</span>
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Landmarks alert */}
                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-200/60 mb-6 flex items-start gap-2 text-xs text-slate-600">
                    <Info className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold text-slate-900 block">Nearby Landmark:</span>
                      {hostel.landmark}
                    </div>
                  </div>

                  {/* Hostel Room CTAs */}
                  <div className="grid grid-cols-2 gap-4">
                    <a 
                      href={hostel.googleMapLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold py-3.5 rounded-xl text-xs text-center tracking-wider transition flex items-center justify-center gap-1.5 border border-slate-200"
                    >
                      <MapPin className="w-4 h-4 text-slate-500" />
                      View Location
                    </a>
                    
                    <button 
                      onClick={() => {
                        setInquiryForm(prev => ({ 
                          ...prev, 
                          hostelPreference: hostel.name,
                          message: `Hi NextGen Warden! I am interested in booking accommodation in "${hostel.name}" in Pune starting soon. Please call me.`
                        }));
                        setInquiryModalOpen(true);
                      }}
                      className="bg-slate-900 hover:bg-teal-600 text-white font-extrabold py-3.5 rounded-xl text-xs tracking-wider transition cursor-pointer flex items-center justify-center gap-1.5"
                    >
                      <Send className="w-4 h-4" />
                      Enquire Now
                    </button>
                  </div>

                </div>

              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 6. GALLERY SECTION */}
      <section id="gallery" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs uppercase font-extrabold tracking-widest text-teal-600 block mb-2">Life at NextGen Living</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">Our Photo Gallery</h2>
            <p className="mt-3 text-slate-600 text-sm md:text-base">
              Explore dynamic shots of building exteriors, student dining zones, modern biometric systems and fully managed study rooms.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-1.5 mb-10">
            {[
              { id: 'all', label: 'All Photos' },
              { id: 'building', label: 'Building Exterior' },
              { id: 'rooms', label: 'Bedrooms' },
              { id: 'study', label: 'Study Areas' },
              { id: 'common', label: 'Common & Dinings' },
              { id: 'security', label: 'Security Systems' }
            ].map(cat => (
              <button
                key={cat.id}
                onClick={() => setGalleryCategory(cat.id as any)}
                className={`px-4.5 py-2 font-bold text-xs rounded-full transition cursor-pointer ${
                  galleryCategory === cat.id 
                    ? 'bg-slate-900 text-white shadow-md' 
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Photo Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filteredGallery.map((img) => (
              <div 
                key={img.id}
                onClick={() => setLightboxImage({ url: img.url, title: img.title })}
                className="group relative h-64 bg-slate-100 rounded-2xl overflow-hidden cursor-zoom-in border border-slate-200/50 hover:shadow-lg transition duration-300"
              >
                <img 
                  src={img.url} 
                  alt={img.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
                <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="bg-white/95 backdrop-blur-md p-3 rounded-full shadow-lg text-slate-900 flex items-center gap-1.5 scale-95 group-hover:scale-100 transition">
                    <Eye className="w-4 h-4 text-teal-600" />
                    <span className="text-[10px] uppercase tracking-wider font-extrabold">Zoom Image</span>
                  </div>
                </div>
                {/* Title overlay strip */}
                <div className="absolute bottom-4 left-4 right-4 bg-slate-900/80 backdrop-blur-md py-1.5 px-3 rounded-lg text-white text-[10px] font-bold line-clamp-1 border border-white/5 opacity-0 group-hover:opacity-100 transition-opacity">
                  {img.title}
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 7. SAFETY & SECURITY SECTION (Specific spotlight) */}
      <section className="py-20 bg-slate-950 text-white relative overflow-hidden">
        
        {/* Subtle decorative security grids */}
        <div className="absolute inset-0 z-0 bg-grid-white opacity-5"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left side text info */}
            <div className="lg:col-span-7">
              <span className="text-xs uppercase font-extrabold tracking-widest text-teal-400 block mb-2">Maximum Vigilance</span>
              <h2 className="text-3xl md:text-5xl font-black tracking-tight leading-none mb-6">
                Your Safety Is Our <span className="text-teal-400 font-serif italic">Absolute Priority</span>
              </h2>
              <p className="text-slate-300 text-sm md:text-base leading-relaxed mb-8 max-w-xl">
                At NextGen Living, resident safety always comes first. We employ multi-tiered high-tech and manual surveillance protocols to create a peace-of-mind study environment for candidates and their worrying parents.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[
                  { title: "Biometric Fingerprint Entry", icon: "🔐", desc: "No unauthorized strangers can tail residents inside our hostel lobby." },
                  { title: "24/7 CCTV Monitoring", icon: "📹", desc: "Digital video data feed streamed directly to control rooms." },
                  { title: "Round-the-Clock Security", icon: "🛡️", desc: "Disciplined security guards stationed at entrances 24 hours daily." },
                  { title: "Secure Hostel Premises", icon: "🚨", desc: "Aesthetic high boundaries, gated checkpoints and secure locks." },
                  { title: "Doctor on Call", icon: "🏥", desc: "On-call emergency systems backed by local doctors." },
                  { title: "Professional Management", icon: "👨‍💼", desc: "Proactive female & male administrative supervisors maintaining rules." }
                ].map((item, index) => (
                  <div key={index} className="flex gap-3 items-start">
                    <div className="bg-teal-500/10 text-teal-400 p-2 rounded-xl text-lg shrink-0">
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="font-bold text-white text-sm">{item.title}</h4>
                      <p className="text-xs text-slate-400 mt-1">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right side live monitoring block illustration */}
            <div className="lg:col-span-5 bg-slate-900 border border-slate-800 p-6 md:p-8 rounded-3xl shadow-2xl">
              <div className="flex justify-between items-center mb-6">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 bg-rose-600 rounded-full animate-ping"></div>
                  <span className="text-xs font-black uppercase text-rose-500 font-mono">Live Secure Monitor</span>
                </div>
                <span className="text-[10px] text-slate-500 font-mono">Status: Secure Grid Active</span>
              </div>
              
              <div className="grid grid-cols-2 gap-3 mb-6">
                <div className="h-32 bg-slate-950 rounded-xl relative overflow-hidden group">
                  <img src="https://images.unsplash.com/photo-1549556250-3a54979999e7?auto=format&fit=crop&q=80&w=200" alt="Lobby gate cam" className="w-full h-full object-cover brightness-75 group-hover:scale-102 transition" />
                  <span className="absolute bottom-2 left-2 bg-slate-900/90 text-white font-mono text-[9px] px-1.5 py-0.5 rounded">CAM 01 // MAIN LOBBY</span>
                </div>
                <div className="h-32 bg-slate-950 rounded-xl relative overflow-hidden group">
                  <img src="https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&q=80&w=200" alt="Biometrics entry cam" className="w-full h-full object-cover brightness-75 group-hover:scale-102 transition" />
                  <span className="absolute bottom-2 left-2 bg-slate-900/90 text-white font-mono text-[9px] px-1.5 py-0.5 rounded">CAM 02 // BIOMETRIC</span>
                </div>
                <div className="h-32 bg-slate-950 rounded-xl relative overflow-hidden group">
                  <img src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=200" alt="Common areas cam" className="w-full h-full object-cover brightness-75 group-hover:scale-102 transition" />
                  <span className="absolute bottom-2 left-2 bg-slate-900/90 text-white font-mono text-[9px] px-1.5 py-0.5 rounded">CAM 03 // LOUNGE</span>
                </div>
                <div className="h-32 bg-slate-950 rounded-xl relative overflow-hidden group">
                  <img src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=200" alt="Boundary cam" className="w-full h-full object-cover brightness-75 group-hover:scale-102 transition" />
                  <span className="absolute bottom-2 left-2 bg-slate-900/90 text-white font-mono text-[9px] px-1.5 py-0.5 rounded">CAM 04 // EXTERIOR GATES</span>
                </div>
              </div>

              <a 
                href="tel:+919888888888" 
                className="w-full bg-teal-600 hover:bg-teal-500 py-3 rounded-xl text-center font-bold text-xs block transition duration-200"
              >
                📞 Direct Urgent Security Helpline
              </a>
            </div>

          </div>
        </div>

      </section>

      {/* ADDITIONAL SEGMENT: INTERACTIVE RENT ESTIMATOR */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <div className="bg-[#FAF9F6] border border-slate-200 rounded-3xl p-8 md:p-12 shadow-sm">
            
            <div className="text-center max-w-2xl mx-auto mb-10">
              <span className="text-xs uppercase font-extrabold tracking-widest text-teal-600 block mb-2 font-serif">Quick Calculator</span>
              <h2 className="text-2xl md:text-3xl font-extrabold text-[#111111]">Cost & Rent Estimator</h2>
              <p className="text-slate-500 text-xs md:text-sm mt-2">
                Select your preferred hostel branch and customize food/air cooler packages to get a comprehensive monthly guideline estimate.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              
              {/* Calculator Settings */}
              <div className="space-y-5">
                <div>
                  <label className="block text-slate-800 text-xs font-bold mb-2 uppercase tracking-wide">Select Property:</label>
                  <select 
                    value={calcProperty}
                    onChange={(e) => setCalcProperty(e.target.value)}
                    className="w-full bg-white border border-slate-300 rounded-xl p-3 text-sm focus:border-teal-500 focus:outline-none"
                  >
                    {hostels.map(h => (
                      <option key={h.id} value={h.id}>{h.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-slate-800 text-xs font-bold mb-2 uppercase tracking-wide">Plan Duration (Months):</label>
                  <div className="grid grid-cols-4 gap-2">
                    {[1, 3, 6, 12].map(months => (
                      <button
                        key={months}
                        onClick={() => setCalcDuration(months)}
                        className={`py-2 px-1 rounded-xl text-xs font-bold border transition ${
                          calcDuration === months 
                            ? "bg-slate-950 text-white border-slate-950" 
                            : "bg-white text-slate-700 border-slate-200 hover:bg-slate-100"
                        }`}
                      >
                        {months} {months === 1 ? "Mo" : "Mos"}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-slate-800 text-xs font-bold mb-2 uppercase tracking-wide">Food Package:</label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => setCalcFoodPackage("standard")}
                      className={`p-3 rounded-xl text-left border transition ${
                        calcFoodPackage === "standard" 
                          ? "bg-teal-50 text-teal-800 border-teal-600" 
                          : "bg-white text-slate-700 border-slate-200"
                      }`}
                    >
                      <strong className="block text-xs">Standard Dining</strong>
                      <span className="text-[10px] text-slate-500">Breakfast + Mo-Fr Dinners</span>
                    </button>
                    <button
                      onClick={() => setCalcFoodPackage("premium")}
                      className={`p-3 rounded-xl text-left border transition ${
                        calcFoodPackage === "premium" 
                          ? "bg-teal-50 text-teal-800 border-teal-600" 
                          : "bg-white text-slate-700 border-slate-200"
                      }`}
                    >
                      <strong className="block text-xs">Premium Dining</strong>
                      <span className="text-[10px] text-slate-500">3 Daily Meals + Sunday Special</span>
                    </button>
                  </div>
                </div>

                <div className="flex items-center gap-3 bg-white p-3.5 rounded-xl border border-slate-200">
                  <input 
                    type="checkbox" 
                    id="calcAcRoom"
                    checked={calcAcRoom}
                    onChange={(e) => setCalcAcRoom(e.target.checked)}
                    className="w-4 h-4 text-teal-600 accent-teal-600 rounded"
                  />
                  <label htmlFor="calcAcRoom" className="text-xs text-slate-800 font-bold cursor-pointer">
                    Install Air Cooler / AC Unit Add-on (+₹1,500/Month)
                  </label>
                </div>
              </div>

              {/* Calculator Output Displays */}
              <div className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between">
                <div>
                  <span className="text-teal-600 text-xs uppercase tracking-widest font-black block mb-1">Calculated Estimate</span>
                  <h4 className="text-slate-900 text-base font-extrabold mb-4">Plan Cost Overview</h4>
                  
                  <div className="space-y-2 text-xs text-slate-600">
                    <div className="flex justify-between border-b border-slate-100 pb-2">
                      <span>Base Base PG Rent:</span>
                      <span className="font-mono text-slate-900 font-semibold">₹{calcProperty === "atul-plaza" ? "5,200" : calcProperty === "pratibha-angan" ? "4,800" : calcProperty === "yashwant-apartment" ? "5,000" : "4,900"}/mo</span>
                    </div>
                    <div className="flex justify-between border-b border-slate-100 pb-2">
                      <span>Food package premium tier:</span>
                      <span className="font-mono text-slate-900 font-semibold">₹{calcFoodPackage === "premium" ? "1,800" : "900"}/mo</span>
                    </div>
                    <div className="flex justify-between border-b border-slate-100 pb-2">
                      <span>Air Cooler/AC unit surcharge:</span>
                      <span className="font-mono text-slate-900 font-semibold">₹{calcAcRoom ? "1,500" : "0"}/mo</span>
                    </div>
                    <div className="flex justify-between border-b border-slate-100 pb-2">
                      <span>Calculated Duration:</span>
                      <span className="text-slate-900 font-semibold">{calcDuration} Months</span>
                    </div>
                  </div>
                </div>

                <div className="pt-6 border-t border-slate-100">
                  <div className="flex justify-between items-end mb-4">
                    <span className="text-slate-500 text-xs">Total Cost Guideline:</span>
                    <span className="text-3xl font-black text-slate-950 font-serif leading-none">₹{calculateTotalCost().toLocaleString()}</span>
                  </div>
                  <p className="text-[10px] text-slate-400 mb-4 leading-normal">
                    *Estimates based on current occupancy variables. Refundable security deposit is collected at actual registration time.
                  </p>

                  <button 
                    onClick={() => {
                      const selName = hostels.find(h => h.id === calcProperty)?.name || "NextGen Living Property";
                      setInquiryForm(prev => ({
                        ...prev,
                        hostelPreference: selName,
                        message: `Self calculated package: Duration=${calcDuration} months, Food=${calcFoodPackage}, Cooling=${calcAcRoom ? "AC Installed" : "Standard Wall Fan"}.`
                      }));
                      setInquiryModalOpen(true);
                    }}
                    className="w-full bg-teal-600 hover:bg-teal-700 text-white font-bold py-3.5 rounded-xl text-center text-xs tracking-wider cursor-pointer transition flex items-center justify-center gap-1.5"
                  >
                    <Calendar className="w-4 h-4" />
                    Lock In This Plan & Register
                  </button>
                </div>

              </div>

            </div>

          </div>
        </div>
      </section>

      {/* 8. TESTIMONIALS */}
      <section id="testimonials" className="py-20 bg-slate-50 border-t border-slate-200/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs uppercase font-extrabold tracking-widest text-teal-600 block mb-2">Resident Word of Mouth</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">What Our Residents Say</h2>
            <p className="mt-4 text-base text-slate-600">
              Read real feedback verified straight from the active feedback panels of our Pune properties.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((test) => (
              <div 
                key={test.id} 
                className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200/60 hover:shadow-md transition-all flex flex-col justify-between h-full relative"
              >
                <div>
                  
                  {/* Glowing graphic quotation quotes */}
                  <span className="absolute top-6 right-8 text-teal-500/10 text-7xl font-sans block leading-none select-none">“</span>

                  {/* Star rating row */}
                  <div className="flex gap-1 mb-4 select-none">
                    {[...Array(test.rating)].map((_, i) => (
                      <Star key={i} className="w-4.5 h-4.5 fill-amber-500 text-amber-500 shrink-0" />
                    ))}
                  </div>

                  <p className="text-slate-600 text-sm leading-relaxed mb-6 italic relative z-10">
                    "{test.text}"
                  </p>
                </div>

                <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
                  <img 
                    src={test.avatar} 
                    alt={test.name} 
                    className="w-10 h-10 rounded-full object-cover border"
                  />
                  <div>
                    <h4 className="font-extrabold text-slate-900 text-sm">{test.name}</h4>
                    <p className="text-xs text-slate-500">{test.role}</p>
                  </div>
                </div>

              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 9. FAQ SECTION */}
      <section id="faq" className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs uppercase font-extrabold tracking-widest text-teal-600 block mb-2">Queries Solved</span>
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Frequently Asked Questions</h2>
            <p className="mt-3 text-slate-500 text-xs md:text-sm">
              Got clear questions about rents, rules, visitor registers, food packages, or deposits? Check below details.
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => {
              const isOpen = activeFaq === index;
              return (
                <div 
                  key={index} 
                  className="bg-[#FAF9F6] border border-slate-200 rounded-2xl overflow-hidden transition-all duration-200"
                >
                  <button
                    onClick={() => setActiveFaq(isOpen ? null : index)}
                    className="w-full text-left py-5 px-6 flex justify-between items-center gap-4 cursor-pointer focus:outline-none"
                  >
                    <span className="font-bold text-slate-950 text-sm md:text-base flex items-center gap-2">
                      <HelpCircle className="w-4 h-4 text-teal-600 shrink-0" />
                      {faq.q}
                    </span>
                    <ChevronDown className={`w-5 h-5 text-slate-500 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
                  </button>

                  <div className={`transition-all duration-300 ease-in-out ${isOpen ? 'max-h-60 border-t border-slate-200' : 'max-h-0 overflow-hidden'}`}>
                    <p className="p-6 text-xs md:text-sm text-slate-600 leading-relaxed bg-white">
                      {faq.a}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* 10. CONTACT US SECTION */}
      <section id="contact" className="py-20 bg-slate-50 border-t border-slate-200/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs uppercase font-extrabold tracking-widest text-teal-600 block mb-2">Plan Your Visit</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">Get In Touch</h2>
            <p className="mt-4 text-base text-slate-600">
              Submit your specific room preferences or send us custom queries. Our support desk warden stays online to response instantly.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Left Column (Address, Phone, Maps panel) */}
            <div className="lg:col-span-5 space-y-6">
              
              <div className="bg-white p-6 rounded-3xl border border-slate-200/60 shadow-sm space-y-5">
                <h3 className="font-black text-slate-950 text-lg mb-4 flex items-center gap-2">
                  <span>📍</span> Office Coordinates
                </h3>

                <div className="flex gap-3 items-start text-sm">
                  <MapPin className="w-5 h-5 text-teal-600 shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-slate-900">Pune Headquarters Address</strong>
                    <span className="text-slate-600 text-xs leading-relaxed block mt-1">
                      Atul Plaza Complex, Opp. Bharati Vidyapeeth University Campus Ground Roads, Katraj, Pune, Maharashtra 411046
                    </span>
                  </div>
                </div>

                <div className="flex gap-3 items-start text-sm pt-2 border-t border-slate-100">
                  <Phone className="w-5 h-5 text-teal-600 shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-slate-900">Active Mobile Number Helpline</strong>
                    <a href="tel:+919888888888" className="text-teal-600 text-xs font-bold hover:underline font-mono">
                      +91 98888 88888
                    </a>
                  </div>
                </div>

                <div className="flex gap-3 items-start text-sm pt-2 border-t border-slate-100">
                  <Mail className="w-5 h-5 text-teal-600 shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-slate-900">General Enquiries Email ID</strong>
                    <a href="mailto:info@nextgenliving.in" className="text-teal-600 text-xs font-bold hover:underline">
                      info@nextgenliving.in
                    </a>
                  </div>
                </div>

                <div className="flex gap-3 items-start text-sm pt-2 border-t border-slate-100">
                  <ExternalLink className="w-5 h-5 text-teal-600 shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-slate-900">Official Web Domain</strong>
                    <span className="text-slate-650 text-xs font-mono">nextgenliving.in</span>
                  </div>
                </div>
              </div>

              {/* Curated visual mock map representing Pune branches of NextGen */}
              <div className="bg-slate-900 text-white rounded-3xl overflow-hidden p-6 relative h-64 border border-slate-800 shadow-xl flex flex-col justify-end">
                <div className="absolute inset-0 opacity-40">
                  <img 
                    src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=600" 
                    alt="Pune Map Layout representation" 
                    className="w-full h-full object-cover filter grayscale contrast-125"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/40 to-transparent"></div>
                
                <div className="relative z-10">
                  <span className="text-[10px] uppercase font-bold tracking-widest text-teal-400 block mb-1">Open Street Map Grid</span>
                  <h4 className="text-sm font-black text-white">Katraj & Hinjawadi Branches Connected</h4>
                  <p className="text-xs text-slate-400 mt-1">Showing 4 Lucky Boys & Girls hostels within Pune limits.</p>
                  
                  <div className="mt-4 flex gap-2">
                    <a 
                      href="https://maps.google.com/?q=Pune+Katraj+Hostels"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-teal-600 hover:bg-teal-500 text-white text-[11px] font-bold px-3 py-2 rounded-lg transition"
                    >
                      Get Driving Directions ➔
                    </a>
                  </div>
                </div>
              </div>

            </div>

            {/* Right Column (Highly polished Contact Form) */}
            <div className="lg:col-span-7">
              <div className="bg-white border border-slate-200 p-8 rounded-3xl shadow-sm">
                <h3 className="font-black text-slate-950 text-lg mb-6 flex items-center gap-2">
                  <span>✉️</span> Submit Reservation Inquiry
                </h3>

                <form onSubmit={handleFormSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-slate-800 text-xs font-bold mb-2 uppercase tracking-wide">Your Full Name *</label>
                      <input 
                        type="text"
                        required
                        value={inquiryForm.name}
                        onChange={(e) => setInquiryForm(prev => ({ ...prev, name: e.target.value }))}
                        placeholder="e.g. Amit Kulkarni"
                        className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 text-xs md:text-sm focus:border-teal-500 focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-800 text-xs font-bold mb-2 uppercase tracking-wide">Active Mobile Phone *</label>
                      <input 
                        type="tel"
                        required
                        value={inquiryForm.phone}
                        onChange={(e) => setInquiryForm(prev => ({ ...prev, phone: e.target.value }))}
                        placeholder="e.g. +91 98765 43210"
                        className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 text-xs md:text-sm focus:border-teal-500 focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-slate-800 text-xs font-bold mb-2 uppercase tracking-wide">Email Id (Optional)</label>
                      <input 
                        type="email"
                        value={inquiryForm.email}
                        onChange={(e) => setInquiryForm(prev => ({ ...prev, email: e.target.value }))}
                        placeholder="e.g. info@domain.com"
                        className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 text-xs md:text-sm focus:border-teal-500 focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-800 text-xs font-bold mb-2 uppercase tracking-wide">College OR Office Name</label>
                      <input 
                        type="text"
                        value={inquiryForm.collegeOrOffice}
                        onChange={(e) => setInquiryForm(prev => ({ ...prev, collegeOrOffice: e.target.value }))}
                        placeholder="e.g. Symbiosis College, Pune"
                        className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 text-xs md:text-sm focus:border-teal-500 focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-slate-800 text-xs font-bold mb-2 uppercase tracking-wide">Preferred Hostel Branch</label>
                      <select
                        value={inquiryForm.hostelPreference}
                        onChange={(e) => setInquiryForm(prev => ({ ...prev, hostelPreference: e.target.value }))}
                        className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 text-xs md:text-sm focus:border-teal-500 focus:bg-white focus:outline-none"
                      >
                        {hostels.map((h, i) => (
                          <option key={i} value={h.name}>{h.name}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-slate-800 text-xs font-bold mb-2 uppercase tracking-wide">Room Preference</label>
                      <select
                        value={inquiryForm.roomPreference}
                        onChange={(e) => setInquiryForm(prev => ({ ...prev, roomPreference: e.target.value }))}
                        className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 text-xs md:text-sm focus:border-teal-500 focus:bg-white focus:outline-none"
                      >
                        <option value="2 Sharing Room">👭 2 Sharing Room</option>
                        <option value="Single Furnished Custom">👤 Single Private Bed</option>
                        <option value="Collab Multi-beds">👥 Bunk Beds Cluster</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-slate-800 text-xs font-bold mb-2 uppercase tracking-wide">Custom message details:</label>
                    <textarea 
                      rows={4}
                      value={inquiryForm.message}
                      onChange={(e) => setInquiryForm(prev => ({ ...prev, message: e.target.value }))}
                      placeholder="e.g., Any diet guidelines, expected date of shifting, or details about the security deposit."
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 text-xs md:text-sm focus:border-teal-500 focus:bg-white focus:outline-none"
                    ></textarea>
                  </div>

                  <button 
                    type="submit"
                    className="w-full bg-slate-950 hover:bg-teal-600 text-white font-extrabold uppercase py-4 rounded-xl text-xs tracking-wider transition duration-300 cursor-pointer flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    Submit Secure Inquiry Form
                  </button>
                </form>

              </div>
            </div>

          </div>

        </div>
      </section>

      {/* FINAL CONCAT CTA JUMBOTRON */}
      <section className="bg-slate-950 text-white py-16 border-t border-slate-800 text-center relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 relative z-10 space-y-6">
          <span className="text-xs uppercase font-extrabold tracking-widest text-teal-400 block mb-2 font-serif">Quick Relocation</span>
          <h2 className="text-3xl md:text-5xl font-black tracking-tight leading-none">Ready to Move In?</h2>
          <p className="text-slate-300 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
            Book your room today and experience safe, comfortable, and affordable living at NextGen Living hostels in Pune.
          </p>

          <div className="pt-4 flex flex-wrap justify-center gap-4">
            <a 
              href="tel:+919888888888" 
              className="bg-teal-600 hover:bg-teal-500 text-white text-xs font-bold px-6 py-3.5 rounded-xl tracking-wider uppercase transition inline-flex items-center gap-1.5"
            >
              <Phone className="w-4 h-4" />
              Call Now
            </a>
            <a 
              href="https://wa.me/919888888888?text=Hello,%20I'm%20interested%20in%20NextGen%20Living" 
              target="_blank"
              rel="noopener noreferrer"
              className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold px-6 py-3.5 rounded-xl tracking-wider uppercase transition inline-flex items-center gap-1.5"
            >
              💬 WhatsApp Us
            </a>
            <a 
              href="https://maps.google.com/?q=Symbiosis+Infotech+Campus+Hinjawadi+Pune" 
              target="_blank"
              rel="noopener noreferrer"
              className="bg-slate-900 border border-slate-800 hover:bg-slate-850 text-white text-xs font-bold px-6 py-3.5 rounded-xl tracking-wider uppercase transition inline-flex items-center gap-1.5"
            >
              📍 Get Directions
            </a>
          </div>
        </div>
      </section>

      {/* SWISS BRANDING FOOTER */}
      <footer className="bg-slate-900 text-[#E5E4E2] py-12 px-4 border-t border-slate-800 text-xs md:text-sm">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h4 className="font-extrabold text-white text-base mb-3 flex items-center gap-2">
              <Compass className="w-5 h-5 text-teal-400 rotate-45" /> NextGen Living
            </h4>
            <p className="text-slate-400 text-xs leading-relaxed max-w-sm">
              Providing premium student PG and corporate boys & girls rooms across multiple landmarks in Pune, Maharashtra.
            </p>
          </div>
          <div>
            <h4 className="font-bold text-white text-xs uppercase tracking-widest mb-3">Pune Landmarks Connected</h4>
            <ul className="text-slate-400 text-xs space-y-2">
              <li>• Katraj (Near Bharati Vidyapeeth Campus)</li>
              <li>• Hinjawadi Phase 1 (Near Symbiosis Gate)</li>
              <li>• Bibwewadi (Near VIIT / VIT College grounds)</li>
              <li>• Akurdi (Near D.Y. Patil International University)</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-white text-xs uppercase tracking-widest mb-3">Follow Us</h4>
            <div className="flex gap-4 text-xs font-semibold">
              <a href="#" className="hover:text-teal-400 text-slate-300">Instagram</a>
              <span className="text-slate-700">|</span>
              <a href="#" className="hover:text-teal-400 text-slate-300">Facebook</a>
              <span className="text-slate-700">|</span>
              <a href="#" className="hover:text-teal-400 text-slate-300">YouTube</a>
            </div>
            <p className="text-[10px] text-slate-500 mt-4">
              All properties are certified by local municipal safety bodies.
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-[11px] text-slate-500">
          <p>© {new Date().getFullYear()} NextGenLiving Hostels Pune. All Rights Reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:underline">Privacy Policy</a>
            <span>•</span>
            <a href="#" className="hover:underline">Refund Policy</a>
            <span>•</span>
            <a href="#" className="hover:underline">Terms of Staying</a>
          </div>
        </div>
      </footer>

      {/* FLOAT ACTION BUTTON HUD */}
      <div className="fixed bottom-6 right-6 z-45 flex flex-col gap-3">
        <a 
          href="https://wa.me/919888888888?text=Hello,%20I'm%20requesting%20available%20spots%20guideline"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-emerald-600 hover:bg-emerald-500 text-white p-3.5 rounded-full shadow-2xl flex items-center justify-center transition-all duration-300 transform hover:scale-110 relative group"
        >
          <span className="absolute right-14 bg-emerald-950 text-white text-[10px] py-1 px-2.5 rounded-lg opacity-0 group-hover:opacity-100 transition whitespace-nowrap font-bold">
            Chat on WhatsApp
          </span>
          <span className="text-lg">💬</span>
        </a>

        <a 
          href="tel:+919888888888"
          className="bg-teal-600 hover:bg-teal-500 text-white p-3.5 rounded-full shadow-2xl flex items-center justify-center transition-all duration-300 transform hover:scale-110 relative group"
        >
          <span className="absolute right-14 bg-teal-950 text-white text-[10px] py-1 px-2.5 rounded-lg opacity-0 group-hover:opacity-100 transition whitespace-nowrap font-bold">
            Call Warden Now
          </span>
          <Phone className="w-5 h-5" />
        </a>
      </div>

      {/* ADMIN PORTAL PANEL OVERLAY DRAWER */}
      {adminMode && (
        <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200">
            
            <div className="p-6 md:p-8 border-b border-slate-100 flex justify-between items-center bg-slate-950 text-white rounded-t-3xl">
              <div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                  <span className="text-xs uppercase font-mono text-emerald-400 font-bold tracking-widest">Warden Dashboard Connected</span>
                </div>
                <h2 className="text-xl font-black mt-1">NextGen Living Registrations Panel</h2>
              </div>
              <button 
                onClick={() => setAdminMode(false)}
                className="bg-white/10 hover:bg-white/20 text-white p-2 rounded-xl transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 md:p-8">
              <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl mb-6 text-xs text-slate-600">
                <p className="font-bold text-slate-800">💡 Staff Portal Guide:</p>
                This local engine stores submitted booking registrations securely inside the browser's <strong>localStorage</strong>. You can confirm calls, update statuses to 'Contacted' or 'Confirmed', or clean records directly.
              </div>

              {inquiries.length === 0 ? (
                <div className="text-center py-12 border-2 border-dashed border-slate-200 rounded-2xl">
                  <UserCheck className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                  <p className="text-slate-500 text-sm">No new student inquiries submitted yet.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {inquiries.map((inq) => (
                    <div 
                      key={inq.id} 
                      className="bg-white border rounded-2xl p-5 shadow-sm space-y-3 relative"
                    >
                      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2">
                        <div>
                          <h4 className="font-extrabold text-slate-900 text-base">{inq.name}</h4>
                          <span className="text-[10px] text-slate-400 font-mono">ID: {inq.id}  •  Submitted: {inq.createdAt}</span>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase text-center w-max ${
                          inq.status === 'Confirmed' ? 'bg-emerald-100 text-emerald-800' :
                          inq.status === 'Contacted' ? 'bg-blue-100 text-blue-800' : 'bg-amber-100 text-amber-800'
                        }`}>
                          ● {inq.status}
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 text-xs pt-2 border-y border-slate-100 py-3">
                        <div>
                          <span className="text-slate-400 block">Phone Number:</span>
                          <strong className="text-slate-900 font-mono">{inq.phone}</strong>
                        </div>
                        <div>
                          <span className="text-slate-400 block">Email Address:</span>
                          <strong className="text-slate-900">{inq.email}</strong>
                        </div>
                        <div>
                          <span className="text-slate-400 block">College / Corporate Office:</span>
                          <strong className="text-slate-900">{inq.collegeOrOffice}</strong>
                        </div>
                        <div>
                          <span className="text-slate-400 block">Inquired Hostel Branch:</span>
                          <strong className="text-teal-700">{inq.hostelPreference}</strong>
                        </div>
                        <div>
                          <span className="text-slate-400 block">Room Preference:</span>
                          <strong className="text-slate-900">{inq.roomPreference}</strong>
                        </div>
                      </div>

                      <div>
                        <span className="text-slate-400 text-xs block">Resident Message:</span>
                        <p className="text-slate-600 text-xs leading-relaxed mt-1 bg-slate-50 p-3 rounded-lg border">
                          "{inq.message}"
                        </p>
                      </div>

                      <div className="flex flex-wrap justify-end gap-2 pt-3">
                        <button 
                          onClick={() => updateStatus(inq.id, 'Contacted')}
                          className="px-3.5 py-1.5 bg-blue-50 hover:bg-blue-100 text-blue-700 font-bold text-xs rounded-lg transition"
                        >
                          Mark Contacted
                        </button>
                        <button 
                          onClick={() => updateStatus(inq.id, 'Confirmed')}
                          className="px-3.5 py-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 font-bold text-xs rounded-lg transition"
                        >
                          Confirm PG Admission
                        </button>
                        <button 
                          onClick={() => deleteInquiry(inq.id)}
                          className="px-3.5 py-1.5 bg-rose-50 hover:bg-rose-100 text-rose-600 font-bold text-xs rounded-lg transition"
                        >
                          Delete Record
                        </button>
                      </div>

                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="p-6 border-t border-slate-100 bg-slate-50 rounded-b-3xl text-right">
              <button 
                onClick={() => setAdminMode(false)}
                className="bg-slate-900 hover:bg-slate-800 text-white font-bold px-6 py-2.5 rounded-xl text-xs transition cursor-pointer"
              >
                Close Portal
              </button>
            </div>

          </div>
        </div>
      )}

      {/* FLYER / BROCHURE POPUP MODAL */}
      {brochureOpen && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border">
            
            <div className="p-6 bg-teal-600 text-white flex justify-between items-center">
              <div>
                <span className="text-[10px] uppercase font-bold tracking-widest text-teal-200">Information Flyer</span>
                <h3 className="text-lg font-black mt-1">NextGen Living Pune Brochure</h3>
              </div>
              <button 
                onClick={() => setBrochureOpen(false)}
                className="bg-white/10 hover:bg-white/20 text-white p-1.5 rounded-lg cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              
              <div className="border border-slate-200 p-4 rounded-2xl bg-[#FAF9F6] text-xs space-y-3">
                <div className="flex justify-between items-center border-b pb-2">
                  <strong className="text-slate-900 text-sm">NextGen Living</strong>
                  <span className="text-teal-600 font-black">₹5,000 / Month</span>
                </div>
                <p className="text-slate-600 leading-relaxed font-mono text-[11px]">
                  ✓ Fully Furnished Bed setups<br />
                  ✓ High-Speed WiFi internet<br />
                  ✓ Geyser water & RO Filters<br />
                  ✓ CCTV & biometric security gates<br />
                  ✓ Daily Clean Room Mopping
                </p>
                <hr />
                <p className="text-[10px] text-slate-400">
                  Branches at: Katraj, Hinjawadi Phase 1, Bibwewadi VIT College Road, Akurdi Chowk.
                </p>
              </div>

              <div className="bg-slate-100 p-4 rounded-xl flex gap-3 items-center">
                <Info className="w-5 h-5 text-teal-600 shrink-0" />
                <p className="text-xs text-slate-600 leading-normal">
                  Alternatively, you can trigger standard browser printing to save this page layout directly as a PDF.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button 
                  onClick={() => {
                    window.print();
                    setBrochureOpen(false);
                  }}
                  className="bg-slate-900 hover:bg-slate-800 text-white py-3.5 rounded-xl font-bold text-xs cursor-pointer transition flex items-center justify-center gap-1.5"
                >
                  <Download className="w-4 h-4" />
                  Print Page PDF
                </button>
                <button 
                  onClick={() => setBrochureOpen(false)}
                  className="bg-teal-600 hover:bg-teal-700 text-white py-3.5 rounded-xl font-bold text-xs cursor-pointer transition"
                >
                  Close Preview
                </button>
              </div>

            </div>

          </div>
        </div>
      )}

      {/* SECURE LIGHTBOX PICTURE POPUP MODAL */}
      {lightboxImage && (
        <div 
          className="fixed inset-0 bg-slate-950/95 z-50 flex items-center justify-center p-4 cursor-zoom-out"
          onClick={() => setLightboxImage(null)}
        >
          <div className="relative max-w-4xl w-full max-h-[85vh] flex flex-col items-center">
            <button 
              onClick={() => setLightboxImage(null)}
              className="absolute -top-12 right-0 text-white hover:text-teal-400 transition flex items-center gap-1 text-xs cursor-pointer"
            >
              <X className="w-5 h-5" />
              <span>Close</span>
            </button>
            <img 
              src={lightboxImage.url} 
              alt={lightboxImage.title} 
              className="rounded-2xl max-w-full max-h-[75vh] object-contain shadow-2xl border border-white/10"
            />
            <p className="text-white text-sm font-bold mt-4 tracking-wide bg-slate-900/80 px-4 py-2 rounded-lg border border-white/5">
              {lightboxImage.title}
            </p>
          </div>
        </div>
      )}

      {/* ONLINE INQUIRY / BOOK VISIT MODAL */}
      {inquiryModalOpen && (
        <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border">
            
            <div className="p-6 bg-slate-950 text-white flex justify-between items-center">
              <div>
                <span className="text-[10px] uppercase font-bold tracking-widest text-teal-400 font-mono">NextGen Pune</span>
                <h3 className="text-lg font-black mt-1">Book Room / Plan Visit</h3>
              </div>
              <button 
                onClick={() => setInquiryModalOpen(false)}
                className="bg-white/10 hover:bg-white/20 text-white p-1.5 rounded-lg cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleFormSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-slate-800 text-xs font-bold mb-2 uppercase tracking-wide">Full Name *</label>
                <input 
                  type="text"
                  required
                  value={inquiryForm.name}
                  onChange={(e) => setInquiryForm(prev => ({ ...prev, name: e.target.value }))}
                  placeholder="e.g. Sahil Shinde"
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 text-xs focus:border-teal-500 focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-slate-800 text-xs font-bold mb-2 uppercase tracking-wide">Mobile Phone Number *</label>
                <input 
                  type="tel"
                  required
                  value={inquiryForm.phone}
                  onChange={(e) => setInquiryForm(prev => ({ ...prev, phone: e.target.value }))}
                  placeholder="e.g. +91 91122 33445"
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 text-xs focus:border-teal-500 focus:bg-white focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-800 text-xs font-bold mb-2 uppercase tracking-wide">Select Property</label>
                  <select
                    value={inquiryForm.hostelPreference}
                    onChange={(e) => setInquiryForm(prev => ({ ...prev, hostelPreference: e.target.value }))}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 text-xs focus:border-teal-500 focus:bg-white focus:outline-none"
                  >
                    {hostels.map((h, i) => (
                      <option key={i} value={h.name}>{h.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-slate-800 text-xs font-bold mb-2 uppercase tracking-wide">College / Office</label>
                  <input 
                    type="text"
                    value={inquiryForm.collegeOrOffice}
                    onChange={(e) => setInquiryForm(prev => ({ ...prev, collegeOrOffice: e.target.value }))}
                    placeholder="e.g. D.Y. Patil Pune"
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 text-xs focus:border-teal-500 focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-800 text-xs font-bold mb-2 uppercase tracking-wide">Message Query details:</label>
                <textarea 
                  rows={3}
                  value={inquiryForm.message}
                  onChange={(e) => setInquiryForm(prev => ({ ...prev, message: e.target.value }))}
                  placeholder="Ask and clarify rules or specify visitor register details."
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 text-xs focus:border-teal-500 focus:bg-white focus:outline-none"
                ></textarea>
              </div>

              <button 
                type="submit"
                className="w-full bg-teal-600 hover:bg-teal-700 text-white font-extrabold py-4 rounded-xl text-xs uppercase tracking-wider transition duration-200 cursor-pointer flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" />
                Submit Reservation Request
              </button>
            </form>

          </div>
        </div>
      )}

    </div>
  );
}
