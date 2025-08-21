import React, { useState, useRef, useEffect } from "react";
import {
  Send,
  Copy,
  CheckCircle,
  Sparkles,
  Mail,
  Settings,
  RefreshCw,
  Eye,
  EyeOff,
  Zap,
} from "lucide-react";

const EmailAssistant = () => {
  const [rawThoughts, setRawThoughts] = useState("");
  const [tone, setTone] = useState("professional");
  const [contextEmail, setContextEmail] = useState("");
  const [generatedEmail, setGeneratedEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [showContext, setShowContext] = useState(false);
  const [emailLength, setEmailLength] = useState("medium");
  const [language, setLanguage] = useState("english");
  const [includeSubject, setIncludeSubject] = useState(true);
  const [previousVersions, setPreviousVersions] = useState([]);
  const [currentVersion, setCurrentVersion] = useState(0);
  const textareaRef = useRef(null);

  const tones = [
    {
      value: "professional",
      label: "Professional",
      description: "Formal and business-appropriate",
    },
    {
      value: "friendly",
      label: "Friendly",
      description: "Warm and approachable",
    },
    {
      value: "concise",
      label: "Concise",
      description: "Brief and to the point",
    },
    {
      value: "persuasive",
      label: "Persuasive",
      description: "Compelling and convincing",
    },
    {
      value: "apologetic",
      label: "Apologetic",
      description: "Expressing regret or understanding",
    },
    {
      value: "enthusiastic",
      label: "Enthusiastic",
      description: "Energetic and positive",
    },
    {
      value: "formal",
      label: "Formal",
      description: "Very structured and official",
    },
    { value: "casual", label: "Casual", description: "Relaxed and informal" },
  ];

  const lengths = [
    { value: "short", label: "Short", description: "2-3 sentences" },
    { value: "medium", label: "Medium", description: "1-2 paragraphs" },
    { value: "long", label: "Long", description: "3+ paragraphs" },
  ];

  const languages = [
    { value: "english", label: "English" },
    { value: "spanish", label: "Spanish" },
    { value: "french", label: "French" },
    { value: "german", label: "German" },
    { value: "italian", label: "Italian" },
  ];

  // Simulate API call to Claude
  const generateEmail = async () => {
    if (!rawThoughts.trim()) return;

    setIsLoading(true);

    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // Mock email generation based on inputs
    const selectedTone = tones.find((t) => t.value === tone);
    const selectedLength = lengths.find((l) => l.value === emailLength);

    let subject = "";
    let body = "";

    if (includeSubject) {
      subject = generateSubject(rawThoughts, tone);
    }

    body = generateEmailBody(rawThoughts, tone, emailLength, contextEmail);

    const newEmail = includeSubject ? `Subject: ${subject}\n\n${body}` : body;

    // Store previous version
    if (generatedEmail) {
      setPreviousVersions((prev) => [...prev, generatedEmail]);
    }

    setGeneratedEmail(newEmail);
    setCurrentVersion(previousVersions.length);
    setIsLoading(false);
  };

  const generateSubject = (thoughts, emailTone) => {
    const keywords = thoughts.toLowerCase().split(" ").slice(0, 3).join(" ");
    const toneMap = {
      professional: `Re: ${keywords}`,
      friendly: `Quick note about ${keywords}`,
      concise: keywords,
      persuasive: `Important: ${keywords}`,
      apologetic: `Regarding ${keywords}`,
      enthusiastic: `Exciting update on ${keywords}!`,
      formal: `Official correspondence regarding ${keywords}`,
      casual: `Hey - about ${keywords}`,
    };
    return toneMap[emailTone] || `Regarding ${keywords}`;
  };

  const generateEmailBody = (thoughts, emailTone, length, context) => {
    const contextPrefix = context ? `Thank you for your email. ` : "";

    const toneTemplates = {
      professional: {
        short: `${contextPrefix}I wanted to reach out regarding ${thoughts.toLowerCase()}. I believe this would be beneficial for our objectives.`,
        medium: `${contextPrefix}I hope this email finds you well. I wanted to discuss ${thoughts.toLowerCase()}. After careful consideration, I believe this presents an excellent opportunity for us to move forward. I would appreciate the chance to discuss this further at your convenience.`,
        long: `${contextPrefix}I hope this email finds you well. I am writing to discuss ${thoughts.toLowerCase()}. After thorough analysis and consideration of all relevant factors, I believe this represents a significant opportunity for our organization. The potential benefits include improved efficiency, enhanced collaboration, and stronger outcomes for all stakeholders involved. I would welcome the opportunity to schedule a meeting to discuss this proposal in greater detail and address any questions or concerns you may have.`,
      },
      friendly: {
        short: `${contextPrefix}Hi there! I wanted to chat about ${thoughts.toLowerCase()}. Hope we can make this happen!`,
        medium: `${contextPrefix}Hi! I hope you're having a great day. I wanted to reach out about ${thoughts.toLowerCase()}. I think this could be really exciting and would love to hear your thoughts on it. Let me know what you think!`,
        long: `${contextPrefix}Hi! I hope you're doing well and having a wonderful week. I wanted to reach out because I've been thinking about ${thoughts.toLowerCase()} and I'm really excited about the possibilities. I think this could be an amazing opportunity for all of us to collaborate and create something special. I'd love to hear your perspective and see if we can brainstorm some ideas together. Looking forward to your thoughts!`,
      },
      concise: {
        short: `${contextPrefix}${thoughts}.`,
        medium: `${contextPrefix}Quick update: ${thoughts.toLowerCase()}. Please let me know your thoughts.`,
        long: `${contextPrefix}I'm writing to inform you about ${thoughts.toLowerCase()}. This requires your attention and feedback. Please review and respond at your earliest convenience.`,
      },
    };

    return (
      toneTemplates[emailTone]?.[length] || toneTemplates.professional[length]
    );
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(generatedEmail);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };

  const regenerateEmail = () => {
    generateEmail();
  };

  const revertToPrevious = () => {
    if (previousVersions.length > 0) {
      const prevEmail = previousVersions[previousVersions.length - 1];
      setPreviousVersions((prev) => prev.slice(0, -1));
      setGeneratedEmail(prevEmail);
      setCurrentVersion(currentVersion - 1);
    }
  };

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height =
        textareaRef.current.scrollHeight + "px";
    }
  }, [rawThoughts]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-slate-200/50 sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-2 rounded-xl">
              <Mail className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent">
                AI Email Assistant
              </h1>
              <p className="text-slate-500 text-sm">
                Transform your thoughts into perfect emails
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-8">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Input Section */}
          <div className="space-y-6">
            <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 border border-slate-200/50 shadow-xl">
              <div className="flex items-center gap-2 mb-4">
                <Sparkles className="w-5 h-5 text-blue-600" />
                <h2 className="text-lg font-semibold text-slate-800">
                  What do you want to say?
                </h2>
              </div>

              <textarea
                ref={textareaRef}
                value={rawThoughts}
                onChange={(e) => setRawThoughts(e.target.value)}
                placeholder="Write your thoughts here... e.g., 'I need to follow up on the project deadline and ask for an extension because of the additional requirements'"
                className="w-full min-h-[120px] p-4 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none text-slate-700 placeholder-slate-400 bg-white/80"
                style={{ overflow: "hidden" }}
              />

              <div className="mt-4 flex items-center gap-2 text-sm text-slate-500">
                <span>{rawThoughts.length} characters</span>
                {rawThoughts.length > 0 && (
                  <span className="text-green-600">• Ready to generate</span>
                )}
              </div>
            </div>

            {/* Context Email Section */}
            <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 border border-slate-200/50 shadow-xl">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Mail className="w-5 h-5 text-slate-600" />
                  <h3 className="text-lg font-semibold text-slate-800">
                    Email Context
                  </h3>
                  <span className="text-sm text-slate-500">(Optional)</span>
                </div>
                <button
                  onClick={() => setShowContext(!showContext)}
                  className="flex items-center gap-1 text-sm text-blue-600 hover:text-blue-700 transition-colors"
                >
                  {showContext ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                  {showContext ? "Hide" : "Show"}
                </button>
              </div>

              {showContext && (
                <textarea
                  value={contextEmail}
                  onChange={(e) => setContextEmail(e.target.value)}
                  placeholder="Paste the email you're responding to here for better context..."
                  className="w-full h-32 p-4 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none text-slate-700 placeholder-slate-400 bg-white/80"
                />
              )}
            </div>

            {/* Settings Panel */}
            <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 border border-slate-200/50 shadow-xl">
              <div className="flex items-center gap-2 mb-6">
                <Settings className="w-5 h-5 text-slate-600" />
                <h3 className="text-lg font-semibold text-slate-800">
                  Email Settings
                </h3>
              </div>

              {/* Tone Selection */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-slate-700 mb-3">
                  Tone
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {tones.map((toneOption) => (
                    <button
                      key={toneOption.value}
                      onClick={() => setTone(toneOption.value)}
                      className={`p-3 rounded-xl border transition-all text-left ${
                        tone === toneOption.value
                          ? "bg-blue-600 text-white border-blue-600 shadow-lg"
                          : "bg-white/50 text-slate-700 border-slate-300 hover:border-blue-400 hover:bg-blue-50"
                      }`}
                    >
                      <div className="font-medium text-sm">
                        {toneOption.label}
                      </div>
                      <div className="text-xs opacity-75">
                        {toneOption.description}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Length Selection */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-slate-700 mb-3">
                  Length
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {lengths.map((lengthOption) => (
                    <button
                      key={lengthOption.value}
                      onClick={() => setEmailLength(lengthOption.value)}
                      className={`p-3 rounded-xl border transition-all text-center ${
                        emailLength === lengthOption.value
                          ? "bg-indigo-600 text-white border-indigo-600"
                          : "bg-white/50 text-slate-700 border-slate-300 hover:border-indigo-400"
                      }`}
                    >
                      <div className="font-medium text-sm">
                        {lengthOption.label}
                      </div>
                      <div className="text-xs opacity-75">
                        {lengthOption.description}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Additional Options */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-slate-700">
                    Include Subject Line
                  </span>
                  <button
                    onClick={() => setIncludeSubject(!includeSubject)}
                    className={`w-12 h-6 rounded-full transition-colors ${
                      includeSubject ? "bg-blue-600" : "bg-slate-300"
                    }`}
                  >
                    <div
                      className={`w-4 h-4 bg-white rounded-full transition-transform ${
                        includeSubject ? "translate-x-7" : "translate-x-1"
                      }`}
                    />
                  </button>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-slate-700">
                    Language
                  </span>
                  <select
                    value={language}
                    onChange={(e) => setLanguage(e.target.value)}
                    className="px-3 py-1 rounded-lg border border-slate-300 text-sm bg-white/80 focus:ring-2 focus:ring-blue-500"
                  >
                    {languages.map((lang) => (
                      <option key={lang.value} value={lang.value}>
                        {lang.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Generate Button */}
              <button
                onClick={generateEmail}
                disabled={!rawThoughts.trim() || isLoading}
                className="w-full mt-6 bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-4 px-6 rounded-xl font-semibold hover:from-blue-700 hover:to-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
              >
                {isLoading ? (
                  <>
                    <RefreshCw className="w-5 h-5 animate-spin" />
                    Generating Perfect Email...
                  </>
                ) : (
                  <>
                    <Zap className="w-5 h-5" />
                    Generate Email
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Output Section */}
          <div className="space-y-6">
            {generatedEmail && (
              <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 border border-slate-200/50 shadow-xl">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    <h3 className="text-lg font-semibold text-slate-800">
                      Generated Email
                    </h3>
                    {previousVersions.length > 0 && (
                      <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs">
                        v{currentVersion + 1}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    {previousVersions.length > 0 && (
                      <button
                        onClick={revertToPrevious}
                        className="p-2 text-slate-600 hover:text-slate-800 hover:bg-slate-100 rounded-lg transition-colors"
                        title="Revert to previous version"
                      >
                        <RefreshCw className="w-4 h-4" />
                      </button>
                    )}

                    <button
                      onClick={regenerateEmail}
                      className="p-2 text-blue-600 hover:text-blue-800 hover:bg-blue-100 rounded-lg transition-colors"
                      title="Regenerate email"
                    >
                      <Sparkles className="w-4 h-4" />
                    </button>

                    <button
                      onClick={copyToClipboard}
                      className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
                    >
                      {copied ? (
                        <>
                          <CheckCircle className="w-4 h-4" />
                          Copied!
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" />
                          Copy
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <div className="bg-slate-50/80 rounded-xl p-4 border border-slate-200 font-mono text-sm leading-relaxed whitespace-pre-wrap text-slate-800">
                  {generatedEmail}
                </div>

                {/* Email Stats */}
                <div className="mt-4 flex items-center gap-6 text-sm text-slate-500">
                  <span>Words: {generatedEmail.split(" ").length}</span>
                  <span>Characters: {generatedEmail.length}</span>
                  <span>
                    Tone: {tones.find((t) => t.value === tone)?.label}
                  </span>
                </div>
              </div>
            )}

            {/* Quick Tips */}
            <div className="bg-gradient-to-r from-blue-600/10 to-indigo-600/10 rounded-2xl p-6 border border-blue-200/50">
              <h3 className="text-lg font-semibold text-slate-800 mb-4 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-blue-600" />
                Pro Tips
              </h3>
              <div className="space-y-3 text-sm text-slate-600">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0" />
                  <p>
                    Be specific about your main goal or request in your thoughts
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0" />
                  <p>
                    Include context about your relationship with the recipient
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0" />
                  <p>
                    Mention any deadlines or urgency in your initial thoughts
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0" />
                  <p>Use the context field when replying to existing emails</p>
                </div>
              </div>
            </div>

            {/* Feature Highlights */}
            {!generatedEmail && (
              <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 border border-slate-200/50 shadow-xl">
                <h3 className="text-lg font-semibold text-slate-800 mb-4">
                  Features
                </h3>
                <div className="grid grid-cols-1 gap-4">
                  <div className="flex items-center gap-3 p-3 bg-blue-50/80 rounded-xl">
                    <div className="bg-blue-600 p-1 rounded-lg">
                      <Zap className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <div className="font-medium text-slate-800">
                        AI-Powered Generation
                      </div>
                      <div className="text-sm text-slate-600">
                        Advanced language model transforms your thoughts
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-3 bg-indigo-50/80 rounded-xl">
                    <div className="bg-indigo-600 p-1 rounded-lg">
                      <Settings className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <div className="font-medium text-slate-800">
                        Customizable Tone & Length
                      </div>
                      <div className="text-sm text-slate-600">
                        8 tones and 3 length options
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-3 bg-green-50/80 rounded-xl">
                    <div className="bg-green-600 p-1 rounded-lg">
                      <Copy className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <div className="font-medium text-slate-800">
                        One-Click Copy
                      </div>
                      <div className="text-sm text-slate-600">
                        Instant clipboard integration
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Loading Overlay */}
      {isLoading && (
        <div className="fixed inset-0 bg-black/20 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-8 shadow-2xl flex flex-col items-center gap-4">
            <div className="relative">
              <div className="w-16 h-16 border-4 border-blue-200 rounded-full animate-spin border-t-blue-600" />
              <Sparkles className="w-6 h-6 text-blue-600 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" />
            </div>
            <div className="text-center">
              <div className="font-semibold text-slate-800">
                Crafting your perfect email
              </div>
              <div className="text-sm text-slate-600">
                AI is analyzing tone and context...
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EmailAssistant;
