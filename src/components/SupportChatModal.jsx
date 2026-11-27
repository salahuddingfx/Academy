import { useEffect, useRef, useState } from 'react';
import { Bot, Mail, MessageSquare, Send, User } from 'lucide-react';
import Modal from './Modal';
import { useAuth } from '../context/AuthContext';

const QUICK_PROMPTS = [
  'How do I submit an assignment?',
  'How do I create a student account?',
  'Where can I see class 1–90 tasks?',
];

function getAutoReply(text) {
  const lower = text.toLowerCase();
  if (lower.includes('submit') || lower.includes('upload') || lower.includes('assignment')) {
    return 'To submit an assignment, log in, open Tasks or your Dashboard, click "Submit Work" on any task card, and upload your file.';
  }
  if (lower.includes('account') || lower.includes('signup') || lower.includes('register')) {
    return 'Click "Get Started" in the top navbar (or visit /signup) to create your free student account in seconds.';
  }
  if (lower.includes('task') || lower.includes('class')) {
    return 'All 90 classes of tasks are available on the Tasks page (/tasks) and your Student Dashboard once signed in.';
  }
  if (lower.includes('progress') || lower.includes('score')) {
    return 'Your progress is tracked automatically in your Dashboard under "My Progress" based on your completed submissions.';
  }
  return 'Thanks for messaging Web Dev Academy Global Support! Our team has logged your inquiry and will reply to your email/phone shortly.';
}

function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export default function SupportChatModal({ isOpen, onClose }) {
  const { currentUser } = useAuth();
  const [guestInfo, setGuestInfo] = useState(() => readJson('wda-support-guest', null));
  const [guestName, setGuestName] = useState('');
  const [guestContact, setGuestContact] = useState('');

  const activeSender = currentUser
    ? { name: currentUser.name, contact: currentUser.email || currentUser.phone }
    : guestInfo;

  const [messages, setMessages] = useState(() => {
    const saved = readJson('wda-support-messages', null);
    if (saved && saved.length > 0) return saved;
    return [
      {
        id: 1,
        sender: 'support',
        text: 'Welcome to Web Dev Academy Global Support! How can we help you today?',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
    ];
  });
  const [input, setInput] = useState('');
  const listRef = useRef(null);

  useEffect(() => {
    localStorage.setItem('wda-support-messages', JSON.stringify(messages));
  }, [messages]);

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, isOpen, activeSender]);

  function handleStartGuestChat(e) {
    e.preventDefault();
    const trimmedName = guestName.trim();
    const trimmedContact = guestContact.trim();
    if (!trimmedName || !trimmedContact) return;

    const info = { name: trimmedName, contact: trimmedContact };
    setGuestInfo(info);
    localStorage.setItem('wda-support-guest', JSON.stringify(info));

    setMessages((prev) => [
      ...prev,
      {
        id: Date.now(),
        sender: 'support',
        text: `Hi ${trimmedName}! We've connected you with support (${trimmedContact}). Ask us anything below.`,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
    ]);
  }

  function handleSwitchGuest() {
    setGuestInfo(null);
    localStorage.removeItem('wda-support-guest');
  }

  function sendMessage(textToSend) {
    const trimmed = textToSend.trim();
    if (!trimmed) return;

    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const userMsg = {
      id: Date.now(),
      sender: 'user',
      author: activeSender?.name || 'Guest',
      contact: activeSender?.contact || '',
      text: trimmed,
      time: now,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');

    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          sender: 'support',
          text: getAutoReply(trimmed),
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    }, 450);
  }

  function handleSubmit(e) {
    e.preventDefault();
    sendMessage(input);
  }

  return (
    <Modal isOpen={isOpen} title="Global Support Chat" onClose={onClose}>
      {!activeSender ? (
        <form onSubmit={handleStartGuestChat} className="space-y-4">
          <div className="rounded-xl glass-subtle p-4 text-sm text-stone-600">
            No account needed. Enter your name and email or phone number to start chatting with our
            support team.
          </div>

          <div>
            <label htmlFor="supportGuestName" className="block text-xs font-medium text-stone-600 mb-1">
              Your Name
            </label>
            <div className="relative">
              <User className="pointer-events-none z-10 absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-stone-500" />
              <input
                id="supportGuestName"
                type="text"
                required
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                placeholder="Enter your name"
                className="w-full rounded-xl glass-input pl-10 pr-3.5 py-2.5 text-sm"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="supportGuestContact"
              className="block text-xs font-medium text-stone-600 mb-1"
            >
              Email or Phone Number
            </label>
            <div className="relative">
              <Mail className="pointer-events-none z-10 absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-stone-500" />
              <input
                id="supportGuestContact"
                type="text"
                required
                value={guestContact}
                onChange={(e) => setGuestContact(e.target.value)}
                placeholder="you@example.com or +880..."
                className="w-full rounded-xl glass-input pl-10 pr-3.5 py-2.5 text-sm"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700 transition-colors cursor-pointer"
          >
            <MessageSquare className="h-4 w-4" />
            Start Support Chat
          </button>
        </form>
      ) : (
        <div className="flex flex-col gap-4">
          {/* Active Chatter Info */}
          <div className="flex items-center justify-between gap-2 rounded-xl glass-subtle px-3.5 py-2 text-xs text-stone-600">
            <span className="truncate">
              Chatting as <strong className="text-stone-900">{activeSender.name}</strong> (
              {activeSender.contact})
            </span>
            {!currentUser && (
              <button
                type="button"
                onClick={handleSwitchGuest}
                className="shrink-0 font-semibold text-emerald-700 hover:text-emerald-800 cursor-pointer"
              >
                Change
              </button>
            )}
          </div>

          {/* Quick Prompts */}
          <div className="flex flex-wrap gap-1.5">
            {QUICK_PROMPTS.map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => sendMessage(prompt)}
                className="rounded-lg glass-subtle px-2.5 py-1 text-xs font-medium text-emerald-700 hover:bg-emerald-50/80 transition-colors cursor-pointer"
              >
                {prompt}
              </button>
            ))}
          </div>

          {/* Messages */}
          <div
            ref={listRef}
            className="h-72 overflow-y-auto space-y-3 rounded-xl glass-subtle p-4"
          >
            {messages.map((msg) => {
              const isUser = msg.sender === 'user';
              return (
                <div
                  key={msg.id}
                  className={`flex items-end gap-2 ${isUser ? 'justify-end' : 'justify-start'}`}
                >
                  {!isUser && (
                    <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-white">
                      <Bot className="h-4 w-4" />
                    </div>
                  )}
                  <div
                    className={`max-w-[78%] rounded-2xl px-3.5 py-2.5 text-sm ${
                      isUser
                        ? 'bg-emerald-600 text-white rounded-br-sm'
                        : 'bg-white/85 border border-stone-200/80 text-stone-800 rounded-bl-sm'
                    }`}
                  >
                    <p className="leading-relaxed">{msg.text}</p>
                    <p
                      className={`mt-1 text-[10px] ${
                        isUser ? 'text-emerald-100 text-right' : 'text-stone-400'
                      }`}
                    >
                      {msg.time}
                    </p>
                  </div>
                  {isUser && (
                    <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-stone-200 bg-white text-stone-700">
                      <User className="h-4 w-4" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Input */}
          <form onSubmit={handleSubmit} className="flex items-center gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your message..."
              className="flex-1 rounded-xl glass-input px-3.5 py-2.5 text-sm"
            />
            <button
              type="submit"
              className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-emerald-600 px-4 text-sm font-semibold text-white hover:bg-emerald-700 transition-colors cursor-pointer"
            >
              <Send className="h-4 w-4" />
              Send
            </button>
          </form>
        </div>
      )}
    </Modal>
  );
}
