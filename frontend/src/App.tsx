import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { Activity, Upload, FileText, Settings, ShieldAlert, BarChart3 } from 'lucide-react';

function Dashboard() {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <header className="flex justify-between items-center pb-6 border-b border-white/10">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Copilot Dashboard
          </h1>
          <p className="text-text-secondary mt-1">Research-Grade Dermatological Analysis</p>
        </div>
        <div className="flex gap-4">
          <button className="btn-secondary flex items-center gap-2">
            <Settings size={18} /> Settings
          </button>
          <button className="btn-primary flex items-center gap-2">
            <Upload size={18} /> New Analysis
          </button>
        </div>
      </header>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-panel p-6">
          <div className="flex items-center gap-3 text-primary mb-2">
            <Activity size={24} />
            <h3 className="font-semibold text-lg">Total Scans</h3>
          </div>
          <p className="text-4xl font-bold">1,284</p>
          <p className="text-text-secondary text-sm mt-2">+12% from last week</p>
        </div>
        <div className="glass-panel p-6">
          <div className="flex items-center gap-3 text-accent mb-2">
            <ShieldAlert size={24} />
            <h3 className="font-semibold text-lg">High Risk Detected</h3>
          </div>
          <p className="text-4xl font-bold">42</p>
          <p className="text-text-secondary text-sm mt-2">Requires immediate attention</p>
        </div>
        <div className="glass-panel p-6">
          <div className="flex items-center gap-3 text-secondary mb-2">
            <BarChart3 size={24} />
            <h3 className="font-semibold text-lg">Model Accuracy</h3>
          </div>
          <p className="text-4xl font-bold">96.8%</p>
          <p className="text-text-secondary text-sm mt-2">Latest validation set</p>
        </div>
      </div>
      
      <div className="glass-panel p-6 h-96 flex flex-col items-center justify-center text-text-secondary border-dashed border-2 border-white/10">
        <Upload size={48} className="mb-4 opacity-50" />
        <h3 className="text-xl font-medium text-white mb-2">Upload Dermoscopic Image</h3>
        <p>Drag and drop or click to browse</p>
        <button className="btn-primary mt-6">Select File</button>
      </div>
    </div>
  );
}

function App() {
  return (
    <Router>
      <div className="min-h-screen flex bg-background">
        {/* Sidebar */}
        <aside className="w-64 glass-panel m-4 flex flex-col border-white/10 overflow-hidden shrink-0">
          <div className="p-6 border-b border-white/10">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-primary to-accent flex items-center justify-center">
                <Activity size={20} className="text-white" />
              </div>
              <span className="font-bold text-lg tracking-wide text-white">DermAI</span>
            </div>
          </div>
          
          <nav className="flex-1 p-4 space-y-2">
            <Link to="/" className="flex items-center gap-3 px-4 py-3 rounded-xl bg-primary/10 text-primary font-medium transition-colors">
              <Activity size={20} /> Dashboard
            </Link>
            <Link to="/upload" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/5 text-text-secondary hover:text-white transition-colors">
              <Upload size={20} /> Analysis
            </Link>
            <Link to="/reports" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/5 text-text-secondary hover:text-white transition-colors">
              <FileText size={20} /> Reports
            </Link>
            <Link to="/settings" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/5 text-text-secondary hover:text-white transition-colors">
              <Settings size={20} /> Settings
            </Link>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8 overflow-y-auto">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            {/* Add more routes later */}
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
