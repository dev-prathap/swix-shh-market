import Link from "next/link";
import { 
  Download, 
  Settings, 
  Terminal, 
  Key, 
  Server, 
  Shield, 
  AlertCircle,
  CheckCircle,
  ArrowRight,
  Home,
  Book,
  HelpCircle
} from "lucide-react";

export default function DocsPage() {
  return (
    <div className="min-h-screen bg-black text-white">
      {/* Navigation */}
      <nav className="border-b border-white/10 sticky top-0 bg-black/80 backdrop-blur-xl z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2 text-white hover:text-blue-400 transition-colors">
              <Home className="w-5 h-5" />
              <span className="font-semibold">SWIXX</span>
            </Link>
            <div className="flex items-center gap-6">
              <Link href="/docs" className="text-blue-400 font-medium">
                Documentation
              </Link>
              <Link href="/#download" className="text-white/60 hover:text-white transition-colors">
                Download
              </Link>
              <a href="https://github.com/dev-prathap" target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-white transition-colors">
                GitHub
              </a>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid lg:grid-cols-4 gap-12">
          {/* Sidebar */}
          <aside className="lg:col-span-1">
            <div className="sticky top-24 space-y-8">
              <div>
                <h3 className="text-sm font-semibold text-white/40 uppercase tracking-wider mb-4">Getting Started</h3>
                <ul className="space-y-2">
                  <li><a href="#installation" className="text-white/70 hover:text-blue-400 transition-colors">Installation</a></li>
                  <li><a href="#first-launch" className="text-white/70 hover:text-blue-400 transition-colors">First Launch</a></li>
                  <li><a href="#add-server" className="text-white/70 hover:text-blue-400 transition-colors">Adding Servers</a></li>
                </ul>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-white/40 uppercase tracking-wider mb-4">Configuration</h3>
                <ul className="space-y-2">
                  <li><a href="#ssh-keys" className="text-white/70 hover:text-blue-400 transition-colors">SSH Keys</a></li>
                  <li><a href="#terminal-settings" className="text-white/70 hover:text-blue-400 transition-colors">Terminal Settings</a></li>
                  <li><a href="#advanced" className="text-white/70 hover:text-blue-400 transition-colors">Advanced Options</a></li>
                </ul>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-white/40 uppercase tracking-wider mb-4">Troubleshooting</h3>
                <ul className="space-y-2">
                  <li><a href="#common-issues" className="text-white/70 hover:text-blue-400 transition-colors">Common Issues</a></li>
                  <li><a href="#faq" className="text-white/70 hover:text-blue-400 transition-colors">FAQ</a></li>
                </ul>
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <main className="lg:col-span-3">
            <div className="space-y-16">
              {/* Header */}
              <div>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border border-white/10 backdrop-blur-xl mb-6">
                  <Book className="w-4 h-4 text-blue-400" />
                  <span className="text-sm text-white/70">Documentation</span>
                </div>
                <h1 className="text-5xl md:text-6xl font-bold mb-6">SWIXX SSH Launcher</h1>
                <p className="text-xl text-white/60 leading-relaxed">
                  Complete guide to installing, configuring, and using SWIXX SSH Launcher on macOS.
                </p>
              </div>

              {/* Installation Section */}
              <section id="installation" className="space-y-6">
                <div className="flex items-center gap-3 mb-6">
                  <Download className="w-8 h-8 text-blue-400" />
                  <h2 className="text-3xl font-bold">Installation</h2>
                </div>

                <div className="glass-card border border-white/10 rounded-xl p-8 backdrop-blur-xl space-y-6">
                  <div>
                    <h3 className="text-xl font-semibold mb-4">System Requirements</h3>
                    <ul className="space-y-2 text-white/70">
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                        <span>macOS 11.0 (Big Sur) or later</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                        <span>Apple Silicon (M1/M2/M3) or Intel processor</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                        <span>5 MB free disk space</span>
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-4">Download & Install</h3>
                    <ol className="space-y-4 text-white/70">
                      <li className="flex gap-3">
                        <span className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-400/20 text-blue-400 flex items-center justify-center text-sm font-bold">1</span>
                        <div>
                          <p className="text-white font-medium mb-2">Download the .dmg file</p>
                          <a href="/swixx-ssh_0.1.0_aarch64.dmg" download className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg transition-colors">
                            <Download className="w-4 h-4" />
                            Download SWIXX v0.1.0
                          </a>
                        </div>
                      </li>
                      <li className="flex gap-3">
                        <span className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-400/20 text-blue-400 flex items-center justify-center text-sm font-bold">2</span>
                        <div>
                          <p className="text-white font-medium mb-1">Open the downloaded .dmg file</p>
                          <p>Double-click the file in your Downloads folder</p>
                        </div>
                      </li>
                      <li className="flex gap-3">
                        <span className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-400/20 text-blue-400 flex items-center justify-center text-sm font-bold">3</span>
                        <div>
                          <p className="text-white font-medium mb-1">Drag SWIXX to Applications</p>
                          <p>Drag the app icon to your Applications folder</p>
                        </div>
                      </li>
                      <li className="flex gap-3">
                        <span className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-400/20 text-blue-400 flex items-center justify-center text-sm font-bold">4</span>
                        <div>
                          <p className="text-white font-medium mb-1">Launch SWIXX</p>
                          <p>Open from Applications or Spotlight (⌘ + Space)</p>
                        </div>
                      </li>
                    </ol>
                  </div>
                </div>
              </section>

              {/* First Launch Section */}
              <section id="first-launch" className="space-y-6">
                <div className="flex items-center gap-3 mb-6">
                  <Shield className="w-8 h-8 text-blue-400" />
                  <h2 className="text-3xl font-bold">First Launch</h2>
                </div>

                <div className="glass-card border border-yellow-500/30 bg-yellow-500/5 rounded-xl p-6 backdrop-blur-xl">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="w-6 h-6 text-yellow-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <h3 className="text-lg font-semibold text-yellow-400 mb-2">Security Warning</h3>
                      <p className="text-white/70 mb-4">
                        On first launch, macOS will show: <span className="text-white font-medium">"SWIXX cannot be opened because it is from an unidentified developer."</span>
                      </p>
                      <div className="space-y-3">
                        <p className="text-white font-medium">To allow SWIXX to run:</p>
                        <ol className="space-y-2 text-white/70 ml-4">
                          <li>1. Open <span className="text-white font-mono">System Settings</span></li>
                          <li>2. Go to <span className="text-white font-mono">Privacy & Security</span></li>
                          <li>3. Scroll down to find the message about SWIXX</li>
                          <li>4. Click <span className="text-white font-mono">Allow Anyway</span></li>
                          <li>5. Try launching SWIXX again</li>
                          <li>6. Click <span className="text-white font-mono">Open</span> when prompted</li>
                        </ol>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="glass-card border border-white/10 rounded-xl p-8 backdrop-blur-xl">
                  <h3 className="text-xl font-semibold mb-4">Menu Bar Icon</h3>
                  <p className="text-white/70 mb-4">
                    Once launched, SWIXX will appear in your menu bar (top-right corner of your screen). 
                    Click the icon to access your servers and settings.
                  </p>
                </div>
              </section>

              {/* Adding Servers Section */}
              <section id="add-server" className="space-y-6">
                <div className="flex items-center gap-3 mb-6">
                  <Server className="w-8 h-8 text-blue-400" />
                  <h2 className="text-3xl font-bold">Adding Servers</h2>
                </div>

                <div className="glass-card border border-white/10 rounded-xl p-8 backdrop-blur-xl space-y-6">
                  <div>
                    <h3 className="text-xl font-semibold mb-4">Add Your First Server</h3>
                    <ol className="space-y-4 text-white/70">
                      <li className="flex gap-3">
                        <span className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-400/20 text-blue-400 flex items-center justify-center text-sm font-bold">1</span>
                        <div>
                          <p className="text-white font-medium mb-1">Click the SWIXX menu bar icon</p>
                        </div>
                      </li>
                      <li className="flex gap-3">
                        <span className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-400/20 text-blue-400 flex items-center justify-center text-sm font-bold">2</span>
                        <div>
                          <p className="text-white font-medium mb-1">Select "Add Server" or click the + button</p>
                        </div>
                      </li>
                      <li className="flex gap-3">
                        <span className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-400/20 text-blue-400 flex items-center justify-center text-sm font-bold">3</span>
                        <div>
                          <p className="text-white font-medium mb-2">Fill in server details:</p>
                          <div className="bg-black/30 rounded-lg p-4 space-y-3 font-mono text-sm">
                            <div>
                              <span className="text-white/50">Name:</span> <span className="text-white">My Production Server</span>
                            </div>
                            <div>
                              <span className="text-white/50">Host:</span> <span className="text-white">192.168.1.100</span> or <span className="text-white">example.com</span>
                            </div>
                            <div>
                              <span className="text-white/50">User:</span> <span className="text-white">ubuntu</span>
                            </div>
                            <div>
                              <span className="text-white/50">Port:</span> <span className="text-white">22</span> <span className="text-white/50">(default)</span>
                            </div>
                            <div>
                              <span className="text-white/50">PEM Key:</span> <span className="text-white">~/.ssh/my-key.pem</span>
                            </div>
                          </div>
                        </div>
                      </li>
                      <li className="flex gap-3">
                        <span className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-400/20 text-blue-400 flex items-center justify-center text-sm font-bold">4</span>
                        <div>
                          <p className="text-white font-medium mb-1">Click "Save"</p>
                          <p>SWIXX will automatically set correct permissions for your PEM key</p>
                        </div>
                      </li>
                    </ol>
                  </div>

                  <div className="border-t border-white/10 pt-6">
                    <h3 className="text-xl font-semibold mb-4">Connecting to a Server</h3>
                    <p className="text-white/70 mb-4">
                      Once added, simply click the server name from the menu bar dropdown. 
                      SWIXX will open your default terminal and establish the SSH connection automatically.
                    </p>
                  </div>
                </div>
              </section>

              {/* SSH Keys Section */}
              <section id="ssh-keys" className="space-y-6">
                <div className="flex items-center gap-3 mb-6">
                  <Key className="w-8 h-8 text-blue-400" />
                  <h2 className="text-3xl font-bold">SSH Keys</h2>
                </div>

                <div className="glass-card border border-white/10 rounded-xl p-8 backdrop-blur-xl space-y-6">
                  <div>
                    <h3 className="text-xl font-semibold mb-4">Supported Key Types</h3>
                    <ul className="space-y-2 text-white/70">
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                        <span>PEM files (.pem)</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                        <span>Private keys (id_rsa, id_ed25519)</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                        <span>Password-protected keys</span>
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-4">Key Permissions</h3>
                    <p className="text-white/70 mb-4">
                      SWIXX automatically sets the correct permissions (chmod 400) for your SSH keys. 
                      This is required by SSH for security.
                    </p>
                    <div className="bg-black/30 rounded-lg p-4 font-mono text-sm text-white/70">
                      <span className="text-green-400">$</span> chmod 400 ~/.ssh/my-key.pem
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-4">Key Location</h3>
                    <p className="text-white/70 mb-4">
                      Store your SSH keys in the standard location:
                    </p>
                    <div className="bg-black/30 rounded-lg p-4 font-mono text-sm text-white">
                      ~/.ssh/
                    </div>
                  </div>
                </div>
              </section>

              {/* Terminal Settings Section */}
              <section id="terminal-settings" className="space-y-6">
                <div className="flex items-center gap-3 mb-6">
                  <Terminal className="w-8 h-8 text-blue-400" />
                  <h2 className="text-3xl font-bold">Terminal Settings</h2>
                </div>

                <div className="glass-card border border-white/10 rounded-xl p-8 backdrop-blur-xl space-y-6">
                  <div>
                    <h3 className="text-xl font-semibold mb-4">Supported Terminals</h3>
                    <ul className="space-y-3 text-white/70">
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                        <div>
                          <p className="text-white font-medium">Terminal.app</p>
                          <p className="text-sm">Default macOS terminal</p>
                        </div>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                        <div>
                          <p className="text-white font-medium">iTerm2</p>
                          <p className="text-sm">Popular third-party terminal</p>
                        </div>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                        <div>
                          <p className="text-white font-medium">Warp</p>
                          <p className="text-sm">Modern terminal with AI features</p>
                        </div>
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-4">Change Default Terminal</h3>
                    <ol className="space-y-2 text-white/70">
                      <li>1. Click SWIXX menu bar icon</li>
                      <li>2. Select "Settings" or "Preferences"</li>
                      <li>3. Choose your preferred terminal from the dropdown</li>
                      <li>4. Changes apply immediately</li>
                    </ol>
                  </div>
                </div>
              </section>

              {/* Advanced Options Section */}
              <section id="advanced" className="space-y-6">
                <div className="flex items-center gap-3 mb-6">
                  <Settings className="w-8 h-8 text-blue-400" />
                  <h2 className="text-3xl font-bold">Advanced Options</h2>
                </div>

                <div className="glass-card border border-white/10 rounded-xl p-8 backdrop-blur-xl space-y-6">
                  <div>
                    <h3 className="text-xl font-semibold mb-4">Custom SSH Flags</h3>
                    <p className="text-white/70 mb-4">
                      Add custom SSH flags when configuring a server:
                    </p>
                    <div className="bg-black/30 rounded-lg p-4 font-mono text-sm space-y-2">
                      <div className="text-white/50">// Port forwarding</div>
                      <div className="text-white">-L 8080:localhost:80</div>
                      <div className="text-white/50 mt-3">// Verbose mode</div>
                      <div className="text-white">-v</div>
                      <div className="text-white/50 mt-3">// Disable strict host checking</div>
                      <div className="text-white">-o StrictHostKeyChecking=no</div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-4">SSH Config Integration</h3>
                    <p className="text-white/70 mb-4">
                      SWIXX automatically updates your <span className="text-white font-mono">~/.ssh/config</span> file 
                      when you add or modify servers. You can also manually edit this file.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold mb-4">Backup & Export</h3>
                    <p className="text-white/70">
                      Your server configurations are stored locally. To backup, copy your 
                      <span className="text-white font-mono"> ~/.ssh/config</span> file.
                    </p>
                  </div>
                </div>
              </section>

              {/* Common Issues Section */}
              <section id="common-issues" className="space-y-6">
                <div className="flex items-center gap-3 mb-6">
                  <HelpCircle className="w-8 h-8 text-blue-400" />
                  <h2 className="text-3xl font-bold">Common Issues</h2>
                </div>

                <div className="space-y-4">
                  <div className="glass-card border border-white/10 rounded-xl p-6 backdrop-blur-xl">
                    <h3 className="text-lg font-semibold mb-3">App won't open / Security warning</h3>
                    <p className="text-white/70 mb-3">
                      Go to System Settings → Privacy & Security → Click "Allow Anyway" next to the SWIXX message.
                    </p>
                  </div>

                  <div className="glass-card border border-white/10 rounded-xl p-6 backdrop-blur-xl">
                    <h3 className="text-lg font-semibold mb-3">Connection refused</h3>
                    <p className="text-white/70 mb-3">
                      Check that:
                    </p>
                    <ul className="space-y-1 text-white/70 ml-4">
                      <li>• Server IP/hostname is correct</li>
                      <li>• Port 22 (or custom port) is open</li>
                      <li>• SSH service is running on the server</li>
                      <li>• Your network allows SSH connections</li>
                    </ul>
                  </div>

                  <div className="glass-card border border-white/10 rounded-xl p-6 backdrop-blur-xl">
                    <h3 className="text-lg font-semibold mb-3">Permission denied (publickey)</h3>
                    <p className="text-white/70 mb-3">
                      Verify:
                    </p>
                    <ul className="space-y-1 text-white/70 ml-4">
                      <li>• PEM key path is correct</li>
                      <li>• Key has correct permissions (400)</li>
                      <li>• Public key is added to server's authorized_keys</li>
                      <li>• Username is correct</li>
                    </ul>
                  </div>

                  <div className="glass-card border border-white/10 rounded-xl p-6 backdrop-blur-xl">
                    <h3 className="text-lg font-semibold mb-3">Menu bar icon not showing</h3>
                    <p className="text-white/70">
                      Restart SWIXX or check System Settings → Desktop & Dock → Menu Bar to ensure menu bar items are visible.
                    </p>
                  </div>
                </div>
              </section>

              {/* FAQ Section */}
              <section id="faq" className="space-y-6">
                <h2 className="text-3xl font-bold">Frequently Asked Questions</h2>

                <div className="space-y-4">
                  <div className="glass-card border border-white/10 rounded-xl p-6 backdrop-blur-xl">
                    <h3 className="text-lg font-semibold mb-3">Is my data secure?</h3>
                    <p className="text-white/70">
                      Yes. All data stays on your machine. SWIXX doesn't send any information to the cloud. 
                      Your SSH keys and server configurations are stored locally in standard locations.
                    </p>
                  </div>

                  <div className="glass-card border border-white/10 rounded-xl p-6 backdrop-blur-xl">
                    <h3 className="text-lg font-semibold mb-3">Can I use password authentication?</h3>
                    <p className="text-white/70">
                      Currently, SWIXX focuses on key-based authentication for better security. 
                      Password authentication support may be added in future versions.
                    </p>
                  </div>

                  <div className="glass-card border border-white/10 rounded-xl p-6 backdrop-blur-xl">
                    <h3 className="text-lg font-semibold mb-3">How do I uninstall SWIXX?</h3>
                    <p className="text-white/70">
                      Simply drag SWIXX from Applications to Trash. Your SSH config and keys remain untouched.
                    </p>
                  </div>

                  <div className="glass-card border border-white/10 rounded-xl p-6 backdrop-blur-xl">
                    <h3 className="text-lg font-semibold mb-3">Will this work on Windows or Linux?</h3>
                    <p className="text-white/70">
                      Currently, SWIXX is macOS-only. Windows and Linux support may come in future releases.
                    </p>
                  </div>

                  <div className="glass-card border border-white/10 rounded-xl p-6 backdrop-blur-xl">
                    <h3 className="text-lg font-semibold mb-3">How do I report bugs or request features?</h3>
                    <p className="text-white/70">
                      Visit our <a href="https://github.com/dev-prathap" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300 transition-colors">GitHub repository</a> to 
                      open an issue or submit a feature request.
                    </p>
                  </div>
                </div>
              </section>

              {/* Get Help Section */}
              <section className="glass-card border border-blue-500/30 bg-blue-500/5 rounded-xl p-8 backdrop-blur-xl">
                <h2 className="text-2xl font-bold mb-4">Need More Help?</h2>
                <p className="text-white/70 mb-6">
                  Can't find what you're looking for? We're here to help.
                </p>
                <div className="flex flex-wrap gap-4">
                  <a 
                    href="https://github.com/dev-prathap" 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 hover:bg-white/20 rounded-lg transition-colors"
                  >
                    GitHub Issues
                    <ArrowRight className="w-4 h-4" />
                  </a>
                  <Link 
                    href="/" 
                    className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 hover:bg-white/20 rounded-lg transition-colors"
                  >
                    Back to Home
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </section>
            </div>
          </main>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-white/10 mt-24 px-6 py-12">
        <div className="max-w-7xl mx-auto text-center text-white/40 text-sm">
          © 2025 SWIXX. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
