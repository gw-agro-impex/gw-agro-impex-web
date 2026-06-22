// import { createFileRoute, Link } from "@tanstack/react-router";
// import { useState } from "react";
// import { Truck, Wrench, Package, Play, Ship } from "lucide-react";
// import { ServiceCard } from "../components/ServiceCard";
// import { PartnerMarquee } from "../components/PartnerMarquee";
// import { CTABanner } from "../components/CTABanner";

// export const Route = createFileRoute("/services")({
//   head: () => ({
//     meta: [
//       { title: "Services — G&W Agro Impex" },
//       { name: "description", content: "Tractor export, spare parts supply, and global logistics services from G&W Agro Impex." },
//     ],
//   }),
//   component: ServicesPage,
// });

// const services = [
//   { title: "Tractor Export", image: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=600&q=80", Icon: Ship },
//   { title: "Machinery Export", image: "https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?w=600&q=80", Icon: Truck },
//   { title: "Spare Parts Supply", image: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=600&q=80", Icon: Wrench },
//   { title: "Logistics & Customs", image: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=600&q=80", Icon: Package },
// ];

// const tabs = {
//   "Quality Standards": [
//     "https://images.unsplash.com/photo-1592194996308-7b43878e84a6?w=500&q=80",
//     "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=500&q=80",
//     "https://images.unsplash.com/photo-1560493676-04071c5f467b?w=500&q=80",
//   ],
//   "Global Network": [
//     "https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=500&q=80",
//     "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=500&q=80",
//     "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=500&q=80",
//   ],
//   "Our Machinery": [
//     "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=500&q=80",
//     "https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?w=500&q=80",
//     "https://images.unsplash.com/photo-1592194996308-7b43878e84a6?w=500&q=80",
//   ],
// };

// function ServicesPage() {
//   const [tab, setTab] = useState<keyof typeof tabs>("Quality Standards");
//   return (
//     <>
//       {/* Hero */}
//       <section className="relative h-[40vh] min-h-[280px] flex items-center justify-center text-white text-center">
//         <img src="https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=1600&q=80" alt="" className="absolute inset-0 w-full h-full object-cover" />
//         <div className="absolute inset-0 bg-dark/65" />
//         <div className="relative z-10">
//           <p className="text-sm tracking-widest text-white/80"><Link to="/" className="hover:text-accent">HOME</Link> / <span className="text-accent">SERVICES</span></p>
//           <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl font-bold mt-2">Services</h1>
//         </div>
//       </section>

//       {/* Services Grid */}
//       <section className="py-24 bg-background">
//         <div className="max-w-7xl mx-auto px-4">
//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
//             {services.map(s => <ServiceCard key={s.title} {...s} />)}
//           </div>
//         </div>
//       </section>

//       <PartnerMarquee />

//       {/* Mission */}
//       <section className="relative py-32 text-white">
//         <img src="https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?w=1600&q=80" alt="" className="absolute inset-0 w-full h-full object-cover" />
//         <div className="absolute inset-0 bg-dark/70" />
//         <div className="relative z-10 max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 items-center gap-8">
//           <div className="md:col-span-2">
//             <h2 className="font-heading text-4xl md:text-5xl font-bold leading-tight">Tractors That Power<br/>the Future of Agriculture</h2>
//           </div>
//           <div className="flex flex-col items-center md:items-end gap-4">
//             <button className="w-20 h-20 rounded-full bg-white text-primary grid place-items-center hover:scale-110 transition-all shadow-xl">
//               <Play size={28} fill="currentColor" />
//             </button>
//             <p className="font-heading tracking-widest uppercase text-xs text-accent">Watch our video</p>
//           </div>
//         </div>
//       </section>

//       {/* Tabbed Section */}
//       <section className="py-24 bg-background">
//         <div className="max-w-7xl mx-auto px-4">
//           <div className="flex flex-wrap justify-center gap-2 md:gap-4 mb-10">
//             {(Object.keys(tabs) as Array<keyof typeof tabs>).map(t => (
//               <button
//                 key={t}
//                 onClick={() => setTab(t)}
//                 className={`px-6 py-3 rounded-md font-heading font-semibold transition-all duration-200 ${tab === t ? "bg-primary text-white" : "bg-muted text-foreground hover:bg-muted"}`}
//               >
//                 {t}
//               </button>
//             ))}
//           </div>
//           <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
//             {tabs[tab].map((src, i) => (
//               <img key={i} src={src} alt={tab} className="w-full h-72 object-cover rounded-lg" />
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Feature */}
//       <section className="py-24 bg-muted">
//         <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
//           <div className="relative">
//             <div className="absolute -top-6 -left-6 w-48 h-48 rounded-full bg-primary/15" />
//             <img src="https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=900&q=80" alt="" className="relative rounded-lg w-full h-[480px] object-cover" />
//           </div>
//           <div>
//             <p className="text-accent font-heading tracking-widest uppercase text-sm mb-2">What We Do</p>
//             <h2 className="font-heading text-4xl font-bold mb-5">Reliable Tractors for Global Growth</h2>
//             <p className="text-muted-foreground mb-3">We partner with the world's leading manufacturers to deliver tractors and machinery that meet the demands of modern agriculture.</p>
//             <p className="text-muted-foreground mb-8">From sourcing to last-mile delivery, every step is handled by our expert team.</p>
//             <div className="grid grid-cols-3 gap-4">
//               {[
//                 { Icon: Truck, label: "Export" },
//                 { Icon: Wrench, label: "Maintenance" },
//                 { Icon: Package, label: "Logistics" },
//               ].map(({ Icon, label }) => (
//                 <div key={label} className="bg-primary text-white rounded-lg p-5 text-center">
//                   <Icon size={28} className="mx-auto mb-2" />
//                   <p className="font-heading font-semibold">{label}</p>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       </section>

//       <CTABanner />
//     </>
//   );
// }
