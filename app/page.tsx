"use client"

import {
  Shield,
  TrendingUp,
  Clock,
  Users,
  Target,
  Download,
  Globe,
  Heart,
  Star,
  Calendar,
  DollarSign,
  Copy,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { useState } from "react"

export default function HomePage() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    alert("Contract address copied to clipboard!")
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-slate-900 text-white shadow-xl sticky top-0 z-50 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center space-x-4">
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1000023162.jpg-0LGHxI7K7BY30wXQKCsixHoc2HmaaD.jpeg"
                alt="TOC Token Logo"
                className="h-14 w-14 rounded-full border-2 border-amber-500 shadow-lg hover:scale-105 transition-transform duration-300"
              />
              <div>
                <h1 className="text-2xl font-bold font-serif text-white">TOC TOKEN</h1>
                <p className="text-amber-400 text-sm font-medium">Triumph Over Crime</p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-8">
              <a
                href="#home"
                className="text-slate-300 hover:text-amber-400 transition-colors duration-300 font-medium"
              >
                Home
              </a>
              <a
                href="#about"
                className="text-slate-300 hover:text-amber-400 transition-colors duration-300 font-medium"
              >
                About
              </a>
              <a
                href="#tokenomics"
                className="text-slate-300 hover:text-amber-400 transition-colors duration-300 font-medium"
              >
                Tokenomics
              </a>
              <a
                href="#roadmap"
                className="text-slate-300 hover:text-amber-400 transition-colors duration-300 font-medium"
              >
                Roadmap
              </a>
              <a
                href="#community"
                className="text-slate-300 hover:text-amber-400 transition-colors duration-300 font-medium"
              >
                Community
              </a>
            </nav>

            <div className="flex items-center space-x-4">
              <a
                href="https://pancakeswap.finance/swap?outputCurrency=0xc242EcDcdcf09b7F0f01d360b915c4061f0E3453"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button className="bg-amber-600 hover:bg-amber-500 text-white font-semibold px-6 py-2 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
                  Buy TOC
                </Button>
              </a>

              {/* Mobile menu button */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden text-white hover:text-amber-400 transition-colors duration-300"
              >
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {isMobileMenuOpen && (
            <div className="lg:hidden border-t border-slate-800">
              <div className="px-2 pt-2 pb-3 space-y-1">
                <a
                  href="#home"
                  className="block px-3 py-2 text-slate-300 hover:text-amber-400 transition-colors duration-300 font-medium"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Home
                </a>
                <a
                  href="#about"
                  className="block px-3 py-2 text-slate-300 hover:text-amber-400 transition-colors duration-300 font-medium"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  About
                </a>
                <a
                  href="#tokenomics"
                  className="block px-3 py-2 text-slate-300 hover:text-amber-400 transition-colors duration-300 font-medium"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Tokenomics
                </a>
                <a
                  href="#roadmap"
                  className="block px-3 py-2 text-slate-300 hover:text-amber-400 transition-colors duration-300 font-medium"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Roadmap
                </a>
                <a
                  href="#community"
                  className="block px-3 py-2 text-slate-300 hover:text-amber-400 transition-colors duration-300 font-medium"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Community
                </a>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section
        id="home"
        className="relative py-24 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white overflow-hidden"
      >
        <div className="absolute inset-0 bg-[url('/abstract-geometric-pattern.png')] opacity-5"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="mb-12">
            <img
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1000023162.jpg-0LGHxI7K7BY30wXQKCsixHoc2HmaaD.jpeg"
              alt="TOC Token Logo"
              className="h-32 w-32 mx-auto rounded-full border-4 border-amber-500 shadow-2xl mb-8 hover:scale-110 transition-transform duration-500"
            />
            <h1 className="text-6xl md:text-8xl font-bold text-white mb-6 font-serif animate-fade-in">TOC TOKEN</h1>
            <h2 className="text-3xl md:text-4xl font-semibold text-amber-400 mb-4 animate-fade-in-delay-1">
              The Token of Tokens
            </h2>
            <h3 className="text-2xl md:text-3xl font-medium text-slate-300 mb-8 animate-fade-in-delay-2">
              The Coin of Coins
            </h3>
          </div>

          <div className="bg-amber-600 text-white p-8 rounded-2xl shadow-2xl mb-16 max-w-4xl mx-auto border border-amber-500 hover:shadow-3xl transition-shadow duration-300">
            <p className="text-2xl md:text-3xl font-bold mb-4 font-serif">"Unlimited Businesses And Jobs"</p>
            <p className="text-xl md:text-2xl font-semibold">Leave Out One Business And Job Crime</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <Card className="bg-slate-900 border border-slate-700 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
              <CardContent className="p-8 text-center">
                <div className="bg-amber-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6 hover:bg-amber-200 transition-colors duration-300">
                  <TrendingUp className="h-8 w-8 text-amber-600" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-3 font-serif">100× Possible</h3>
                <p className="text-slate-300 text-lg">Not impossible, but inevitable with TOC</p>
              </CardContent>
            </Card>

            <Card className="bg-slate-900 border border-slate-700 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
              <CardContent className="p-8 text-center">
                <div className="bg-amber-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6 hover:bg-amber-200 transition-colors duration-300">
                  <Target className="h-8 w-8 text-amber-600" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-3 font-serif">$10 by 2027</h3>
                <p className="text-slate-300 text-lg">Our ambitious but achievable target</p>
              </CardContent>
            </Card>

            <Card className="bg-slate-900 border border-slate-700 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
              <CardContent className="p-8 text-center">
                <div className="bg-amber-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6 hover:bg-amber-200 transition-colors duration-300">
                  <Clock className="h-8 w-8 text-amber-600" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-3 font-serif">Never Sleeps</h3>
                <p className="text-slate-300 text-lg">Making money for you 24/7</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-bold mb-6 font-serif text-slate-900">About TOC Token</h2>
            <p className="text-2xl text-amber-600 font-bold mb-4">
              The Token of Change – The Coin of Coins, The Token of Tokens
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-center mb-16">
            <div>
              <h3 className="text-4xl font-bold mb-8 text-slate-900 font-serif">Our Bold Mission</h3>
              <p className="text-lg mb-6 text-slate-700 leading-relaxed">
                The TOC Token was created with one bold mission — to end unemployment and crime in the world forever,
                ensuring that no one is ever a victim again. We believe in a future where everyone can afford what they
                need, live without fear, and pursue their dreams without limits.
              </p>
              <p className="text-lg mb-6 text-slate-700 leading-relaxed">
                By removing unemployment, we empower people to live with dignity and opportunity. By removing crime, we
                create safe and thriving communities. The result? A world where everyone lives happily ever after — not
                just as a dream, but as a reality.
              </p>
            </div>
            <div className="text-center">
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1000023162.jpg-0LGHxI7K7BY30wXQKCsixHoc2HmaaD.jpeg"
                alt="TOC Token Logo"
                className="h-80 w-80 mx-auto rounded-full border-4 border-amber-500 shadow-2xl hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>

          <div className="bg-slate-50 p-12 rounded-3xl mb-16 border border-slate-200">
            <h3 className="text-4xl font-bold mb-12 text-slate-900 text-center font-serif">Why TOC Is Different</h3>
            <div className="grid md:grid-cols-2 gap-12">
              <div className="space-y-6">
                <div className="flex items-start space-x-4 hover:bg-slate-900 hover:text-white p-4 rounded-lg transition-colors duration-300">
                  <div className="bg-amber-100 rounded-full w-12 h-12 flex items-center justify-center flex-shrink-0">
                    <Shield className="h-6 w-6 text-amber-600" />
                  </div>
                  <p className="text-lg">Launched on Binance Smart Chain for cost efficiency and accessibility</p>
                </div>
                <div className="flex items-start space-x-4 hover:bg-slate-900 hover:text-white p-4 rounded-lg transition-colors duration-300">
                  <div className="bg-amber-100 rounded-full w-12 h-12 flex items-center justify-center flex-shrink-0">
                    <Globe className="h-6 w-6 text-amber-600" />
                  </div>
                  <p className="text-lg">Compatible with almost all cross-chain networks for seamless swapping</p>
                </div>
              </div>
              <div className="space-y-6">
                <div className="flex items-start space-x-4 hover:bg-slate-900 hover:text-white p-4 rounded-lg transition-colors duration-300">
                  <div className="bg-amber-100 rounded-full w-12 h-12 flex items-center justify-center flex-shrink-0">
                    <TrendingUp className="h-6 w-6 text-amber-600" />
                  </div>
                  <p className="text-lg">
                    Designed for forever growth — holding TOC means owning a piece of the future
                  </p>
                </div>
                <div className="flex items-start space-x-4 hover:bg-slate-900 hover:text-white p-4 rounded-lg transition-colors duration-300">
                  <div className="bg-amber-100 rounded-full w-12 h-12 flex items-center justify-center flex-shrink-0">
                    <DollarSign className="h-6 w-6 text-amber-600" />
                  </div>
                  <p className="text-lg">The lesser the expenses, the greater the profits for our holders</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-amber-600 text-white p-12 rounded-3xl mb-16 text-center shadow-2xl hover:shadow-3xl transition-shadow duration-300">
            <h3 className="text-4xl font-bold mb-8 font-serif">Token Supply</h3>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-slate-900 p-8 rounded-2xl border border-slate-700">
                <h4 className="text-2xl font-bold text-amber-400 mb-4">Total Supply</h4>
                <p className="text-4xl font-bold">100,000</p>
                <p className="text-lg text-slate-300 mt-2">TOC Tokens</p>
              </div>
              <div className="bg-slate-900 p-8 rounded-2xl border border-slate-700">
                <h4 className="text-2xl font-bold text-amber-400 mb-4">Max Supply</h4>
                <p className="text-4xl font-bold">100,000</p>
                <p className="text-lg text-slate-300 mt-2">TOC Tokens</p>
              </div>
            </div>
            <p className="text-xl font-semibold mt-6">Fixed supply ensures scarcity and value appreciation</p>
          </div>

          <div className="bg-amber-600 text-white p-12 rounded-3xl text-center shadow-2xl hover:shadow-3xl transition-shadow duration-300">
            <h3 className="text-3xl font-bold mb-6 font-serif">Founder: George Nicholas</h3>
            <p className="text-2xl font-medium italic">"Changing the world, one token at a time."</p>
          </div>
        </div>
      </section>

      {/* White Paper Section - Comprehensive */}
      <section id="whitepaper" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-bold text-slate-900 mb-6 font-serif">White Paper</h2>
            <p className="text-xl text-slate-700 mb-4">Triumph Over Crime / TOC</p>
            <p className="text-lg text-amber-600 font-semibold mb-8">WWW.TRIUMPHOVERCRIME.COM</p>
            <p className="text-2xl font-bold text-slate-900 mb-12">Welcome to the TOC Army</p>
          </div>

          {/* Executive Summary */}
          <div className="bg-slate-50 p-12 rounded-3xl mb-16 border border-slate-200">
            <h3 className="text-4xl font-bold text-slate-900 mb-8 text-center font-serif">Executive Summary</h3>
            <div className="grid md:grid-cols-2 gap-12">
              <div>
                <h4 className="text-2xl font-bold text-amber-600 mb-4">TOKEN NAME</h4>
                <p className="text-lg text-slate-700 mb-6">TRIUMPH OVER CRIME / TOC</p>

                <h4 className="text-2xl font-bold text-amber-600 mb-4">MISSION</h4>
                <p className="text-lg text-slate-700 mb-6">
                  Leveraging blockchain to empower communities and fund solutions in the Triumph of ending world wide
                  unemployment and the fight against crime. For a crime free world.
                </p>
              </div>
              <div>
                <h4 className="text-2xl font-bold text-amber-600 mb-4">VISION</h4>
                <p className="text-lg text-slate-700 mb-6">Unemployment and crime free world forever</p>

                <h4 className="text-2xl font-bold text-amber-600 mb-4">THE TOC SOLUTION</h4>
                <p className="text-lg text-slate-700">
                  State of the art Projects in ending world wide Unemployment by connecting businesses and employment
                  opportunities, funding new and existing business through smart contracts on a must hire employee
                  basis, a business and job for all modules, resolving impoverished world wide.
                </p>
              </div>
            </div>
          </div>

          {/* Core Mission */}
          <div className="bg-amber-600 text-white p-12 rounded-3xl mb-16">
            <h3 className="text-4xl font-bold mb-8 text-center font-serif">Core Mission</h3>
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <div className="bg-slate-900 text-white p-6 rounded-2xl hover:bg-slate-800 transition-all duration-300 border border-slate-700">
                <h4 className="text-xl font-bold mb-4">Ending World Wide Unemployment</h4>
                <p>Creating opportunities for everyone, everywhere</p>
              </div>
              <div className="bg-slate-900 text-white p-6 rounded-2xl hover:bg-slate-800 transition-all duration-300 border border-slate-700">
                <h4 className="text-xl font-bold mb-4">Ending World Wide Crime</h4>
                <p>Building safe communities through economic empowerment</p>
              </div>
              <div className="bg-slate-900 text-white p-6 rounded-2xl hover:bg-slate-800 transition-all duration-300 border border-slate-700">
                <h4 className="text-xl font-bold mb-4">Empowering Dreams</h4>
                <p>Making every individual's aspirations achievable</p>
              </div>
            </div>
            <div className="text-center mt-8">
              <p className="text-2xl font-bold">TOC FOUNDER: George Nicholas</p>
            </div>
          </div>

          {/* Detailed Tokenomics */}
          <div className="bg-slate-900 text-white p-12 rounded-3xl mb-16">
            <h3 className="text-4xl font-bold mb-8 text-center font-serif">Detailed Tokenomics</h3>

            <div className="mb-12">
              <h4 className="text-2xl font-bold text-amber-400 mb-6">Economic Model & Use of Transaction Fees</h4>
              <p className="text-lg mb-6">
                TOC Token employs a 4% buy fee and 4% sell fee, strategically allocated to sustain long-term growth and
                fund our mission.
              </p>

              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <div className="bg-slate-800 p-6 rounded-xl hover:bg-slate-700 transition-colors duration-300">
                    <h5 className="text-xl font-bold text-amber-400 mb-3">1% — Price Support & Booster</h5>
                    <p>
                      Every 30 minutes, collected fees buy TOC Tokens from the market and redistribute to all holders,
                      preventing price drops and strengthening stability.
                    </p>
                  </div>
                  <div className="bg-slate-800 p-6 rounded-xl hover:bg-slate-700 transition-colors duration-300">
                    <h5 className="text-xl font-bold text-amber-400 mb-3">1% — Daily Price Growth</h5>
                    <p>
                      A separate daily buyback increases the TOC Token price by purchasing more tokens and distributing
                      them to holders.
                    </p>
                  </div>
                </div>
                <div className="space-y-6">
                  <div className="bg-slate-800 p-6 rounded-xl hover:bg-slate-700 transition-colors duration-300">
                    <h5 className="text-xl font-bold text-amber-400 mb-3">1% — Daily Holder Rewards</h5>
                    <p>Provides consistent rewards in the form of additional tokens, directly into holders' wallets.</p>
                  </div>
                  <div className="bg-slate-800 p-6 rounded-xl hover:bg-slate-700 transition-colors duration-300">
                    <h5 className="text-xl font-bold text-amber-400 mb-3">1% — TOC Project Operations</h5>
                    <p>Funds the operational needs of all TOC initiatives.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mb-12">
              <h4 className="text-2xl font-bold text-amber-400 mb-6">
                Funding TOC's Core Projects (4% from Buy/Sell Fees)
              </h4>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-slate-800 p-6 rounded-xl hover:bg-slate-700 transition-colors duration-300">
                  <h5 className="text-lg font-bold text-amber-400 mb-2">1% — Victim Prevention & Support System</h5>
                  <p>A worldwide initiative to ensure no one ever becomes a victim again.</p>
                </div>
                <div className="bg-slate-800 p-6 rounded-xl hover:bg-slate-700 transition-colors duration-300">
                  <h5 className="text-lg font-bold text-amber-400 mb-2">1% — Race-to-Earn Gaming Platform</h5>
                  <p>A revolutionary online racing ecosystem where players compete to win TOC Tokens.</p>
                </div>
                <div className="bg-slate-800 p-6 rounded-xl hover:bg-slate-700 transition-colors duration-300">
                  <h5 className="text-lg font-bold text-amber-400 mb-2">1% — End Worldwide Unemployment</h5>
                  <p>A state-of-the-art web platform giving every person access to businesses and jobs.</p>
                </div>
                <div className="bg-slate-800 p-6 rounded-xl hover:bg-slate-700 transition-colors duration-300">
                  <h5 className="text-lg font-bold text-amber-400 mb-2">1% — Crime Prevention Platform</h5>
                  <p>A global, tech-driven system to fight and prevent crime.</p>
                </div>
              </div>
              <div className="bg-amber-600 p-6 rounded-xl mt-6">
                <h5 className="text-lg font-bold mb-2">Additional Revenue Stream — PlayFair Project</h5>
                <p>An upcoming platform ensuring fair earnings for everyone in a transparent and equitable way.</p>
              </div>
            </div>

            <div className="bg-amber-600 p-8 rounded-2xl text-center">
              <h4 className="text-2xl font-bold mb-4">Growth-Positive Tokenomics</h4>
              <p className="text-lg mb-4">
                Because all five revenue-generating projects continuously add funds into the TOC system — without
                removing them — the token's value has a built-in upward trajectory.
              </p>
              <div className="flex flex-wrap justify-center gap-4 text-sm font-bold">
                <span className="bg-slate-900 text-white px-4 py-2 rounded-lg border border-slate-700">
                  Hourly Income +
                </span>
                <span className="bg-slate-900 text-white px-4 py-2 rounded-lg border border-slate-700">
                  Daily Income +
                </span>
                <span className="bg-slate-900 text-white px-4 py-2 rounded-lg border border-slate-700">
                  Weekly Income +
                </span>
                <span className="bg-slate-900 text-white px-4 py-2 rounded-lg border border-slate-700">
                  Monthly Income +
                </span>
                <span className="bg-slate-900 text-white px-4 py-2 rounded-lg border border-slate-700">
                  Daily Rebase Bonus +
                </span>
              </div>
              <p className="text-xl font-bold mt-4">You get all of it with Your TOC</p>
            </div>
          </div>

          {/* Blockchain Choice */}
          <div className="bg-slate-50 p-12 rounded-3xl mb-16 border border-slate-200">
            <h3 className="text-4xl font-bold text-slate-900 mb-8 text-center font-serif">
              Blockchain Choice — Binance Smart Chain (BSC)
            </h3>
            <div className="max-w-4xl mx-auto">
              <p className="text-lg text-slate-700 mb-6">
                TOC Token is launched on the Binance Smart Chain (BSC) due to its cost efficiency, speed, and wide
                interoperability. Lower transaction fees mean more profits are retained for TOC holders and traders,
                maximizing rewards and growth potential.
              </p>
              <p className="text-lg text-slate-700">
                BSC also provides seamless cross-chain compatibility, enabling TOC to be swapped into any major
                cryptocurrency or token through Binance's extensive ecosystem. This ensures liquidity, accessibility,
                and long-term scalability for global adoption.
              </p>
            </div>
          </div>

          {/* Vision Statement */}
          <div className="bg-amber-600 text-white p-12 rounded-3xl mb-16">
            <h3 className="text-4xl font-bold mb-8 text-center font-serif">Vision Statement</h3>
            <div className="max-w-4xl mx-auto text-center">
              <p className="text-lg leading-relaxed">
                In the long term, TOC Token will contribute to the welfare of not only the present generation but also
                the past and future. Our mission extends beyond Earth, envisioning a crime-free world and worlds as
                humanity expands into space. TOC will always stand as a global and interplanetary supporter of welfare,
                safety, and the realization of every individual's dreams — ensuring that prosperity and protection know
                no boundaries.
              </p>
            </div>
          </div>

          {/* Detailed Road Map */}
          <div className="bg-slate-900 text-white p-12 rounded-3xl mb-16">
            <h3 className="text-4xl font-bold mb-12 text-center font-serif">Detailed Road Map</h3>

            <div className="space-y-8">
              <div className="bg-amber-600 p-8 rounded-2xl">
                <h4 className="text-2xl font-bold mb-4">Phase 1 — Foundation & Token Launch (August 2025)</h4>
                <ul className="space-y-2 text-lg">
                  <li>• Official launch of TOC Token on Binance Smart Chain</li>
                  <li>• Smart contract deployment with full transparency and audit</li>
                  <li>• Initial community building and awareness campaigns</li>
                  <li>• Early liquidity provision and exchange listings</li>
                </ul>
              </div>

              <div className="bg-slate-900 border-2 border-amber-500 text-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <h4 className="text-2xl font-bold mb-4 text-amber-400">
                  Phase 2 — Project Development Kickoff (September 2025)
                </h4>
                <p className="text-lg mb-4">Commencement of all five core TOC projects:</p>
                <ul className="space-y-2 text-lg">
                  <li>• End Worldwide Unemployment Platform</li>
                  <li>• Crime Prevention & Protection Platform</li>
                  <li>• Victim Prevention & Support System</li>
                  <li>• Race-to-Earn Gaming Platform</li>
                  <li>• PlayFair Project</li>
                </ul>
              </div>

              <div className="bg-slate-900 border-2 border-amber-500 text-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <h4 className="text-2xl font-bold mb-4 text-amber-400">
                  Phase 3 — First Wave of Launches (Before Christmas 2025)
                </h4>
                <ul className="space-y-2 text-lg">
                  <li>• Public beta launch of at least two completed platforms</li>
                  <li>• Integration of TOC Token payment systems and reward mechanisms</li>
                  <li>• First revenue-generating cycles with profit sharing to token holders</li>
                  <li>• Media coverage and major promotional events to expand the TOC ecosystem</li>
                </ul>
              </div>

              <div className="bg-amber-600 p-8 rounded-2xl">
                <h4 className="text-2xl font-bold mb-4">Phase 4 — Global Growth & Impact (2026 and Beyond)</h4>
                <ul className="space-y-2 text-lg">
                  <li>• Full rollout of all five platforms</li>
                  <li>• Expansion into multiple languages and regions</li>
                  <li>• Strategic partnerships with law enforcement, governments, and international organizations</li>
                  <li>
                    • Interplanetary readiness planning — ensuring TOC remains relevant as humanity moves beyond Earth
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Conclusion & Call to Action */}
          <div className="bg-slate-50 p-12 rounded-3xl border border-slate-200 text-center">
            <h3 className="text-4xl font-bold text-slate-900 mb-8 font-serif">Conclusion & Call to Action</h3>
            <div className="max-w-4xl mx-auto">
              <p className="text-lg text-slate-700 mb-8 leading-relaxed">
                Owning TOC Token isn't just an investment — it's a daily contribution to ending unemployment, preventing
                crime, and creating opportunities for billions. Whether you buy, hold, or trade, every transaction helps
                the world in ways more profound than words can capture.
              </p>
              <p className="text-xl font-bold text-amber-600 mb-8">
                TOC Token is not just about value — it's about victory over injustice, poverty, and fear.
              </p>
              <Button className="bg-amber-600 hover:bg-amber-500 text-white font-bold text-xl px-12 py-4 rounded-xl shadow-2xl hover:shadow-3xl transition-all duration-300 hover:scale-105">
                <Download className="mr-2 h-6 w-6" />
                Download Complete White Paper
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section id="tokenomics" className="py-24 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-bold mb-6 font-serif">Tokenomics</h2>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto">
              Built on Binance Smart Chain for maximum efficiency and cross-chain compatibility
            </p>
          </div>

          <div className="bg-amber-600 text-white p-8 rounded-3xl mb-16 text-center shadow-2xl">
            <h3 className="text-3xl font-bold mb-6 font-serif">Official Contract Address</h3>
            <div className="bg-slate-900 p-6 rounded-2xl mb-6 border border-slate-700">
              <p className="text-sm text-slate-300 mb-2">BSC Contract Address:</p>
              <div className="flex items-center justify-center gap-4">
                <p className="text-lg font-mono font-bold break-all text-white">
                  0xc242EcDcdcf09b7F0f01d360b915c4061f0E3453
                </p>
                <Button
                  onClick={() => copyToClipboard("0xc242EcDcdcf09b7F0f01d360b915c4061f0E3453")}
                  className="bg-amber-600 hover:bg-amber-500 text-white p-2 rounded-lg transition-colors duration-300"
                  size="sm"
                >
                  <Copy className="h-4 w-4" />
                </Button>
              </div>
            </div>
            <p className="text-lg">Always verify this address before making any transactions</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="bg-slate-800 border-slate-700 text-white hover:bg-slate-700 transition-all duration-300 hover:-translate-y-2">
              <CardContent className="p-8 text-center">
                <div className="bg-amber-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
                  <Shield className="h-8 w-8 text-amber-600" />
                </div>
                <h3 className="text-xl font-bold mb-4 font-serif">Binance Smart Chain</h3>
                <p className="text-slate-300">Low fees, high speed, maximum accessibility</p>
              </CardContent>
            </Card>

            <Card className="bg-slate-800 border-slate-700 text-white hover:bg-slate-700 transition-all duration-300 hover:-translate-y-2">
              <CardContent className="p-8 text-center">
                <div className="bg-amber-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
                  <Globe className="h-8 w-8 text-amber-600" />
                </div>
                <h3 className="text-xl font-bold mb-4 font-serif">Cross-Chain Ready</h3>
                <p className="text-slate-300">Compatible with all major blockchain networks</p>
              </CardContent>
            </Card>

            <Card className="bg-slate-800 border-slate-700 text-white hover:bg-slate-700 transition-all duration-300 hover:-translate-y-2">
              <CardContent className="p-8 text-center">
                <div className="bg-amber-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
                  <Users className="h-8 w-8 text-amber-600" />
                </div>
                <h3 className="text-xl font-bold mb-4 font-serif">Holder Rewards</h3>
                <p className="text-slate-300">Continuous value growth for all holders</p>
              </CardContent>
            </Card>

            <Card className="bg-slate-800 border-slate-700 text-white hover:bg-slate-700 transition-all duration-300 hover:-translate-y-2">
              <CardContent className="p-8 text-center">
                <div className="bg-amber-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
                  <TrendingUp className="h-8 w-8 text-amber-600" />
                </div>
                <h3 className="text-xl font-bold mb-4 font-serif">Forever Growth</h3>
                <p className="text-slate-300">First token designed for perpetual value increase</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section id="roadmap" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-bold text-slate-900 mb-6 font-serif">The Timeline</h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Our strategic roadmap from launch to $10 per token by 2027
            </p>
          </div>

          <div className="space-y-8">
            <div className="flex items-center space-x-8 bg-amber-600 text-white p-8 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
              <div className="bg-white text-amber-600 rounded-full w-20 h-20 flex items-center justify-center font-bold flex-shrink-0">
                <Calendar className="h-8 w-8" />
              </div>
              <div>
                <h3 className="text-3xl font-bold mb-3 font-serif">Launch Date: August 2, 2025</h3>
                <p className="text-xl">Official TOC Token launch and initial distribution</p>
              </div>
            </div>

            <div className="flex items-center space-x-8 bg-slate-900 border-2 border-amber-500 text-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="bg-amber-600 text-white rounded-full w-20 h-20 flex items-center justify-center font-bold text-lg flex-shrink-0">
                SEP
              </div>
              <div>
                <h3 className="text-3xl font-bold mb-3 font-serif">First Projects Begin: September 2025</h3>
                <p className="text-slate-300 text-xl">Real-world impact initiatives and community building start</p>
              </div>
            </div>

            <div className="flex items-center space-x-8 bg-slate-900 border-2 border-amber-500 text-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="bg-amber-600 text-white rounded-full w-20 h-20 flex items-center justify-center font-bold text-lg flex-shrink-0">
                DEC
              </div>
              <div>
                <h3 className="text-3xl font-bold mb-3 font-serif">Full Market Launch: Before Christmas 2025</h3>
                <p className="text-slate-300 text-xl">Major exchange listings and global market presence</p>
              </div>
            </div>

            <div className="flex items-center space-x-8 bg-slate-900 border-2 border-amber-500 text-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="bg-amber-600 text-white rounded-full w-20 h-20 flex items-center justify-center font-bold text-lg flex-shrink-0">
                2027
              </div>
              <div>
                <h3 className="text-3xl font-bold mb-3 font-serif">$10 Target Achievement</h3>
                <p className="text-slate-300 text-xl">
                  Reaching our ambitious price target through sustained growth and global adoption
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="how-it-works" className="py-20 bg-slate-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 font-serif">How It Works</h2>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto">
              Simple steps to join the TOC revolution and start building your future
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <Card className="bg-slate-700 border-2 border-amber-500 text-white hover:bg-slate-600 transition-all duration-300 hover:-translate-y-2">
              <CardContent className="p-6 text-center">
                <div className="bg-amber-600 text-white rounded-full w-16 h-16 flex items-center justify-center font-bold text-2xl mx-auto mb-4">
                  1
                </div>
                <h3 className="text-xl font-bold mb-3 text-amber-400">Buy TOC</h3>
                <p className="text-slate-200">Purchase TOC tokens through our secure platform or supported exchanges</p>
              </CardContent>
            </Card>

            <Card className="bg-slate-700 border-2 border-amber-500 text-white hover:bg-slate-600 transition-all duration-300 hover:-translate-y-2">
              <CardContent className="p-6 text-center">
                <div className="bg-amber-600 text-white rounded-full w-16 h-16 flex items-center justify-center font-bold text-2xl mx-auto mb-4">
                  2
                </div>
                <h3 className="text-xl font-bold mb-3 text-amber-400">Hold & Grow</h3>
                <p className="text-slate-200">Watch your investment grow as TOC works 24/7 to increase value</p>
              </CardContent>
            </Card>

            <Card className="bg-slate-700 border-2 border-amber-500 text-white hover:bg-slate-600 transition-all duration-300 hover:-translate-y-2">
              <CardContent className="p-6 text-center">
                <div className="bg-amber-600 text-white rounded-full w-16 h-16 flex items-center justify-center font-bold text-2xl mx-auto mb-4">
                  3
                </div>
                <h3 className="text-xl font-bold mb-3 text-amber-400">Change the World</h3>
                <p className="text-slate-200">Your investment helps fund initiatives to end unemployment and crime</p>
              </CardContent>
            </Card>
          </div>

          <div className="bg-amber-600 text-white p-8 rounded-2xl text-center shadow-2xl hover:shadow-3xl transition-shadow duration-300">
            <h3 className="text-2xl font-bold mb-4">Why You Should Join</h3>
            <p className="text-lg mb-4">
              Whether you buy, sell, or hold, you are helping the world every day. Even if you invest just $1 in TOC,
              one day it can give you 10 times more — because it's a forever value-growing token, the first of its kind
              in the crypto space.
            </p>
            <p className="text-xl font-bold">
              By joining TOC, you are not only investing in financial growth — you are investing in a better world.
            </p>
          </div>
        </div>
      </section>

      <section id="impact" className="py-20 bg-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 font-serif">Impact & Cause</h2>
            <p className="text-xl text-slate-700 max-w-3xl mx-auto">
              How TOC will fight unemployment and crime while creating real-world positive change
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div className="bg-slate-900 text-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300">
              <h3 className="text-3xl font-bold mb-6">Fighting Unemployment</h3>
              <ul className="space-y-4">
                <li className="flex items-start space-x-3 hover:bg-slate-800 p-3 rounded-lg transition-colors duration-300">
                  <Users className="h-6 w-6 text-amber-400 mt-0.5 flex-shrink-0" />
                  <span>Creating job opportunities in legitimate businesses worldwide</span>
                </li>
                <li className="flex items-start space-x-3 hover:bg-slate-800 p-3 rounded-lg transition-colors duration-300">
                  <TrendingUp className="h-6 w-6 text-amber-400 mt-0.5 flex-shrink-0" />
                  <span>Funding entrepreneurship programs and business development</span>
                </li>
                <li className="flex items-start space-x-3 hover:bg-slate-800 p-3 rounded-lg transition-colors duration-300">
                  <Heart className="h-6 w-6 text-amber-400 mt-0.5 flex-shrink-0" />
                  <span>Supporting education and skill development initiatives</span>
                </li>
              </ul>
            </div>
            <div className="bg-slate-900 text-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300">
              <h3 className="text-3xl font-bold mb-6">Eliminating Crime</h3>
              <ul className="space-y-4">
                <li className="flex items-start space-x-3 hover:bg-slate-800 p-3 rounded-lg transition-colors duration-300">
                  <Shield className="h-6 w-6 text-amber-400 mt-0.5 flex-shrink-0" />
                  <span>Removing economic incentives for criminal activities</span>
                </li>
                <li className="flex items-start space-x-3 hover:bg-slate-800 p-3 rounded-lg transition-colors duration-300">
                  <Globe className="h-6 w-6 text-amber-400 mt-0.5 flex-shrink-0" />
                  <span>Creating safe, thriving communities worldwide</span>
                </li>
                <li className="flex items-start space-x-3 hover:bg-slate-800 p-3 rounded-lg transition-colors duration-300">
                  <Star className="h-6 w-6 text-amber-400 mt-0.5 flex-shrink-0" />
                  <span>Building a future where everyone lives without fear</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="bg-amber-600 text-white p-8 rounded-2xl text-center shadow-2xl hover:shadow-3xl transition-shadow duration-300">
            <h3 className="text-2xl font-bold mb-4">Multi-Generational Impact</h3>
            <p className="text-lg">
              As humanity expands beyond Earth, TOC will continue supporting welfare everywhere — funding opportunities,
              fighting poverty, and removing crime's root causes wherever humanity exists.
            </p>
          </div>
        </div>
      </section>

      <section id="community" className="py-24 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-5xl md:text-6xl font-bold mb-6 font-serif">Join Our Community</h2>
          <p className="text-xl text-slate-300 mb-16 max-w-3xl mx-auto">
            Connect with fellow TOC holders and be part of the movement to change the world
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <a href="https://t.me/Official_TOC" target="_blank" rel="noopener noreferrer" className="block">
              <Card className="bg-slate-800 border-slate-700 text-white hover:bg-slate-700 transition-all duration-300 cursor-pointer hover:-translate-y-2">
                <CardContent className="p-8 text-center">
                  <div className="bg-amber-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
                    <Users className="h-8 w-8 text-amber-600" />
                  </div>
                  <h3 className="text-xl font-bold mb-3 font-serif">Telegram</h3>
                  <p className="text-slate-300">Join our main community chat</p>
                </CardContent>
              </Card>
            </a>

            <a href="https://x.com/Creatorswriter" target="_blank" rel="noopener noreferrer" className="block">
              <Card className="bg-slate-800 border-slate-700 text-white hover:bg-slate-700 transition-all duration-300 cursor-pointer hover:-translate-y-2">
                <CardContent className="p-8 text-center">
                  <div className="bg-amber-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
                    <Globe className="h-8 w-8 text-amber-600" />
                  </div>
                  <h3 className="text-xl font-bold mb-3 font-serif">Twitter/X</h3>
                  <p className="text-slate-300">Follow for latest updates</p>
                </CardContent>
              </Card>
            </a>

            <a href="https://m.youtube.com/@creatorswriter" target="_blank" rel="noopener noreferrer" className="block">
              <Card className="bg-slate-800 border-slate-700 text-white hover:bg-slate-700 transition-all duration-300 cursor-pointer hover:-translate-y-2">
                <CardContent className="p-8 text-center">
                  <div className="bg-amber-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
                    <Users className="h-8 w-8 text-amber-600" />
                  </div>
                  <h3 className="text-xl font-bold mb-3 font-serif">YouTube</h3>
                  <p className="text-slate-300">Video updates and content</p>
                </CardContent>
              </Card>
            </a>

            <a
              href="https://www.facebook.com/share/1DpexMWShA/"
              target="_blank"
              rel="noopener noreferrer"
              className="block"
            >
              <Card className="bg-slate-800 border-slate-700 text-white hover:bg-slate-700 transition-all duration-300 cursor-pointer hover:-translate-y-2">
                <CardContent className="p-8 text-center">
                  <div className="bg-amber-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
                    <Heart className="h-8 w-8 text-amber-600" />
                  </div>
                  <h3 className="text-xl font-bold mb-3 font-serif">Facebook</h3>
                  <p className="text-slate-300">Community updates and news</p>
                </CardContent>
              </Card>
            </a>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-amber-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-5xl md:text-6xl font-bold mb-8 font-serif">Join the TOC Revolution</h2>
          <p className="text-xl mb-12 leading-relaxed">
            Don't miss your chance to be part of the token that never sleeps. Start your journey towards financial
            freedom and world change with TOC today.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <a
              href="https://pancakeswap.finance/swap?outputCurrency=0xc242EcDcdcf09b7F0f01d360b915c4061f0E3453"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button
                size="lg"
                className="bg-white hover:bg-slate-100 text-amber-600 font-bold text-xl px-12 py-4 rounded-xl shadow-2xl hover:shadow-3xl transition-all duration-300 hover:scale-105"
              >
                Buy TOC Now
              </Button>
            </a>
            <a href="#community">
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-white text-white hover:bg-white hover:text-amber-600 font-bold text-xl px-12 py-4 rounded-xl bg-transparent hover:scale-105 transition-all duration-300"
              >
                Join Community
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-300 py-16 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-12 mb-12">
            <div className="flex items-center space-x-4">
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1000023162.jpg-0LGHxI7K7BY30wXQKCsixHoc2HmaaD.jpeg"
                alt="TOC Token Logo"
                className="h-16 w-16 rounded-full border-2 border-amber-500 hover:scale-105 transition-transform duration-300"
              />
              <div>
                <h3 className="text-2xl font-bold text-white font-serif">TOC TOKEN</h3>
                <p className="text-amber-400 font-medium">Triumph Over Crime</p>
              </div>
            </div>

            <div>
              <h4 className="text-lg font-bold text-white mb-4 font-serif">Connect With Us</h4>
              <div className="space-y-2 mb-4">
                <a
                  href="https://t.me/Official_TOC"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block hover:text-amber-400 transition-colors duration-300"
                >
                  📱 Telegram Community
                </a>
                <a
                  href="https://x.com/Creatorswriter"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block hover:text-amber-400 transition-colors duration-300"
                >
                  🐦 Twitter/X Updates
                </a>
                <a
                  href="https://m.youtube.com/@creatorswriter"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block hover:text-amber-400 transition-colors duration-300"
                >
                  📺 YouTube Channel
                </a>
                <a
                  href="https://www.facebook.com/share/1DpexMWShA/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block hover:text-amber-400 transition-colors duration-300"
                >
                  📘 Facebook Page
                </a>
              </div>
              <div className="pt-4 border-t border-slate-800">
                <p className="text-sm text-amber-400">📧 SUPPORT@TRIUMPHOVERCRIME.COM</p>
              </div>
            </div>

            <div className="text-center md:text-right">
              <h4 className="text-lg font-bold text-white mb-4 font-serif">Founder</h4>
              <p className="mb-2">George Nicholas</p>
              <p className="text-sm text-amber-400 italic">"Changing the world, one token at a time."</p>
            </div>
          </div>
          <div className="border-t border-slate-800 pt-8 text-center">
            <p className="mb-4">© 2024 TOC Token. All rights reserved.</p>
            <p className="text-amber-400 font-medium text-lg">
              "Unlimited Businesses And Jobs Leave Out One Business And Job Crime"
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
