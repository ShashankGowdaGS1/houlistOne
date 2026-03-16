import { useState, useRef, useEffect } from "react";
import { FaPaperPlane, FaTimes } from "react-icons/fa";
import chatbotAvatar from "../../assets/images/resource/chatbot.avif";

import { chatbotOptions, chatbotKnowledge } from "../../data/chatbotData";
import ConsultationPopup from "../ui/ConsultationPopup";

export default function Chatbot() {

  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [showOptions, setShowOptions] = useState(true);
  const [showIntro, setShowIntro] = useState(true);
  const [consultationOpen, setConsultationOpen] = useState(false);

  const messagesEndRef = useRef(null);

  const [messages, setMessages] = useState([
    {
      from: "bot",
      text: "👋 Welcome to HPP! I'm your AI real estate assistant. How can I help you today?"
    }
  ]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  useEffect(() => {
    const timer = setTimeout(() => setShowIntro(false), 8000);
    return () => clearTimeout(timer);
  }, []);

  const findAnswer = (text) => {

    const lower = text.toLowerCase();

    const match = chatbotKnowledge.find((item) =>
      lower.includes(item.question)
    );

    if (match) {

      if (match.question === "book consultation") {
        setConsultationOpen(true);
      }

      return match.answer;
    }

    return "🤖 I’m not sure about that yet. Please select one of the options below.";
  };

  const sendMessage = (text) => {

    if (!text.trim()) return;

    const userMessage = { from: "user", text };

    setMessages(prev => [...prev, userMessage]);
    setTyping(true);
    setInput("");

    setTimeout(() => {

      const answer = findAnswer(text);

      setMessages(prev => [...prev, { from: "bot", text: answer }]);

      setTyping(false);
      setShowOptions(true);

    }, 800);
  };

  return (
    <>
      {showIntro && !open && (
        <div className="fixed bottom-24 right-8 bg-white shadow-lg px-4 py-2 rounded-lg text-sm z-50 animate-bounce">
          Need help finding a property?
        </div>
      )}

      {/* Floating Button */}

      <div className="fixed bottom-8 right-8 z-50">

        <button
          onClick={() => {
            setOpen(!open);
            setShowIntro(false);
          }}
          className="flex items-center gap-3 bg-primary text-white px-4 py-3 rounded-full shadow-lg hover:bg-secondary transition"
        >

          <img
            src={chatbotAvatar}
            alt="assistant"
            className="w-8 h-8 rounded-full object-cover"
          />

          {!open && (
            <span className="text-sm font-medium animate-pulse">
              Ask HPP
            </span>
          )}

          {open && <FaTimes />}

        </button>

      </div>

      {/* Chat Window */}

      {open && (

        <div className="fixed bottom-24 right-8 w-[360px] max-h-[85vh] bg-white shadow-2xl rounded-xl overflow-hidden z-50 flex flex-col">

          {/* Header */}

          <div className="bg-gradient-to-r from-primary to-secondary text-white p-4 flex items-center gap-3">

            <img
              src={chatbotAvatar}
              alt="assistant"
              className="w-8 h-8 rounded-full object-cover"
            />

            <div>
              <div className="font-semibold">HPP Assistant</div>
              <div className="text-xs opacity-80">AI Real Estate Guide</div>
            </div>

          </div>

          {/* Messages */}

          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50">

            {messages.map((msg, i) => (

              <div
                key={i}
                className={`flex items-start gap-2 ${
                  msg.from === "user" ? "justify-end" : "justify-start"
                }`}
              >

                {msg.from === "bot" && (
                  <img
                    src={chatbotAvatar}
                    className="w-6 h-6 rounded-full object-cover"
                  />
                )}

                <div
                  className={`px-3 py-2 rounded-lg text-sm max-w-[75%]
                  ${
                    msg.from === "user"
                      ? "bg-primary text-white"
                      : "bg-white border shadow-sm"
                  }`}
                >
                  {msg.text}
                </div>

              </div>

            ))}

            {typing && (
              <div className="flex items-center gap-2">
                <img src={chatbotAvatar} className="w-6 h-6 rounded-full" />
                <div className="bg-white border px-3 py-2 rounded-lg text-sm">
                  typing...
                </div>
              </div>
            )}

            <div ref={messagesEndRef}></div>

          </div>

          {/* Options */}

          {showOptions && (

            <div className="p-4 border-t space-y-2">

              <div className="text-sm font-medium text-gray-600">
                How can I help you today?
              </div>

              {chatbotOptions.map((option, i) => (

                <button
                  key={i}
                  onClick={() => sendMessage(option)}
                  className="w-full text-left border border-primary px-3 py-2 rounded-lg text-sm hover:bg-primary hover:text-white transition"
                >
                  {option}
                </button>

              ))}

            </div>

          )}

          {/* Input */}

          <div className="flex border-t">

            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask a question..."
              className="flex-1 px-3 py-2 text-sm outline-none"
            />

            <button
              onClick={() => sendMessage(input)}
              className="px-4 text-primary"
            >
              <FaPaperPlane />
            </button>

          </div>

        </div>

      )}

      {/* Consultation Popup */}

      <ConsultationPopup
        forceOpen={consultationOpen}
        onClose={() => setConsultationOpen(false)}
      />

    </>
  );
}