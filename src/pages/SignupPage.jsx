import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  AlertCircle,
  ArrowRight,
  AtSign,
  CheckCircle2,
  Eye,
  EyeOff,
  Lock,
  Mail,
  Phone,
  User,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { ProAuthPortal } from '../components/ui/pro-sign-in-animation';
import FloatingField from '../components/ui/FloatingField';

export default function SignupPage() {
  const { signup } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: '',
    username: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [status, setStatus] = useState(null);

  function updateField(key, value) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const res = await signup(form);
    if (!res.ok) {
      setStatus({ type: 'error', text: res.message });
      return;
    }
    setStatus({ type: 'success', text: 'Account created successfully! Redirecting to login...' });
    setTimeout(() => navigate('/login'), 900);
  }

  const inputClass = 'w-full rounded-xl glass-input pl-10 pr-3.5 py-2.5 text-sm';

  return (
    <ProAuthPortal
      title="Join the academy."
      subtitle="Start building real projects today."
      switchPrompt="Already have an account?"
      switchLabel="Sign in"
      switchTo="/login"
      hovering={hovering}
    >
      <form onSubmit={handleSubmit} className="space-y-3.5">
        {status && (
          <div
            className={`flex items-center gap-2 rounded-xl border px-3.5 py-2.5 text-xs font-medium backdrop-blur-md ${
              status.type === 'success'
                ? 'border-emerald-200 bg-emerald-50/80 text-emerald-700'
                : 'border-rose-200 bg-rose-50/80 text-rose-700'
            }`}
          >
            {status.type === 'success' ? (
              <CheckCircle2 className="h-4 w-4 shrink-0" />
            ) : (
              <AlertCircle className="h-4 w-4 shrink-0" />
            )}
            <span>{status.text}</span>
          </div>
        )}

        <FloatingField
          id="signupName"
          label="Full name"
          value={form.name}
          onChange={(e) => updateField('name', e.target.value)}
          required
          icon={User}
        />

        <FloatingField
          id="signupUsername"
          label="Choose a unique username"
          value={form.username}
          onChange={(e) => updateField('username', e.target.value)}
          required
          icon={AtSign}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <FloatingField
            id="signupEmail"
            label="Email address"
            type="email"
            value={form.email}
            onChange={(e) => updateField('email', e.target.value)}
            required
            icon={Mail}
          />
          <FloatingField
            id="signupPhone"
            label="Phone number"
            type="tel"
            value={form.phone}
            onChange={(e) => updateField('phone', e.target.value)}
            required
            icon={Phone}
          />
        </div>

        <FloatingField
          id="signupPassword"
          label="Password (min. 6 characters)"
          type={showPassword ? 'text' : 'password'}
          value={form.password}
          onChange={(e) => updateField('password', e.target.value)}
          required
          icon={Lock}
          rightElement={
            <button
              type="button"
              onClick={() => setShowPassword((p) => !p)}
              aria-label="Toggle password visibility"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-700 cursor-pointer"
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          }
        />

        <FloatingField
          id="confirmPassword"
          label="Confirm password"
          type={showConfirm ? 'text' : 'password'}
          value={form.confirmPassword}
          onChange={(e) => updateField('confirmPassword', e.target.value)}
          required
          icon={Lock}
          rightElement={
            <button
              type="button"
              onClick={() => setShowConfirm((p) => !p)}
              aria-label="Toggle confirm password visibility"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-700 cursor-pointer"
            >
              {showConfirm ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          }
        />

        <button
          type="submit"
          onPointerEnter={() => setHovering(true)}
          onPointerLeave={() => setHovering(false)}
          className="wda-primary w-full inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 py-3 text-sm font-semibold text-white hover:bg-emerald-700 transition-colors shadow-sm cursor-pointer mt-1"
        >
          <span>Create account</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </form>
    </ProAuthPortal>
  );
}
