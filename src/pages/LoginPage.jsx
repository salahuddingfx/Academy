import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Eye,
  EyeOff,
  KeyRound,
  Link2,
  Lock,
  Mail,
  ShieldCheck,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { ProAuthPortal } from '../components/ui/pro-sign-in-animation';
import FloatingField from '../components/ui/FloatingField';

const RESEND_COOLDOWN = 40;

export default function LoginPage() {
  const { login, requestPasswordReset, verifyPasswordOtp, verifyResetToken, resetPassword } =
    useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [emailOrUsername, setEmailOrUsername] = useState(
    () => localStorage.getItem('wda-remember-email') || ''
  );
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(
    () => Boolean(localStorage.getItem('wda-remember-email'))
  );
  const [showPassword, setShowPassword] = useState(false);

  // Forgot Password flow: 'identify' -> 'otp' | 'link-sent' -> 'reset'
  const [forgotMode, setForgotMode] = useState(false);
  const [recoveryMethod, setRecoveryMethod] = useState('otp');
  const [resetStep, setResetStep] = useState('identify');
  const [resetEmail, setResetEmail] = useState('');
  const [otpCode, setOtpCode] = useState('');
  const [resendSeconds, setResendSeconds] = useState(0);
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmNewPassword, setShowConfirmNewPassword] = useState(false);

  const [hovering, setHovering] = useState(false);
  const [status, setStatus] = useState(null);

  useEffect(() => {
    const token = searchParams.get('resetToken');
    if (token) {
      Promise.resolve(verifyResetToken(token)).then((check) => {
        if (check?.ok) {
          setForgotMode(true);
          setRecoveryMethod('link');
          setResetEmail(check.email);
          setResetStep('reset');
          setStatus({ type: 'success', text: 'Reset link verified! Set your new password.' });
        }
      });
    }
  }, [searchParams, verifyResetToken]);

  useEffect(() => {
    if (resendSeconds <= 0) return undefined;
    const timer = setInterval(() => {
      setResendSeconds((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [resendSeconds]);

  async function handleSubmit(e) {
    e.preventDefault();
    const res = await login(emailOrUsername, password);
    if (!res.ok) {
      setStatus({ type: 'error', text: res.message });
      return;
    }

    if (rememberMe) {
      localStorage.setItem('wda-remember-email', emailOrUsername.trim());
    } else {
      localStorage.removeItem('wda-remember-email');
    }

    setStatus({ type: 'success', text: 'Login successful! Redirecting...' });
    const next = searchParams.get('next');
    const roleDefault =
      res.user?.role === 'admin'
        ? '/admin'
        : res.user?.role === 'instructor'
        ? '/staff/submissions'
        : res.user?.role === 'moderator'
        ? '/staff/moderation'
        : '/dashboard';
    const target =
      next && (next.startsWith('/dashboard') || next.startsWith('/admin') || next.startsWith('/staff') || next === '/tasks')
        ? next
        : roleDefault;
    setTimeout(() => navigate(target), 500);
  }

  async function handleSendRecovery(e) {
    e?.preventDefault();
    const res = await requestPasswordReset(resetEmail, recoveryMethod);
    if (!res.ok) {
      setStatus({ type: 'error', text: res.message });
      return;
    }
    setResendSeconds(RESEND_COOLDOWN);
    setStatus({ type: 'success', text: res.message });
    setResetStep(recoveryMethod === 'link' ? 'link-sent' : 'otp');
  }

  async function handleVerifyOtp(e) {
    e.preventDefault();
    const res = await verifyPasswordOtp(otpCode, resetEmail);
    if (!res.ok) {
      setStatus({ type: 'error', text: res.message });
      return;
    }
    setStatus({ type: 'success', text: res.message });
    setResetStep('reset');
  }

  async function handleResetPassword(e) {
    e.preventDefault();
    if (newPassword !== confirmNewPassword) {
      setStatus({ type: 'error', text: 'Passwords do not match.' });
      return;
    }
    const res = await resetPassword(resetEmail, newPassword);
    if (!res.ok) {
      setStatus({ type: 'error', text: res.message });
      return;
    }
    setStatus({ type: 'success', text: res.message });
    setEmailOrUsername(resetEmail.trim());
    setPassword('');
    setTimeout(() => {
      setForgotMode(false);
      setResetStep('identify');
      setOtpCode('');
      setResendSeconds(0);
      setNewPassword('');
      setConfirmNewPassword('');
    }, 1000);
  }

  function handleSocialNotice(provider) {
    setStatus({
      type: 'error',
      text: `${provider} SSO is disabled in local demo mode. Please sign in with your account.`,
    });
  }

  return (
    <ProAuthPortal
      title={forgotMode ? 'Reset password.' : 'Welcome back.'}
      subtitle={forgotMode ? 'Set a new password for your account.' : 'Your next chapter awaits.'}
      switchPrompt="New to Web Dev Academy?"
      switchLabel="Create account"
      switchTo="/signup"
      hovering={hovering}
    >
      {forgotMode ? (
        <form
          onSubmit={
            resetStep === 'identify'
              ? handleSendRecovery
              : resetStep === 'otp'
              ? handleVerifyOtp
              : resetStep === 'link-sent'
              ? (e) => {
                  e.preventDefault();
                  handleSendRecovery();
                }
              : handleResetPassword
          }
          className="space-y-4"
        >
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

          {resetStep === 'identify' && (
            <>
              <FloatingField
                id="resetEmailOrUsername"
                label="Email address or username"
                value={resetEmail}
                onChange={(e) => setResetEmail(e.target.value)}
                required
                icon={Mail}
              />

              <div className="space-y-1.5">
                <p className="text-[11px] font-medium text-stone-500">
                  Choose recovery method:
                </p>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setRecoveryMethod('otp')}
                    className={`flex items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-xs font-semibold transition-colors cursor-pointer ${
                      recoveryMethod === 'otp'
                        ? 'bg-emerald-600 text-white shadow-sm'
                        : 'glass-subtle text-stone-700 hover:bg-white/80'
                    }`}
                  >
                    <ShieldCheck className="h-4 w-4" />
                    Email OTP
                  </button>
                  <button
                    type="button"
                    onClick={() => setRecoveryMethod('link')}
                    className={`flex items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-xs font-semibold transition-colors cursor-pointer ${
                      recoveryMethod === 'link'
                        ? 'bg-emerald-600 text-white shadow-sm'
                        : 'glass-subtle text-stone-700 hover:bg-white/80'
                    }`}
                  >
                    <Link2 className="h-4 w-4" />
                    Reset Link
                  </button>
                </div>
              </div>
            </>
          )}

          {resetStep === 'otp' && (
            <FloatingField
              id="resetOtpCode"
              label="Enter 6-digit OTP"
              value={otpCode}
              onChange={(e) => setOtpCode(e.target.value)}
              required
              icon={ShieldCheck}
            />
          )}

          {resetStep === 'link-sent' && (
            <div className="rounded-xl glass-subtle p-4 text-xs text-stone-600 space-y-1.5">
              <p className="font-semibold text-stone-800">Check your email inbox</p>
              <p>
                Open the password reset link sent to your email address to proceed to setting a new password.
              </p>
            </div>
          )}

          {resetStep === 'reset' && (
            <>
              <FloatingField
                id="resetNewPassword"
                label="New password (min 6 chars)"
                type={showNewPassword ? 'text' : 'password'}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                required
                icon={KeyRound}
                rightElement={
                  <button
                    type="button"
                    onClick={() => setShowNewPassword((p) => !p)}
                    aria-label="Toggle new password visibility"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-700 cursor-pointer"
                  >
                    {showNewPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                }
              />

              <FloatingField
                id="resetConfirmPassword"
                label="Confirm new password"
                type={showConfirmNewPassword ? 'text' : 'password'}
                value={confirmNewPassword}
                onChange={(e) => setConfirmNewPassword(e.target.value)}
                required
                icon={Lock}
                rightElement={
                  <button
                    type="button"
                    onClick={() => setShowConfirmNewPassword((p) => !p)}
                    aria-label="Toggle confirm password visibility"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-700 cursor-pointer"
                  >
                    {showConfirmNewPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                }
              />
            </>
          )}

          <button
            type="submit"
            disabled={resetStep === 'link-sent' && resendSeconds > 0}
            onPointerEnter={() => setHovering(true)}
            onPointerLeave={() => setHovering(false)}
            className="wda-primary w-full inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 py-3 text-sm font-semibold text-white hover:bg-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow-sm cursor-pointer"
          >
            <span>
              {resetStep === 'identify'
                ? recoveryMethod === 'link'
                  ? 'Send Reset Link'
                  : 'Send OTP'
                : resetStep === 'otp'
                ? 'Verify OTP'
                : resetStep === 'link-sent'
                ? resendSeconds > 0
                  ? `Resend Link in ${resendSeconds}s`
                  : 'Resend Reset Link'
                : 'Update Password'}
            </span>
            <ArrowRight className="h-4 w-4" />
          </button>

          <div className="flex items-center justify-between pt-1">
            <button
              type="button"
              onClick={() => {
                setForgotMode(false);
                setResetStep('identify');
                setOtpCode('');
                setResendSeconds(0);
                setStatus(null);
              }}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-500 hover:text-emerald-700 cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Sign in
            </button>

            {resetStep === 'otp' && (
              <button
                type="button"
                disabled={resendSeconds > 0}
                onClick={handleSendRecovery}
                className="text-xs font-semibold text-emerald-600 hover:text-emerald-700 disabled:text-stone-400 disabled:cursor-not-allowed cursor-pointer"
              >
                {resendSeconds > 0 ? `Resend OTP in ${resendSeconds}s` : 'Resend OTP'}
              </button>
            )}
          </div>
        </form>
      ) : (
      <form onSubmit={handleSubmit} className="space-y-4">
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
          id="loginEmailOrUsername"
          label="Email address or username"
          value={emailOrUsername}
          onChange={(e) => setEmailOrUsername(e.target.value)}
          required
          icon={Mail}
        />

        <FloatingField
          id="loginPassword"
          label="Password"
          type={showPassword ? 'text' : 'password'}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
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

        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            role="checkbox"
            aria-checked={rememberMe}
            onClick={() => setRememberMe((r) => !r)}
            className="inline-flex items-center gap-2.5 text-xs font-medium text-stone-600 cursor-pointer select-none focus:outline-none group"
          >
            <span
              className={`flex h-4 w-4 items-center justify-center rounded-md border transition-all duration-150 ${
                rememberMe
                  ? 'border-emerald-600 bg-emerald-600 text-white shadow-xs'
                  : 'border-stone-400/70 bg-transparent group-hover:border-emerald-500'
              }`}
            >
              {rememberMe && <Check className="h-3 w-3 stroke-[3]" />}
            </span>
            <span className="group-hover:text-stone-900 transition-colors">Remember me</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setResetEmail(emailOrUsername);
              setResetStep('identify');
              setOtpCode('');
              setResendSeconds(0);
              setStatus(null);
              setForgotMode(true);
            }}
            className="text-xs font-medium text-stone-500 hover:text-emerald-700 cursor-pointer"
          >
            Forgot password?
          </button>
        </div>

        <button
          type="submit"
          onPointerEnter={() => setHovering(true)}
          onPointerLeave={() => setHovering(false)}
          className="wda-primary w-full inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 py-3 text-sm font-semibold text-white hover:bg-emerald-700 transition-colors shadow-sm cursor-pointer"
        >
          <span>Sign in</span>
          <ArrowRight className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-3 py-1 text-xs text-stone-400">
          <span className="h-px flex-1 bg-stone-200/80" />
          <span>or</span>
          <span className="h-px flex-1 bg-stone-200/80" />
        </div>

        <div className="space-y-2.5">
          <button
            type="button"
            onClick={() => handleSocialNotice('Google')}
            className="w-full inline-flex items-center justify-center gap-2.5 rounded-xl glass-subtle py-2.5 text-sm font-medium text-stone-700 hover:bg-white/85 transition-colors cursor-pointer"
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="#4285F4"
                d="M21.6 12.2c0-.7-.1-1.4-.2-2H12v3.9h5.4a4.6 4.6 0 0 1-2 3v2.6h3.3c1.9-1.8 2.9-4.4 2.9-7.5Z"
              />
              <path
                fill="#34A853"
                d="M12 22c2.7 0 5-.9 6.7-2.4l-3.3-2.6c-.9.6-2.1 1-3.4 1a5.9 5.9 0 0 1-5.5-4.1H3.1v2.7A10 10 0 0 0 12 22Z"
              />
              <path
                fill="#FBBC05"
                d="M6.5 13.9a6 6 0 0 1 0-3.8V7.4H3.1a10 10 0 0 0 0 9.2l3.4-2.7Z"
              />
              <path
                fill="#EA4335"
                d="M12 6c1.5 0 2.8.5 3.9 1.5l2.9-2.9A9.8 9.8 0 0 0 3.1 7.4l3.4 2.7A5.9 5.9 0 0 1 12 6Z"
              />
            </svg>
            Continue with Google
          </button>

          <button
            type="button"
            onClick={() => handleSocialNotice('Facebook')}
            className="w-full inline-flex items-center justify-center gap-2.5 rounded-xl glass-subtle py-2.5 text-sm font-medium text-stone-700 hover:bg-white/85 transition-colors cursor-pointer"
          >
            <svg className="h-4 w-4" viewBox="0 0 512 512" aria-hidden="true">
              <path
                fill="#1877F2"
                d="M504 256C504 119 393 8 256 8S8 119 8 256c0 123.78 90.69 226.38 209.25 245V327.69h-63V256h63v-54.64c0-62.15 37-96.48 93.67-96.48 27.14 0 55.52 4.84 55.52 4.84v61h-31.28c-30.8 0-40.41 19.12-40.41 38.73V256h68.78l-11 71.69h-57.78V501C413.31 482.38 504 379.78 504 256z"
              />
            </svg>
            Continue with Facebook
          </button>
        </div>
      </form>
      )}
    </ProAuthPortal>
  );
}
