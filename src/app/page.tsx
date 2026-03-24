"use client";

import {
  ArrowRight,
  CheckCircle,
  Heart,
  Mail,
  MapPin,
  ShieldCheck,
  Sparkles,
  Truck,
} from "lucide-react";
import Image from "next/image";
import { useState } from "react";

export default function Home() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#1A2E20] selection:bg-[#E06D53] selection:text-white font-sans overflow-x-hidden">
      {/* NAVBAR - Glassmorphism */}
      <nav className="fixed w-full z-50 top-0 transition-all duration-300 bg-[#FDFBF7]/80 backdrop-blur-xl border-b border-[#1A2E20]/5">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🌾</span>
            <span className="text-2xl font-black tracking-tighter text-[#1A2E20]">
              UberBeda.
            </span>
          </div>
          <a
            href="#waitlist"
            className="group relative px-6 py-2.5 bg-[#1A2E20] text-white rounded-full font-semibold overflow-hidden transition-all hover:scale-105"
          >
            <span className="relative z-10 flex items-center gap-2">
              S'inscrire{" "}
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </span>
            <div className="absolute inset-0 bg-[#E06D53] transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300"></div>
          </a>
        </div>
      </nav>

      <main>
        {/* HERO SECTION - Typographie massive & asymétrie */}
        <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 px-6 overflow-hidden">
          {/* Arrière-plan décoratif subtil */}
          <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gradient-to-tr from-[#E06D53]/10 to-[#F29C38]/5 rounded-full blur-[120px] -z-10 translate-x-1/3 -translate-y-1/4" />
          <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-[#1A2E20]/5 rounded-full blur-[100px] -z-10 -translate-x-1/3 translate-y-1/3" />

          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-20">
              <div className="flex-1 text-center lg:text-left z-10">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[#1A2E20]/10 text-[#1A2E20] font-bold text-sm mb-8 shadow-sm">
                  <span className="flex h-2 w-2 rounded-full bg-[#E06D53] animate-pulse"></span>
                  Lancement imminent à Cherbourg
                </div>

                <h1 className="text-6xl sm:text-7xl lg:text-[5.5rem] font-black leading-[1.05] tracking-tighter mb-6 text-[#1A2E20]">
                  Du producteur <br className="hidden lg:block" />à votre{" "}
                  <span className="relative whitespace-nowrap">
                    <span className="relative z-10 text-transparent bg-clip-text bg-gradient-to-r from-[#E06D53] to-[#F29C38]">
                      assiette.
                    </span>
                    <svg
                      className="absolute w-full h-4 -bottom-1 left-0 text-[#F29C38]/30 -z-10"
                      viewBox="0 0 100 20"
                      preserveAspectRatio="none"
                    >
                      <path
                        d="M0,15 Q50,5 100,15"
                        stroke="currentColor"
                        strokeWidth="6"
                        fill="none"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                </h1>

                <p className="text-lg lg:text-xl text-[#1A2E20]/70 mb-10 max-w-2xl mx-auto lg:mx-0 font-medium leading-relaxed">
                  L'excellence du terroir normand. Commandez mardi, recevez
                  vendredi.
                  <strong className="text-[#1A2E20] font-bold">
                    {" "}
                    70% du prix{" "}
                  </strong>{" "}
                  revient directement aux artisans.
                </p>

                <div className="flex flex-col sm:flex-row items-center gap-5 justify-center lg:justify-start mb-10">
                  <a
                    href="#waitlist"
                    className="group relative w-full sm:w-auto px-8 py-4 bg-[#1A2E20] text-white rounded-full font-bold text-lg overflow-hidden transition-all hover:scale-105 hover:shadow-2xl hover:shadow-[#1A2E20]/20 flex items-center justify-center gap-3"
                  >
                    <span className="relative z-10 flex items-center gap-2">
                      Découvrir la carte
                      <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </span>
                    <div className="absolute inset-0 bg-[#E06D53] transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300"></div>
                  </a>

                  {/* Preuve sociale */}
                  <div className="flex items-center gap-3">
                    <div className="flex -space-x-3">
                      <Image
                        src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&h=100&q=80"
                        width={40}
                        height={40}
                        alt="User"
                        className="w-10 h-10 rounded-full border-2 border-[#FDFBF7] object-cover shadow-sm"
                      />
                      <Image
                        src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=100&h=100&q=80"
                        width={40}
                        height={40}
                        alt="User"
                        className="w-10 h-10 rounded-full border-2 border-[#FDFBF7] object-cover shadow-sm"
                      />
                      <Image
                        src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&h=100&q=80"
                        width={40}
                        height={40}
                        alt="User"
                        className="w-10 h-10 rounded-full border-2 border-[#FDFBF7] object-cover shadow-sm"
                      />
                    </div>
                    <div className="text-sm font-medium text-[#1A2E20]/80 text-left">
                      <span className="block font-bold text-[#1A2E20]">
                        Déjà 500+
                      </span>
                      inscrits
                    </div>
                  </div>
                </div>
              </div>

              {/* Images visuelles - Grille Masonry / Bento */}
              <div className="flex-1 w-full relative hidden md:flex gap-4 h-[600px] items-center justify-center">
                {/* Colonne 1 (Décalée vers le bas) */}
                <div className="flex flex-col gap-4 w-[45%] translate-y-8">
                  <div className="relative w-full h-[280px] rounded-[2rem] overflow-hidden shadow-xl border-4 border-white group bg-[#1A2E20]">
                    <Image
                      src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=800"
                      alt="Légumes frais"
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-700"
                      priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                  <div className="relative w-full h-[220px] rounded-[2rem] overflow-hidden shadow-xl border-4 border-white group bg-gray-100">
                    <Image
                      src="https://images.unsplash.com/photo-1559561853-08451507cbe7?auto=format&fit=crop&q=80&w=800"
                      alt="Fromage"
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                  </div>
                </div>

                {/* Colonne 2 (Décalée vers le haut) */}
                <div className="flex flex-col gap-4 w-[45%] -translate-y-8">
                  <div className="relative w-full h-[220px] rounded-[2rem] overflow-hidden shadow-xl bg-gradient-to-br from-[#E06D53] to-[#F29C38] p-6 text-white flex flex-col justify-between border-4 border-white transform hover:-translate-y-2 transition-transform duration-300">
                    <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center">
                      <Sparkles className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold mb-1">Ultra-frais</h3>
                      <p className="text-white/90 font-medium text-sm leading-tight">
                        Récolté la veille de votre livraison dans la Manche.
                      </p>
                    </div>
                  </div>
                  <div className="relative w-full h-[280px] rounded-[2rem] overflow-hidden shadow-xl border-4 border-white group bg-[#1A2E20]">
                    <Image
                      src="https://images.unsplash.com/photo-1595858801533-314d18721c5b?auto=format&fit=crop&q=80&w=800"
                      alt="Producteur"
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* BENTO GRID SHOWCASE */}
        <section className="py-24 px-6 bg-[#1A2E20] md:rounded-[3rem] text-white overflow-hidden relative">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#E06D53]/20 rounded-full blur-[100px] pointer-events-none" />

          <div className="max-w-7xl mx-auto relative z-10">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
              <div>
                <h2 className="text-4xl md:text-6xl font-black mb-6 tracking-tight">
                  Ce que vous allez <br />
                  déguster.
                </h2>
                <p className="text-lg text-white/70 max-w-xl">
                  Nous sélectionnons méticuleusement les meilleurs artisans et
                  agriculteurs de la presqu'île du Cotentin.
                </p>
              </div>
            </div>

            {/* Grille Bento CSS ultra-moderne */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px]">
              {/* Item 1 - Large */}
              <div className="group relative rounded-[2rem] overflow-hidden md:col-span-2 md:row-span-2 shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1596162954151-cdcb92b51203?auto=format&fit=crop&q=80&w=1200"
                  alt="Maraîchage"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A2E20] via-[#1A2E20]/40 to-transparent" />
                <div className="absolute bottom-0 left-0 p-8 w-full">
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 backdrop-blur-md text-white font-bold text-sm mb-4">
                    🥬 Maraîchage local
                  </div>
                  <h3 className="text-3xl md:text-5xl font-bold mb-2">
                    Légumes de Saison
                  </h3>
                  <p className="text-white/80 max-w-md text-lg">
                    Cultivés en pleine terre, récoltés à maturité la veille de
                    votre livraison.
                  </p>
                </div>
              </div>

              {/* Item 2 - Petit */}
              <div className="group relative rounded-[2rem] overflow-hidden md:col-span-1 md:row-span-1 shadow-xl">
                <Image
                  src="https://images.unsplash.com/photo-1618164422027-557451000b95?auto=format&fit=crop&q=80&w=600"
                  alt="Crémerie"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A2E20] to-transparent" />
                <div className="absolute bottom-0 left-0 p-8 w-full">
                  <h3 className="text-2xl font-bold mb-1">Crémerie 🧀</h3>
                  <p className="text-white/80 text-sm">
                    Fromages et crème de nos vaches normandes.
                  </p>
                </div>
              </div>

              {/* Item 3 - Petit */}
              <div className="group relative rounded-[2rem] overflow-hidden md:col-span-1 md:row-span-1 shadow-xl">
                <Image
                  src="https://images.unsplash.com/photo-1615141982883-c7ad0e69fd62?auto=format&fit=crop&q=80&w=600"
                  alt="Pêche"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A2E20] to-transparent" />
                <div className="absolute bottom-0 left-0 p-8 w-full">
                  <h3 className="text-2xl font-bold mb-1">Pêche Locale 🐟</h3>
                  <p className="text-white/80 text-sm">
                    Directement des criées du Cotentin, ultra-frais.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* PROPOSITION DE VALEUR (Features) */}
        <section className="py-32 px-6 max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-6xl font-black text-[#1A2E20] tracking-tight mb-4">
              Le bon sens paysan,
              <br />
              la simplicité en plus.
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Bloc 1 */}
            <div className="bg-white p-10 rounded-[2.5rem] shadow-xl shadow-[#1A2E20]/5 border border-[#1A2E20]/5 hover:-translate-y-2 transition-transform">
              <div className="w-16 h-16 bg-[#1A2E20] text-white rounded-3xl flex items-center justify-center mb-8 shadow-lg">
                <ShieldCheck className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-[#1A2E20] mb-4">
                Zéro Intermédiaire
              </h3>
              <p className="text-[#1A2E20]/70 font-medium leading-relaxed">
                On zappe la grande distribution. Les produits passent
                directement des mains de l'agriculteur à votre panier.
              </p>
            </div>

            {/* Bloc 2 */}
            <div className="bg-[#E06D53] p-10 rounded-[2.5rem] shadow-xl shadow-[#E06D53]/20 hover:-translate-y-2 transition-transform text-white">
              <div className="w-16 h-16 bg-white text-[#E06D53] rounded-3xl flex items-center justify-center mb-8 shadow-lg">
                <Heart className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold mb-4">70% à l'Agriculteur</h3>
              <p className="text-white/90 font-medium leading-relaxed">
                Fini l'exploitation. Nous garantissons une rémunération juste et
                transparente à tous nos producteurs partenaires locaux.
              </p>
            </div>

            {/* Bloc 3 */}
            <div className="bg-[#F29C38] p-10 rounded-[2.5rem] shadow-xl shadow-[#F29C38]/20 hover:-translate-y-2 transition-transform text-[#1A2E20]">
              <div className="w-16 h-16 bg-white text-[#F29C38] rounded-3xl flex items-center justify-center mb-8 shadow-lg">
                <Truck className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Livraison Garantie</h3>
              <p className="text-[#1A2E20]/80 font-medium leading-relaxed">
                Tournées optimisées. Livraison chaque vendredi après-midi à
                Cherbourg-en-Cotentin, pour un week-end gourmand.
              </p>
            </div>
          </div>
        </section>

        {/* COMMENT ÇA MARCHE */}
        <section className="py-24 px-6 border-t border-[#1A2E20]/10 bg-[#FDFBF7]">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-4xl md:text-6xl font-black text-[#1A2E20] tracking-tight mb-20 text-center">
              Le circuit ultra-court.
            </h2>

            <div className="relative">
              {/* Ligne de connexion centrale */}
              <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-[#E06D53]/20 via-[#E06D53] to-[#E06D53]/20 -translate-x-1/2 rounded-full" />

              <div className="space-y-16 relative z-10">
                {/* Etape 1 */}
                <div className="flex flex-col md:flex-row items-center justify-between gap-8 md:gap-16">
                  <div className="md:w-1/2 md:text-right order-2 md:order-1">
                    <h3 className="text-3xl font-bold text-[#1A2E20] mb-3">
                      1. Commandez
                    </h3>
                    <p className="text-lg text-[#1A2E20]/70 font-medium">
                      Jusqu'au mardi soir, composez votre panier en ligne avec
                      les produits disponibles de la semaine.
                    </p>
                  </div>
                  <div className="w-20 h-20 bg-white border-4 border-[#E06D53] text-[#E06D53] text-3xl font-black rounded-full flex items-center justify-center shadow-xl order-1 md:order-2 z-10 relative">
                    1
                    <div className="absolute -inset-2 rounded-full bg-[#E06D53]/10 -z-10 animate-pulse"></div>
                  </div>
                  <div className="md:w-1/2 order-3 hidden md:block"></div>
                </div>

                {/* Etape 2 */}
                <div className="flex flex-col md:flex-row items-center justify-between gap-8 md:gap-16">
                  <div className="md:w-1/2 hidden md:block order-1"></div>
                  <div className="w-20 h-20 bg-[#E06D53] text-white text-3xl font-black rounded-full flex items-center justify-center shadow-xl order-2 z-10 relative">
                    2
                  </div>
                  <div className="md:w-1/2 order-3 text-center md:text-left">
                    <h3 className="text-3xl font-bold text-[#1A2E20] mb-3">
                      2. On collecte
                    </h3>
                    <p className="text-lg text-[#1A2E20]/70 font-medium">
                      Le vendredi matin, on fait le tour de nos producteurs
                      partenaires pour récupérer vos produits extra-frais.
                    </p>
                  </div>
                </div>

                {/* Etape 3 */}
                <div className="flex flex-col md:flex-row items-center justify-between gap-8 md:gap-16">
                  <div className="md:w-1/2 md:text-right order-2 md:order-1">
                    <h3 className="text-3xl font-bold text-[#1A2E20] mb-3">
                      3. On livre
                    </h3>
                    <p className="text-lg text-[#1A2E20]/70 font-medium">
                      Le vendredi après-midi, votre commande arrive directement
                      chez vous, prête pour le week-end.
                    </p>
                  </div>
                  <div className="w-20 h-20 bg-[#1A2E20] text-white text-3xl font-black rounded-full flex items-center justify-center shadow-xl order-1 md:order-2 z-10 relative">
                    3
                  </div>
                  <div className="md:w-1/2 order-3 hidden md:block"></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION LEAD MAGNET (WAITLIST) */}
        <section id="waitlist" className="py-24 px-6 max-w-6xl mx-auto">
          <div className="bg-gradient-to-br from-[#E06D53] to-[#d65f44] rounded-[3rem] p-10 md:p-20 text-center text-white relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 w-80 h-80 bg-white/10 rounded-full blur-[80px]" />
            <div className="absolute bottom-0 left-0 w-80 h-80 bg-black/10 rounded-full blur-[80px]" />

            <div className="relative z-10">
              <span className="inline-block px-4 py-2 bg-white/20 backdrop-blur-md rounded-full font-bold text-sm mb-6 border border-white/30 shadow-sm">
                🚀 Lancement prochain
              </span>
              <h2 className="text-5xl md:text-7xl font-black mb-6 tracking-tight">
                Faites partie de
                <br />
                la révolution.
              </h2>
              <p className="text-xl md:text-2xl text-white/90 mb-12 max-w-2xl mx-auto font-medium">
                Inscrivez-vous à la liste d'attente aujourd'hui et bénéficiez de{" "}
                <strong className="text-white">
                  -10% sur votre première commande
                </strong>
                .
              </p>

              <form
                onSubmit={handleSubscribe}
                className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto bg-white/10 p-2 rounded-[2rem] sm:rounded-full backdrop-blur-md border border-white/20 shadow-xl"
              >
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="votre@email.com"
                  required
                  className="flex-1 px-6 py-4 rounded-full bg-white text-[#1A2E20] focus:outline-none focus:ring-4 focus:ring-white/50 font-semibold text-lg placeholder:text-gray-400"
                />
                <button
                  type="submit"
                  className="px-8 py-4 bg-[#1A2E20] text-white font-bold rounded-full hover:bg-black transition-colors flex items-center justify-center gap-2 text-lg shadow-md"
                >
                  <Mail className="w-5 h-5" />
                  Je m'inscris
                </button>
              </form>

              {subscribed && (
                <div className="mt-6 inline-flex items-center gap-2 px-6 py-3 bg-[#1A2E20] rounded-full text-white font-bold">
                  <CheckCircle className="w-5 h-5 text-green-400" />
                  C'est noté ! Surveillez vos mails.
                </div>
              )}
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="bg-[#1A2E20] text-white pt-24 pb-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="md:col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <span className="text-3xl">🌾</span>
                <span className="text-3xl font-black tracking-tighter">
                  UberBeda.
                </span>
              </div>
              <p className="text-white/70 max-w-sm text-lg font-medium leading-relaxed">
                Reprenons le contrôle de notre alimentation. Soutenons les
                producteurs du Cotentin.
              </p>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-6">Contact</h4>
              <ul className="space-y-4 text-white/70 font-medium">
                <li className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-[#E06D53]" />{" "}
                  Cherbourg-en-Cotentin
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-[#E06D53]" /> hello@uberbeda.fr
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-6">Réseaux</h4>
              <ul className="space-y-4 font-medium">
                <li>
                  <a
                    href="#"
                    className="text-white/70 hover:text-[#E06D53] transition-colors"
                  >
                    Instagram
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-white/70 hover:text-[#E06D53] transition-colors"
                  >
                    Facebook
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-white/10 text-center md:text-left text-white/50 text-sm font-medium flex flex-col md:flex-row justify-between items-center gap-4">
            <p>© 2024 UberBeda. Pensé et cuisiné dans la Manche.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-white transition-colors">
                Mentions légales
              </a>
              <a href="#" className="hover:text-white transition-colors">
                Confidentialité
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
