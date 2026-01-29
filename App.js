import React, { useState, useEffect } from 'react';
import { BookOpen, PenLine, Heart, Download, ChevronRight, Check, RefreshCw, Calendar, Sun, Eye, User, Globe, ChevronDown, ChevronUp, Coffee, Loader2, Settings, X } from 'lucide-react';

// --- Configuration & Data ---

// ------------------------------------------------------------------
// ENTER YOUR ESV API KEY HERE
// Get one at: https://api.esv.org/account/create-application/
const ESV_API_KEY = "944201d21a0a6ab3a4dea071a9d78c118162ab23"; 
// ------------------------------------------------------------------

// COAH 2026 Bible Reading Plan
// Format: "M-D": "Scripture Reference"
const READING_PLAN = {
  // January
  "1-1": "Gen 1-5", "1-2": "Gen 6-10", "1-5": "Gen 11-16", "1-6": "Gen 17-20", "1-7": "Gen 21-24",
  "1-8": "Gen 25-27", "1-9": "Gen 28-30", "1-12": "Gen 31-34", "1-13": "Gen 35-38", "1-14": "Gen 39-41",
  "1-15": "Gen 42-45", "1-16": "Gen 46-49", "1-19": "Gen 50; Ex 1-3", "1-20": "Ex 4-7", "1-21": "Ex 8-11",
  "1-22": "Ex 12-14", "1-23": "Ex 15-19", "1-26": "Ex 20-23", "1-27": "Ex 24-27", "1-28": "Ex 28-29",
  "1-29": "Ex 30-33", "1-30": "Ex 34-37",
  // February
  "2-2": "Ex 38-40; Lev 1", "2-3": "Lev 2-5", "2-4": "Lev 6-8", "2-5": "Lev 9-12", "2-6": "Lev 13-14",
  "2-9": "Lev 15-18", "2-10": "Lev 19-22", "2-11": "Lev 23-25", "2-12": "Lev 26-27", "2-13": "Num 1-3",
  "2-16": "Num 4-6", "2-17": "Num 7-9", "2-18": "Num 10-13", "2-19": "Num 14-15", "2-20": "Num 16-19",
  "2-23": "Num 20-22", "2-24": "Num 23-26", "2-25": "Num 27-30", "2-26": "Num 31-33", "2-27": "Num 34-36; Deut 1",
  // March
  "3-2": "Deut 2-4", "3-3": "Deut 5-7", "3-4": "Deut 8-11", "3-5": "Deut 12-15", "3-6": "Deut 16-19",
  "3-9": "Deut 20-23", "3-10": "Deut 24-27", "3-11": "Deut 28-30", "3-12": "Deut 31-33", "3-13": "Deut 34; Josh 1-4",
  "3-16": "Josh 5-8", "3-17": "Josh 9-11", "3-18": "Josh 12-15", "3-19": "Josh 16-20", "3-20": "Josh 21-23",
  "3-23": "Josh 24; Jdg 1-3", "3-24": "Jdg 4-6", "3-25": "Jdg 7-9", "3-26": "Jdg 10-13", "3-27": "Jdg 14-17",
  "3-30": "Jdg 18-20", "3-31": "Jdg 21; 1 Sa 1-2",
  // April
  "4-1": "1 Sa 3-7", "4-2": "1 Sa 8-11", "4-3": "1 Sa 12-14", "4-6": "1 Sa 15-17", "4-7": "1 Sa 18-20",
  "4-8": "1 Sa 21-24", "4-9": "1 Sa 25-28", "4-10": "1 Sa 29-31; 2 Sa 1", "4-13": "2 Sa 2-5", "4-14": "2 Sa 6-10",
  "4-15": "2 Sa 11-13", "4-16": "2 Sa 14-16", "4-17": "2 Sa 17-19", "4-20": "2 Sa 20-22", "4-21": "2 Sa 23-24; 1 Kgs 1",
  "4-22": "1 Kgs 2-4", "4-23": "1 Kgs 5-7", "4-24": "1 Kgs 8-9", "4-27": "1 Kgs 10-12", "4-28": "1 Kgs 13-15",
  "4-29": "1 Kgs 16-18", "4-30": "1 Kgs 19-21",
  // May
  "5-1": "1 Kgs 22; 2 Kgs 1-2", "5-4": "2 Kgs 3-5", "5-5": "2 Kgs 6-8", "5-6": "2 Kgs 9-11", "5-7": "2 Kgs 12-15",
  "5-8": "2 Kgs 16-18", "5-11": "2 Kgs 19-21", "5-12": "2 Kgs 22-24", "5-13": "2 Kgs 25; Isa 1-4", "5-14": "Isa 5-9",
  "5-15": "Isa 10-15", "5-18": "Isa 16-22", "5-19": "Isa 23-28", "5-20": "Isa 29-33", "5-21": "Isa 34-37",
  "5-22": "Isa 38-42", "5-25": "Isa 43-47", "5-26": "Isa 48-52", "5-27": "Isa 53-58", "5-28": "Isa 59-64",
  "5-29": "Isa 65-66; Jer 1-2",
  // June
  "6-1": "Jer 3-6", "6-2": "Jer 7-9", "6-3": "Jer 10-14", "6-4": "Jer 15-18", "6-5": "Jer 19-22",
  "6-8": "Jer 23-26", "6-9": "Jer 27-30", "6-10": "Jer 31-32", "6-11": "Jer 33-36", "6-12": "Jer 37-40",
  "6-15": "Jer 41-44", "6-16": "Jer 45-48", "6-17": "Jer 49-50", "6-18": "Jer 51-52; Eze 1", "6-19": "Eze 2-6",
  "6-22": "Eze 7-11", "6-23": "Eze 12-15", "6-24": "Eze 16-18", "6-25": "Eze 19-21", "6-26": "Eze 22-24",
  "6-29": "Eze 25-28", "6-30": "Eze 29-32",
  // July
  "7-1": "Eze 33-35", "7-2": "Eze 36-39", "7-3": "Eze 40-41", "7-6": "Eze 42-45", "7-7": "Eze 46-48",
  "7-8": "Hos 1-8", "7-9": "Hos 9-14; Joe 1-2", "7-10": "Joe 3; Amo 1-4", "7-13": "Amo 5-9; Oba", "7-14": "Jon 1-4; Mic 1-5",
  "7-15": "Mic 6-7; Nah 1-3; Hab 1", "7-16": "Hab 2-3; Zep 1-3; Hag 1", "7-17": "Hag 2; Zec 1-7", "7-20": "Zec 8-13",
  "7-21": "Zec 14; Mal 1-4; Ps 1-4", "7-22": "Ps 5-17", "7-23": "Ps 18-26", "7-24": "Ps 27-36", "7-27": "Ps 37-44",
  "7-28": "Ps 45-56", "7-29": "Ps 57-68", "7-30": "Ps 69-76", "7-31": "Ps 77-84",
  // August
  "8-3": "Ps 85-94", "8-4": "Ps 95-104", "8-5": "Ps 105-112", "8-6": "Ps 113-119", "8-7": "Ps 120-136",
  "8-10": "Ps 137-150", "8-11": "Pro 1-7", "8-12": "Pro 8-13", "8-13": "Pro 14-19", "8-14": "Pro 20-25",
  "8-17": "Pro 26-31", "8-18": "Job 1-7", "8-19": "Job 8-14", "8-20": "Job 15-21", "8-21": "Job 22-30",
  "8-24": "Job 31-35", "8-25": "Job 36-42", "8-26": "Sos 1-8", "8-27": "Rut 1-4; Lam 1", "8-28": "Lam 2-5; Ecc 1",
  "8-31": "Ecc 2-7",
  // September
  "9-1": "Ecc 8-12; Est 1", "9-2": "Est 2-6", "9-3": "Est 7-10; Dan 1", "9-4": "Dan 2-4", "9-7": "Dan 5-7",
  "9-8": "Dan 8-10", "9-9": "Dan 11-12; Ezr 1-2", "9-10": "Ezr 3-6", "9-11": "Ezr 7-10", "9-14": "Neh 1-4",
  "9-15": "Neh 5-8", "9-16": "Neh 9-11", "9-17": "Neh 12-13; 1 Chr 1-2", "9-18": "1 Chr 3-6", "9-21": "1 Chr 7-10",
  "9-22": "1 Chr 11-14", "9-23": "1 Chr 15-19", "9-24": "1 Chr 20-24", "9-25": "1 Chr 25-28", "9-28": "1 Chr 29; 2 Chr 1-4",
  "9-29": "2 Chr 5-7", "9-30": "2 Chr 8-12",
  // October
  "10-1": "2 Chr 13-18", "10-2": "2 Chr 19-22", "10-5": "2 Chr 23-26", "10-6": "2 Chr 27-29", "10-7": "2 Chr 30-33",
  "10-8": "2 Chr 34-36", "10-9": "Mat 1-5", "10-12": "Mat 6-9", "10-13": "Mat 10-12", "10-14": "Mat 13-16",
  "10-15": "Mat 17-20", "10-16": "Mat 21-23", "10-19": "Mat 24-26", "10-20": "Mat 27-28; Mk 1", "10-21": "Mk 2-5",
  "10-22": "Mk 6-8", "10-23": "Mk 9-11", "10-26": "Mk 12-14", "10-27": "Mk 15-16; Luk 1", "10-28": "Luk 2-4",
  "10-29": "Luk 5-7", "10-30": "Luk 8-9",
  // November
  "11-2": "Luk 10-12", "11-3": "Luk 13-15", "11-4": "Luk 16-19", "11-5": "Luk 20-22", "11-6": "Luk 23-24; John 1",
  "11-9": "John 2-4", "11-10": "John 5-7", "11-11": "John 8-10", "11-12": "John 11-13", "11-13": "John 14-17",
  "11-16": "John 18-21", "11-17": "Acts 1-3", "11-18": "Acts 4-7", "11-19": "Acts 8-10", "11-20": "Acts 11-14",
  "11-23": "Acts 15-17", "11-24": "Acts 18-21", "11-25": "Acts 22-25", "11-26": "Acts 26-28", "11-27": "Rom 1-5",
  "11-30": "Rom 6-10",
  // December
  "12-1": "Rom 11-15", "12-2": "Rom 16; 1 Co 1-6", "12-3": "1 Co 7-10", "12-4": "1 Co 11-15", "12-7": "1 Co 16; 2 Co 1-5",
  "12-8": "2 Co 6-11", "12-9": "2 Co 12-13; Gal 1-4", "12-10": "Gal 5-6; Eph 1-4", "12-11": "Eph 5-6; Phil 1-3",
  "12-14": "Phil 4; Col 1-4; 1 Th 1-2", "12-15": "1 Th 3-5; 2 Th 1-3; 1 Ti 1-2", "12-16": "1 Ti 3-6; 2 Ti 1-4",
  "12-17": "Tit 1-3; Phlm; Heb 1-4", "12-18": "Heb 5-10", "12-21": "Heb 11-13; Jam 1", "12-22": "Jam 2-5; 1 Pe 1-2",
  "12-23": "1 Pe 3-5; 2 Pe 1-3; 1 Jn 1", "12-24": "1 Jn 2-5; 2 Jn; 3 Jn", "12-25": "Jude; Rev 1-4", "12-28": "Rev 5-11",
  "12-29": "Rev 12-17", "12-30": "Rev 18-22"
};

const QUESTIONS = [
  { 
    id: 'eternal', 
    label: "Eternal Revelation", 
    icon: Eye,
    text: "Who is God? What are His characteristics? What does He do? Or not do? Why? How does He communicate? And why? What truth is revealed here about His character that I should understand more of?",
    subtext: "Engage Him, not just intellectually but also emotionally and relationally."
  },
  { 
    id: 'internal', 
    label: "Internal Response", 
    icon: User,
    text: "Do I believe or trust in what God has said? Why or why not? Knowing my history, temptations, and personality, what part of my life is (or is not) lining up with who God is or what He says? What sin does the passage reveal about my heart and actions? Do I see in myself the same characteristics God displays?",
    subtext: "Listen to the Word with a critical mind, but not with a critical heart."
  },
  { 
    id: 'external', 
    label: "External Response", 
    icon: Globe,
    text: "Does God have a different way of living or thinking He wants me to live out with those around me? Do these truths line up, or conflict, with the culture around me? Am I called to do something? Go (or stay) somewhere? Serve someone? How can I reflect His truth and grace at home, in my labor at work, or in my leisure?",
    subtext: "Be compelled to reflect His life giving truth and grace to our world."
  }
];

// --- Helper Functions ---

const getScriptureForToday = () => {
  const now = new Date();
  const month = now.getMonth() + 1; // 0-indexed
  const day = now.getDate();
  const dateKey = `${month}-${day}`;
  
  const reference = READING_PLAN[dateKey];
  
  if (reference) {
    return {
      type: 'plan',
      ref: reference,
      date: dateKey
    };
  } else {
    return {
      type: 'grace',
      ref: "Grace Day",
      text: "Today is a day for rest or catching up.",
      date: dateKey
    };
  }
};

const formatDate = (date) => {
  return date.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
};

// --- Components ---

const Button = ({ onClick, children, variant = 'primary', className = '', icon: Icon, disabled = false }) => {
  const baseStyles = "flex items-center justify-center gap-2 px-6 py-3 rounded-full font-medium transition-all duration-200 transform active:scale-95 shadow-sm disabled:opacity-50 disabled:cursor-not-allowed";
  const variants = {
    primary: "bg-slate-800 text-white hover:bg-slate-700",
    secondary: "bg-white text-slate-700 border border-slate-200 hover:bg-slate-50 hover:border-slate-300",
    accent: "bg-amber-100 text-amber-900 hover:bg-amber-200",
    danger: "bg-red-50 text-red-600 hover:bg-red-100 border border-red-200",
  };

  return (
    <button onClick={onClick} disabled={disabled} className={`${baseStyles} ${variants[variant]} ${className}`}>
      {Icon && <Icon size={18} />}
      {children}
    </button>
  );
};

const ProgressBar = ({ current, total }) => {
  const percentage = Math.min(100, (current / total) * 100);
  return (
    <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden mb-8">
      <div 
        className="h-full bg-slate-800 transition-all duration-500 ease-out"
        style={{ width: `${percentage}%` }}
      />
    </div>
  );
};

const Card = ({ children, className = '' }) => (
  <div className={`bg-white rounded-2xl shadow-xl shadow-slate-200/50 p-6 md:p-10 border border-slate-100 ${className}`}>
    {children}
  </div>
);

// --- Settings Modal ---
const SettingsModal = ({ isOpen, onClose, apiKey, onSave }) => {
  const [key, setKey] = useState(apiKey || "");

  useEffect(() => {
    setKey(apiKey || "");
  }, [apiKey]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white rounded-2xl p-6 w-full max-w-md mx-4 shadow-2xl relative">
        <button onClick={onClose} className="absolute top-4 right-4 text-slate-400 hover:text-slate-600">
          <X size={20} />
        </button>
        
        <h2 className="text-2xl font-serif text-slate-800 mb-2 flex items-center gap-2">
          <Settings size={24} className="text-amber-500" />
          Settings
        </h2>
        
        <div className="space-y-4 mt-6">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">ESV API Key</label>
            <input 
              type="text" 
              value={key}
              onChange={(e) => setKey(e.target.value)}
              placeholder="Paste your ESV API key here..."
              className="w-full p-3 border border-slate-200 rounded-lg focus:border-amber-500 focus:ring-1 focus:ring-amber-500 outline-none transition-all"
            />
            <p className="text-xs text-slate-500 mt-2">
              Leave empty to use the World English Bible (Free). 
              <br/>
              <a href="https://api.esv.org/account/create-application/" target="_blank" rel="noreferrer" className="text-amber-600 hover:underline">Get an ESV key here</a>.
            </p>
          </div>
          
          <div className="flex gap-3 pt-4">
            <Button onClick={() => onSave(key)} className="flex-1">Save Key</Button>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Main Views ---

const WelcomeView = ({ onStart, date }) => (
  <div className="flex flex-col items-center text-center space-y-6 animate-fadeIn">
    <div className="bg-amber-50 p-4 rounded-full mb-2">
      <Sun size={32} className="text-amber-500" />
    </div>
    <h1 className="text-4xl md:text-5xl font-serif text-slate-800 tracking-tight">Lectio Coram Deo</h1>
    <p className="text-slate-500 text-lg font-light">{formatDate(date)}</p>
    <div className="max-w-md mx-auto text-slate-600 leading-relaxed">
      Reading in the presence of God. Prepare your heart to listen, reflect and respond.
    </div>
    <div className="pt-8">
      <Button onClick={onStart} icon={BookOpen}>Begin Reading</Button>
    </div>
  </div>
);

const ScriptureView = ({ scripture, onNext, scriptureText, isLoading, translation }) => {
  if (scripture.type === 'grace') {
    return (
      <div className="space-y-8 animate-fadeIn text-center">
        <div className="flex flex-col items-center justify-center gap-4 py-8">
          <Coffee size={48} className="text-slate-300" />
          <h2 className="text-3xl font-serif text-slate-800">Grace Day</h2>
          <p className="text-slate-600 max-w-md mx-auto leading-relaxed">
            There is no assigned reading for today. Use this time to rest in His presence or catch up on previous readings.
          </p>
        </div>
        <div className="pt-4">
          <Button onClick={onNext} icon={ChevronRight} variant="secondary">Journal Anyway</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-fadeIn">
      <div className="flex items-center justify-between text-slate-400 text-sm font-medium uppercase tracking-wider">
        <div className="flex items-center gap-2">
          <BookOpen size={16} />
          <span>Lectio • The Reading</span>
        </div>
        <span className="text-xs bg-slate-100 px-2 py-1 rounded">{translation}</span>
      </div>
      
      <div className="border-y border-slate-100 py-6">
        <h2 className="text-2xl font-serif text-slate-800 mb-4">{scripture.ref}</h2>
        
        {isLoading ? (
           <div className="flex flex-col items-center justify-center py-12 text-slate-400 gap-3">
             <Loader2 size={24} className="animate-spin text-amber-500" />
             <span>Loading scripture...</span>
           </div>
        ) : (
           <div className="max-h-[50vh] overflow-y-auto pr-2 custom-scrollbar text-lg leading-relaxed text-slate-700 font-serif whitespace-pre-wrap">
             {scriptureText || "Could not load text. Please use your Bible."}
           </div>
        )}
      </div>
      
      {!isLoading && (
        <div className="pt-4 flex justify-end">
          <Button onClick={onNext} icon={ChevronRight}>Reflect</Button>
        </div>
      )}
    </div>
  );
};

const ReflectionView = ({ question, currentAnswer, onAnswerChange, onNext, onBack, stepIndex, totalSteps, scripture, scriptureText }) => {
  const Icon = question.icon || PenLine;
  const [isScriptureOpen, setIsScriptureOpen] = useState(false); // Collapsed by default on reflection pages to focus

  return (
    <div className="space-y-6 animate-fadeIn">
      <ProgressBar current={stepIndex} total={totalSteps} />
      
      {/* Sticky/Collapsible Scripture Block */}
      <div className="bg-slate-50 rounded-xl border border-slate-100 overflow-hidden transition-all duration-300">
        <button 
          onClick={() => setIsScriptureOpen(!isScriptureOpen)}
          className="w-full flex items-center justify-between p-4 text-left hover:bg-slate-100 transition-colors"
        >
          <div className="flex items-center gap-2 text-slate-500 font-medium text-sm">
             <BookOpen size={14} />
             <span>Today's Reading</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="font-serif font-medium text-slate-700">{scripture.ref}</span>
            {isScriptureOpen ? <ChevronUp size={16} className="text-slate-400"/> : <ChevronDown size={16} className="text-slate-400"/>}
          </div>
        </button>

        {isScriptureOpen && (
           <div className="px-4 pb-4 pt-0 border-t border-slate-100/50">
             <div className="mt-3 text-slate-600 font-serif italic leading-relaxed text-sm md:text-base border-l-2 border-amber-300 pl-3 max-h-60 overflow-y-auto custom-scrollbar">
               {scriptureText || "Text unavailable."}
             </div>
           </div>
        )}
      </div>

      <div className="flex items-center gap-2 text-slate-400 text-sm font-medium uppercase tracking-wider mt-6">
        <Icon size={16} />
        <span>Coram Deo • {question.label}</span>
      </div>

      <div className="space-y-2">
        <h2 className="text-xl md:text-2xl font-serif text-slate-800 leading-normal">{question.text}</h2>
        {question.subtext && (
          <p className="text-slate-500 text-sm italic">{question.subtext}</p>
        )}
      </div>

      <textarea
        className="w-full h-48 p-4 bg-slate-50 border-2 border-slate-100 rounded-xl focus:border-slate-800 focus:ring-0 transition-colors resize-none text-slate-700 text-lg leading-relaxed placeholder:text-slate-300"
        placeholder="Journal your response..."
        value={currentAnswer}
        onChange={(e) => onAnswerChange(e.target.value)}
        autoFocus
      />

      <div className="flex justify-between pt-4">
        <button onClick={onBack} className="text-slate-400 hover:text-slate-600 px-4 py-2">
          Back
        </button>
        <Button onClick={onNext} icon={ChevronRight}>Next</Button>
      </div>
    </div>
  );
};

const PrayerIntroView = ({ onNext }) => (
  <div className="flex flex-col items-center text-center space-y-6 animate-fadeIn py-8">
    <div className="bg-indigo-50 p-4 rounded-full mb-2">
      <Heart size={32} className="text-indigo-500" />
    </div>
    <h2 className="text-3xl font-serif text-slate-800">Prayer</h2>
    <p className="max-w-md mx-auto text-slate-600 text-lg leading-relaxed">
      You have seen Him, examined yourself, and looked to the world. Now, speak to Him as though He is sitting with you.
    </p>
    <div className="pt-8">
      <Button onClick={onNext} variant="primary">View My Prayer Guide</Button>
    </div>
  </div>
);

const SummaryView = ({ scripture, answers, onReset }) => {
  const [showConfirm, setShowConfirm] = useState(false);

  const downloadEntry = () => {
    const dateStr = new Date().toISOString().split('T')[0];
    const content = `
LECTIO CORAM DEO - ${dateStr}
--------------------------------
READING: ${scripture.ref}

ETERNAL REVELATION:
${answers.eternal || '(No response)'}

INTERNAL RESPONSE:
${answers.internal || '(No response)'}

EXTERNAL RESPONSE:
${answers.external || '(No response)'}
    `.trim();

    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `coram-deo-${dateStr}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  if (showConfirm) {
    return (
      <div className="space-y-6 animate-fadeIn text-center py-8">
        <div className="bg-amber-50 p-4 rounded-full mx-auto w-fit mb-4">
          <RefreshCw size={32} className="text-amber-500" />
        </div>
        <h2 className="text-2xl font-serif text-slate-800">Start New Entry?</h2>
        <p className="text-slate-600 max-w-md mx-auto">
          This will clear your current responses and return you to the welcome screen. 
          Make sure you've saved your entry!
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center pt-4">
          <Button onClick={() => setShowConfirm(false)} variant="secondary">
            Go Back
          </Button>
          <Button onClick={onReset} variant="primary">
            Yes, Start Over
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-fadeIn">
      <div className="text-center space-y-2 mb-8">
        <h2 className="text-2xl font-serif text-slate-800">Your Prayer Guide</h2>
        <p className="text-slate-500">Read through your responses as a prayer back to God.</p>
      </div>

      <div className="space-y-8 max-h-[60vh] overflow-y-auto pr-2 custom-scrollbar">
        {QUESTIONS.map((q) => (
          <div key={q.id} className="bg-slate-50 p-6 rounded-xl border border-slate-100">
            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-2">
              <q.icon size={14} />
              {q.label}
            </h3>
            <p className="text-slate-600 italic mb-4 text-sm">{q.text}</p>
            <p className="text-slate-800 text-lg whitespace-pre-wrap font-serif">
              {answers[q.id] || <span className="text-slate-400">No response recorded.</span>}
            </p>
          </div>
        ))}
      </div>

      <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-slate-100">
        <Button onClick={downloadEntry} variant="secondary" icon={Download} className="flex-1">
          Save Entry
        </Button>
        <Button onClick={() => setShowConfirm(true)} variant="primary" icon={Check} className="flex-1">
          Finish
        </Button>
      </div>
    </div>
  );
};

// --- Main App Component ---

export default function App() {
  const [step, setStep] = useState('welcome');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [scripture, setScripture] = useState(null);
  const [scriptureText, setScriptureText] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [apiKey, setApiKey] = useState(ESV_API_KEY);
  const [showSettings, setShowSettings] = useState(false);
  const [translation, setTranslation] = useState("WEB");
  
  // Initialize
  useEffect(() => {
    setScripture(getScriptureForToday());
    
    // Load API Key from LocalStorage OR use default ESV_API_KEY
    const storedKey = localStorage.getItem('esv_api_key');
    if (storedKey) {
      setApiKey(storedKey);
    } else if (ESV_API_KEY) {
       // If no stored key but we have a constant, use it
       setApiKey(ESV_API_KEY);
    }
  }, []);

  // Save Key
  const handleSaveKey = (key) => {
    setApiKey(key);
    localStorage.setItem('esv_api_key', key);
    setShowSettings(false);
    // Trigger refetch if we have scripture
    if (scripture && scripture.type === 'plan') {
       // Force a tiny timeout to allow state to propagate before effect runs
       setTimeout(() => {
         // Logic handles fetching in the effect below based on apiKey change
       }, 50);
    }
  };

  // Fetch Scripture Text Logic
  useEffect(() => {
    if (scripture && scripture.type === 'plan') {
      const fetchText = async () => {
        setIsLoading(true);
        try {
          // CHECK: Do we have an ESV API Key?
          if (apiKey && apiKey.trim().length > 10) {
            setTranslation("ESV");
            // Use Official ESV API
            const response = await fetch(`https://api.esv.org/v3/passage/text/?q=${encodeURIComponent(scripture.ref)}&include-passage-references=false&include-footnotes=false&include-headings=false`, {
              headers: {
                'Authorization': `Token ${apiKey}`
              }
            });
            
            if (response.ok) {
              const data = await response.json();
              setScriptureText(data.passages[0]); 
            } else {
              setScriptureText("Error loading ESV text. Please check your API key in Settings.");
              setTranslation("Error");
            }
          } else {
            setTranslation("WEB");
            // Fallback: Use bible-api.com (World English Bible)
            const response = await fetch(`https://bible-api.com/${encodeURIComponent(scripture.ref)}`);
            if (response.ok) {
              const data = await response.json();
              setScriptureText(data.text);
            } else {
              setScriptureText("Unable to load text automatically. Please use your Bible.");
            }
          }
        } catch (error) {
          console.error("Failed to fetch scripture", error);
          setScriptureText("Unable to load text automatically. Please use your Bible.");
        } finally {
          setIsLoading(false);
        }
      };
      
      fetchText();
    }
  }, [scripture, apiKey]);

  const handleStart = () => setStep('scripture');
  
  const handleScriptureNext = () => {
    setStep('questions');
    setCurrentQuestionIndex(0);
  };

  const handleAnswerChange = (text) => {
    const questionId = QUESTIONS[currentQuestionIndex].id;
    setAnswers(prev => ({ ...prev, [questionId]: text }));
  };

  const handleQuestionNext = () => {
    if (currentQuestionIndex < QUESTIONS.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      setStep('prayer-intro');
    }
  };

  const handleQuestionBack = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
    } else {
      setStep('scripture');
    }
  };

  const handleReset = () => {
    setStep('welcome');
    setAnswers({});
    setCurrentQuestionIndex(0);
  };

  // Render logic
  const renderContent = () => {
    switch (step) {
      case 'welcome':
        return <WelcomeView onStart={handleStart} date={new Date()} />;
      
      case 'scripture':
        return (
          <ScriptureView 
            scripture={scripture} 
            scriptureText={scriptureText} 
            isLoading={isLoading} 
            translation={translation}
            onNext={handleScriptureNext} 
          />
        );
      
      case 'questions':
        return (
          <ReflectionView 
            question={QUESTIONS[currentQuestionIndex]}
            currentAnswer={answers[QUESTIONS[currentQuestionIndex].id] || ''}
            onAnswerChange={handleAnswerChange}
            onNext={handleQuestionNext}
            onBack={handleQuestionBack}
            stepIndex={currentQuestionIndex + 1}
            totalSteps={QUESTIONS.length}
            scripture={scripture}
            scriptureText={scriptureText}
          />
        );
      
      case 'prayer-intro':
        return <PrayerIntroView onNext={() => setStep('summary')} />;

      case 'summary':
        return <SummaryView scripture={scripture} answers={answers} onReset={handleReset} />;
        
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-amber-100 selection:text-amber-900">
      {/* Background texture/gradient */}
      <div className="fixed inset-0 z-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-amber-50 via-slate-50 to-slate-100 opacity-60 pointer-events-none" />

      {/* Top Right Settings Button */}
      <div className="absolute top-4 right-4 z-50">
        <button 
          onClick={() => setShowSettings(true)}
          className="p-2 bg-white/80 backdrop-blur-sm rounded-full shadow-sm hover:bg-white text-slate-400 hover:text-slate-600 transition-all"
        >
          <Settings size={20} />
        </button>
      </div>

      <main className="relative z-10 min-h-screen flex flex-col items-center justify-center p-4 md:p-6">
        <div className="w-full max-w-2xl transition-all duration-500">
          
          {/* Header/Logo for non-welcome screens */}
          {step !== 'welcome' && (
            <div className="flex items-center justify-center gap-2 mb-8 text-slate-400 animate-fadeIn">
              <Sun size={20} />
              <span className="text-sm font-bold tracking-widest uppercase">Lectio Coram Deo</span>
            </div>
          )}

          <Card className="min-h-[400px] flex flex-col justify-center">
            {scripture ? renderContent() : <div className="text-center text-slate-400">Loading...</div>}
          </Card>

          {/* Footer */}
          <div className="mt-8 text-center text-slate-400 text-sm">
            <p>&copy; {new Date().getFullYear()} Soli Deo Gloria</p>
          </div>
        </div>
      </main>

      <SettingsModal 
        isOpen={showSettings} 
        onClose={() => setShowSettings(false)} 
        apiKey={apiKey}
        onSave={handleSaveKey}
      />

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,400;0,500;0,600;1,400&family=Inter:wght@300;400;500;600&display=swap');
        
        body {
          font-family: 'Inter', sans-serif;
        }
        
        .font-serif {
          font-family: 'Lora', serif;
        }

        .animate-fadeIn {
          animation: fadeIn 0.5s ease-out forwards;
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }

        /* Custom scrollbar */
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background-color: #cbd5e1;
          border-radius: 20px;
        }
      `}</style>
    </div>
  );
}
