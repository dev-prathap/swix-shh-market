import Image from "next/image";
import Link from "next/link";
import { Zap, Lock, Settings, Target, Cloud, Terminal, Download, Github, Shield, Star, ShieldCheck, Unlock, Menu, MousePointer, CheckCircle2, Sparkles, Book } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-black relative overflow-hidden">
      {/* Subtle Background Gradient */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-30">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>
      </div>

      {/* Hero Section */}
      <section className="relative px-6 pt-32 pb-20 md:pt-40 md:pb-32 z-10">
        <div className="max-w-7xl mx-auto">
          {/* Hero Content */}
          <div className="text-center max-w-5xl mx-auto mb-16 animate-fade-in-up">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border border-white/10 backdrop-blur-xl mb-8">
              <Sparkles className="w-4 h-4 text-blue-400" />
              <span className="text-sm text-white/70">Introducing SWIXX SSH Launcher</span>
            </div>
            
            <h1 className="text-6xl md:text-8xl font-bold tracking-tight text-white mb-8 leading-[1.1]">
              Connect to Your<br />
              Servers in <span className="text-blue-400">One Click</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-white/60 mb-12 max-w-3xl mx-auto leading-relaxed">
              The fastest SSH launcher for macOS. Lives in your menu bar, connects instantly. 
              No terminal commands, no config files, no hassle.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-20">
              <a
                href="/swixx-ssh_0.1.0_aarch64.dmg"
                download
                className="group flex items-center gap-2 px-8 py-4 bg-white text-black rounded-lg font-semibold text-lg hover:bg-white/90 transition-all hover:scale-105 shadow-xl"
              >
                <Download className="w-5 h-5" />
                Download for macOS
              </a>
              <Link
                href="/docs"
                className="flex items-center gap-2 px-8 py-4 glass-card border border-white/20 text-white rounded-lg font-medium text-lg hover:border-white/40 transition-all hover:scale-105 backdrop-blur-xl"
              >
                <Book className="w-5 h-5" />
                View Docs
              </Link>
            </div>
          </div>

          {/* Screenshot */}
          <div className="max-w-5xl mx-auto animate-fade-in-up delay-400">
            <div className="relative rounded-xl overflow-hidden shadow-2xl border border-white/10 hover:shadow-blue-500/10 hover:shadow-3xl transition-all duration-500">
              <Image
                src="/ssh_tray_screenshot_1764614170467.png"
                alt="SWIXX SSH Launcher Menu Bar Interface"
                width={1400}
                height={900}
                className="w-full h-auto"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Value Proposition Section */}
      <section className="relative px-6 py-24 border-t border-white/10 z-10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Why SWIXX?
            </h2>
            <p className="text-xl text-white/60 max-w-2xl mx-auto">
              Built for developers who value speed, security, and simplicity.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { Icon: Zap, title: "One-click connections", desc: "Connect instantly without typing commands" },
              { Icon: Lock, title: "Local-first security", desc: "Your keys stay secure on your machine" },
              { Icon: Settings, title: "Auto configuration", desc: "No manual config file editing needed" },
              { Icon: Target, title: "Minimal interface", desc: "Clean, fast, distraction-free" },
              { Icon: Cloud, title: "No cloud sync", desc: "Fully local, fully yours" },
              { Icon: Terminal, title: "Terminal integration", desc: "Works with Terminal, iTerm2, Warp" },
            ].map((item, idx) => (
              <div
                key={idx}
                className="group glass-card p-8 rounded-xl border border-white/10 hover:border-white/20 transition-all backdrop-blur-xl"
              >
                <div className="w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center mb-6 group-hover:bg-white/10 transition-colors">
                  <item.Icon className="w-6 h-6 text-white/80" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">{item.title}</h3>
                <p className="text-white/60 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative px-6 py-24 z-10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Powerful Features
            </h2>
            <p className="text-xl text-white/60">Everything you need, nothing you don't</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                Icon: Menu,
                title: "Beautiful Menu Bar UI",
                desc: "Quick access to all servers → instantly connect.",
                details: "Elegant dropdown interface that lives in your menu bar. See all your servers at a glance."
              },
              {
                Icon: ShieldCheck,
                title: "Local-first Security",
                desc: "Keys never leave your machine. No sync. No risk.",
                details: "Your SSH keys and server configurations stay 100% local. Zero cloud dependencies."
              },
              {
                Icon: Settings,
                title: "Dynamic Server Manager",
                desc: "Add/edit/delete servers with a simple UI.",
                details: "Your .ssh/config auto-handled. No manual file editing required."
              },
              {
                Icon: Zap,
                title: "Lightning Fast",
                desc: "Fast launch, lightweight Tauri app, zero lag.",
                details: "Built with Rust and Tauri for native performance. Launches instantly."
              },
              {
                Icon: Terminal,
                title: "Terminal Integration",
                desc: "Supports Terminal.app, iTerm2, Warp, and custom commands.",
                details: "Choose your preferred terminal. Add custom SSH flags and options."
              },
            ].map((feature, idx) => (
              <div
                key={idx}
                className="group glass-card p-10 rounded-xl border border-white/10 hover:border-white/20 transition-all backdrop-blur-xl"
              >
                <div className="w-14 h-14 rounded-xl bg-white/5 flex items-center justify-center mb-6 group-hover:bg-white/10 transition-colors">
                  <feature.Icon className="w-7 h-7 text-white/80" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">{feature.title}</h3>
                <p className="text-lg text-white/70 mb-3 font-medium">{feature.desc}</p>
                <p className="text-white/50 leading-relaxed">{feature.details}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works Section */}
      <section className="relative px-6 py-24 border-t border-white/10 z-10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
              How it Works
            </h2>
            <p className="text-xl text-white/60">Get started in seconds</p>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            {[
              {
                step: "01",
                Icon: Settings,
                title: "Add servers",
                desc: "Enter your server details: host, user, and PEM key path. SWIXX handles the rest."
              },
              {
                step: "02",
                Icon: MousePointer,
                title: "Click to connect",
                desc: "Access your servers from the menu bar. One click opens your terminal and connects."
              },
              {
                step: "03",
                Icon: CheckCircle2,
                title: "You're in",
                desc: "Connected instantly. No commands to remember, no config files to edit."
              },
            ].map((step, idx) => (
              <div key={idx} className="text-center group">
                <div className="relative inline-flex items-center justify-center mb-8">
                  <div className="w-24 h-24 rounded-2xl glass-card border border-white/20 flex items-center justify-center backdrop-blur-xl group-hover:border-white/40 transition-all">
                    <step.Icon className="w-10 h-10 text-white/80" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-white text-black flex items-center justify-center text-sm font-bold">
                    {step.step}
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">{step.title}</h3>
                <p className="text-lg text-white/60 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Download Section */}
      <section id="download" className="relative px-6 py-24 z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-8">
            Download for macOS
          </h2>
          <p className="text-xl text-white/60 mb-12">Free and open source. No account required.</p>

          <a
            href="/swixx-ssh_0.1.0_aarch64.dmg"
            download
            className="inline-flex items-center gap-3 px-12 py-5 bg-white text-black rounded-lg font-semibold text-xl hover:bg-white/90 transition-all hover:scale-105 shadow-2xl mb-16"
          >
            <Download className="w-6 h-6" />
            Download SWIXX v0.1.0 (.DMG)
          </a>

          <div className="glass-card border border-white/20 rounded-xl p-8 text-left max-w-2xl mx-auto backdrop-blur-xl">
            <div className="flex items-start gap-4">
              <Shield className="w-6 h-6 text-white/60 flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-lg font-bold text-white mb-2">Unsigned Developer Build</h3>
                <p className="text-white/70 mb-3 leading-relaxed">
                  This is an unsigned indie developer build. On first run, macOS will show a security warning.
                </p>
                <p className="text-white/60 text-sm">
                  Go to <span className="text-white font-mono">System Settings → Privacy & Security → Allow Anyway</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="relative px-6 py-24 border-t border-white/10 z-10">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
              FAQ
            </h2>
          </div>

          <div className="space-y-6">
            {[
              {
                q: "Is the app safe?",
                a: "Yes. 100% local, open-source, no cloud, no telemetry. Your data never leaves your machine."
              },
              {
                q: "Why do I see 'app can't be opened'?",
                a: "macOS blocks unsigned apps by default. Click Privacy & Security → Allow Anyway to run. This is standard for indie developer apps."
              },
              {
                q: "Will I need to pay?",
                a: "No. This is a free developer tool (for now). We believe in building tools that remove friction from developer life."
              },
              {
                q: "Will you release a signed version later?",
                a: "Yes, once the product matures and we have enough users, we'll invest in Apple Developer signing."
              },
            ].map((faq, idx) => (
              <div key={idx} className="glass-card p-8 rounded-xl border border-white/10 hover:border-white/20 transition-all backdrop-blur-xl">
                <h3 className="text-xl font-bold text-white mb-3">{faq.q}</h3>
                <p className="text-white/60 leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="relative px-6 py-24 z-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className="glass-card p-10 rounded-xl border border-white/10 hover:border-white/20 transition-all backdrop-blur-xl">
              <Star className="w-12 h-12 text-white/60 mx-auto mb-6" />
              <h3 className="text-xl font-bold text-white mb-3">Built by developers</h3>
              <p className="text-white/60">For developers who value their time</p>
            </div>
            <div className="glass-card p-10 rounded-xl border border-white/10 hover:border-white/20 transition-all backdrop-blur-xl">
              <ShieldCheck className="w-12 h-12 text-white/60 mx-auto mb-6" />
              <h3 className="text-xl font-bold text-white mb-3">Privacy first</h3>
              <p className="text-white/60">No cloud, no sync, no tracking</p>
            </div>
            <div className="glass-card p-10 rounded-xl border border-white/10 hover:border-white/20 transition-all backdrop-blur-xl">
              <Unlock className="w-12 h-12 text-white/60 mx-auto mb-6" />
              <h3 className="text-xl font-bold text-white mb-3">Open source</h3>
              <p className="text-white/60">
                <a href="https://github.com/dev-prathap" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300 transition-colors">
                  View on GitHub
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Boosters */}
      

      {/* Footer */}
      <footer className="border-t border-white/10 px-6 py-12 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div>
              <h3 className="text-2xl font-bold mb-2">SWIXX</h3>
              <p className="text-white/40">Tools that remove friction from developer life.</p>
            </div>
            <div className="flex gap-8">
              <a href="https://github.com/dev-prathap" target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-white transition-colors">
                GitHub
              </a>
              <a href="https://twitter.com/dev-prathap" target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-white transition-colors">
                Twitter/X
              </a>
              <Link href="/docs" className="text-white/60 hover:text-white transition-colors">
                Documentation
              </Link>
              <a href="#" className="text-white/60 hover:text-white transition-colors">
                Privacy
              </a>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-white/10 text-center text-white/40 text-sm">
            © 2025 SWIXX. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
