import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Eye,
  EyeOff,
  Lock,
  Mail,
  Phone,
  Sparkles,
  User,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import GoldParticles from '@/components/common/GoldParticles';

const LUXURY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface AuthPageProps {
  initialMode: 'login' | 'signup';
}

export default function AuthPage({ initialMode }: AuthPageProps) {
  const navigate = useNavigate();
  const { signIn, signUp } = useAuth();

  const isLogin = initialMode === 'login';

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [resetSent, setResetSent] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email.trim() || !password.trim()) {
      setError('Please enter your email address and password.');
      return;
    }

    if (!isLogin) {
      if (!name.trim()) {
        setError('Please enter your full name.');
        return;
      }
      if (password.length < 6) {
        setError('Password must be at least 6 characters long.');
        return;
      }
      if (password !== confirmPassword) {
        setError('Passwords do not match. Please check and try again.');
        return;
      }

      const result = signUp({ name, email, phone, password });
      if (!result.ok) {
        setError(result.error ?? 'Could not create account.');
        return;
      }
      navigate('/');
      return;
    }

    const result = signIn(email, password);
    if (!result.ok) {
      setError(result.error ?? 'Invalid email or password.');
      return;
    }

    // Automatically route based on credentials: Admin -> /admin, Customer -> /
    navigate(result.role === 'admin' ? '/admin' : '/');
  };

  const handleForgotPassword = () => {
    if (!email.trim()) {
      setError('Enter your email address above first to receive a reset link.');
      return;
    }
    setError('');
    setResetSent(true);
  };

  const inputClass =
    'w-full rounded-lg bg-[#1A1A1E] border border-white/[0.16] focus:border-[#E8C57B] focus:ring-1 focus:ring-[#E8C57B]/35 pl-10 pr-4 py-3 text-[14px] text-[#FAF7F2] placeholder:text-[#8E877D] outline-none transition-colors';

  return (
    <section className="relative min-h-screen overflow-hidden bg-transparent text-[#FAF7F2] flex items-center justify-center pt-36 pb-20 px-6">
      {/* Live-Changing Animated Studio Background for Login & Sign Up */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <motion.div
          animate={{
            x: ['-12%', '16%', '-8%', '-12%'],
            y: ['-8%', '10%', '-4%', '-8%'],
            scale: [1, 1.2, 0.94, 1],
            opacity: [0.45, 0.8, 0.52, 0.45],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-[10%] left-[8%] h-[540px] w-[55vw] rounded-full blur-[125px] will-change-transform"
          style={{
            background:
              'radial-gradient(circle, rgba(232, 190, 110, 0.34) 0%, rgba(164, 102, 40, 0.14) 50%, transparent 74%)',
          }}
        />
        <motion.div
          animate={{
            x: ['12%', '-16%', '6%', '12%'],
            y: ['10%', '-12%', '6%', '10%'],
            scale: [1.06, 0.9, 1.18, 1.06],
            opacity: [0.4, 0.75, 0.48, 0.4],
          }}
          transition={{ duration: 19, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -bottom-[12%] right-[6%] h-[580px] w-[58vw] rounded-full blur-[130px] will-change-transform"
          style={{
            background:
              'radial-gradient(circle, rgba(186, 112, 52, 0.32) 0%, rgba(114, 52, 34, 0.14) 52%, transparent 74%)',
          }}
        />
        <motion.div
          animate={{
            x: ['-24%', '24%', '-24%'],
            opacity: [0.16, 0.34, 0.16],
          }}
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute inset-0 rotate-[-12deg] blur-[100px] will-change-transform"
          style={{
            background:
              'linear-gradient(90deg, transparent 22%, rgba(232, 197, 123, 0.2) 50%, transparent 78%)',
          }}
        />
        <GoldParticles count={28} />
      </div>

      <div className="relative z-10 w-full max-w-[980px]">
        {/* Back to Home Link */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.18em] uppercase text-[#B5AEA4] hover:text-[#E8C57B] transition-colors mb-6"
        >
          <ArrowLeft className="w-3.5 h-3.5" strokeWidth={1.8} />
          Back to Home Page
        </Link>

        {/* Split Editorial Luxury Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: LUXURY_EASE }}
          className="grid grid-cols-1 lg:grid-cols-[0.95fr_1.05fr] overflow-hidden rounded-2xl bg-[#111114]/75 backdrop-blur-2xl border border-white/[0.16] shadow-[0_28px_80px_rgba(0,0,0,0.75)]"
        >
          {/* Left Column: Luxury Bottle Visual & Live Studio Glow */}
          <div className="relative hidden lg:flex flex-col justify-between overflow-hidden bg-[#0A090B]/70 p-10 border-r border-white/[0.1]">
            <motion.div
              aria-hidden="true"
              animate={{
                scale: [0.95, 1.12, 0.95],
                opacity: [0.55, 0.95, 0.55],
              }}
              transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'radial-gradient(circle at 50% 48%, rgba(232, 197, 123, 0.28) 0%, rgba(160, 96, 38, 0.1) 42%, transparent 72%)',
              }}
            />

            <div className="relative z-10">
              <span className="font-serif text-[22px] font-medium tracking-[0.28em] uppercase text-[#FAF7F2]">
                VELORIS
              </span>
              <span className="block mt-1 text-[9px] font-medium tracking-[0.34em] uppercase text-[#E8C57B]">
                Colombo · Sri Lanka
              </span>
            </div>

            <div className="relative z-10 my-6 flex items-center justify-center">
              <motion.img
                key={isLogin ? 'login-bottle' : 'signup-bottle'}
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  y: [0, -7, 0],
                }}
                transition={{
                  opacity: { duration: 0.75, ease: LUXURY_EASE },
                  scale: { duration: 0.75, ease: LUXURY_EASE },
                  y: { duration: 5.5, repeat: Infinity, ease: 'easeInOut' },
                }}
                src={
                  isLogin
                    ? '/images/hero-bottle.jpg'
                    : '/images/rose-dobsidienne.jpg'
                }
                alt="VELORIS luxury perfume bottle"
                style={{
                  WebkitMaskImage:
                    'radial-gradient(ellipse 36% 68% at 50% 50%, #000 46%, transparent 82%)',
                  maskImage:
                    'radial-gradient(ellipse 36% 68% at 50% 50%, #000 46%, transparent 82%)',
                }}
                className="h-64 w-auto object-contain select-none will-change-transform"
              />
            </div>

            <div className="relative z-10">
              <p className="font-serif text-[21px] italic font-light leading-snug text-[#FAF7F2]">
                &ldquo;A signature scent is an unspoken memory worn on the
                skin.&rdquo;
              </p>

              <ul className="mt-5 space-y-2 text-[12px] text-[#C9C3B9]">
                <li className="flex items-center gap-2">
                  <Sparkles className="w-3.5 h-3.5 text-[#E8C57B] shrink-0" />
                  Free 2ml sample vial with every bottle
                </li>
                <li className="flex items-center gap-2">
                  <Sparkles className="w-3.5 h-3.5 text-[#E8C57B] shrink-0" />
                  Free island-wide delivery &amp; order tracking
                </li>
                <li className="flex items-center gap-2">
                  <Sparkles className="w-3.5 h-3.5 text-[#E8C57B] shrink-0" />
                  Save your favourite fragrances &amp; delivery address
                </li>
              </ul>
            </div>
          </div>

          {/* Right Column: Clean Login / Sign Up Form */}
          <div className="p-7 sm:p-10 flex flex-col justify-center">
            {/* Top Mode Switch Tabs */}
            <div className="grid grid-cols-2 rounded-full bg-[#1B1B1F] p-1 border border-white/[0.1] mb-7">
              <Link
                to="/login"
                onClick={() => setError('')}
                className={`rounded-full py-2.5 text-center text-[11px] font-semibold tracking-[0.18em] uppercase transition-all ${
                  isLogin
                    ? 'bg-[#E8C57B] text-[#0D0C0B] shadow-xs'
                    : 'text-[#B5AEA4] hover:text-[#FAF7F2]'
                }`}
              >
                Login
              </Link>
              <Link
                to="/signup"
                onClick={() => setError('')}
                className={`rounded-full py-2.5 text-center text-[11px] font-semibold tracking-[0.18em] uppercase transition-all ${
                  !isLogin
                    ? 'bg-[#E8C57B] text-[#0D0C0B] shadow-xs'
                    : 'text-[#B5AEA4] hover:text-[#FAF7F2]'
                }`}
              >
                Sign Up
              </Link>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={initialMode}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25, ease: LUXURY_EASE }}
              >
                <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#E8C57B]">
                  {isLogin ? 'Welcome Back' : 'New Client Registration'}
                </p>
                <h1 className="mt-1.5 font-serif text-[32px] sm:text-[36px] font-light text-[#FAF7F2] leading-tight">
                  {isLogin ? 'Sign In to VELORIS' : 'Create Your Account'}
                </h1>
                <p className="mt-1.5 text-[13px] text-[#B5AEA4]">
                  {isLogin
                    ? 'Enter your email and password to continue.'
                    : 'Join VELORIS Colombo for seamless shopping across Sri Lanka.'}
                </p>

                {error && (
                  <div className="mt-5 rounded-lg bg-red-500/12 border border-red-400/40 px-4 py-3 text-[13px] text-red-200">
                    {error}
                  </div>
                )}

                {resetSent && isLogin && (
                  <div className="mt-5 rounded-lg bg-[#1D1812] border border-[#E8C57B]/50 px-4 py-3 flex items-center gap-2.5 text-[13px] text-[#E8C57B]">
                    <Check className="w-4 h-4 shrink-0" />
                    Password reset link sent to {email}.
                  </div>
                )}

                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  {!isLogin && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="auth-fullname"
                          className="block text-[11px] font-medium tracking-[0.16em] uppercase text-[#B5AEA4] mb-1.5"
                        >
                          Full Name *
                        </label>
                        <div className="relative">
                          <User
                            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8E877D]"
                            strokeWidth={1.7}
                          />
                          <input
                            id="auth-fullname"
                            type="text"
                            required
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Kasun Perera"
                            className={inputClass}
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="auth-mobile"
                          className="block text-[11px] font-medium tracking-[0.16em] uppercase text-[#B5AEA4] mb-1.5"
                        >
                          Mobile (+94)
                        </label>
                        <div className="relative">
                          <Phone
                            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8E877D]"
                            strokeWidth={1.7}
                          />
                          <input
                            id="auth-mobile"
                            type="tel"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="+94 77 123 4567"
                            className={inputClass}
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  <div>
                    <label
                      htmlFor="auth-email-input"
                      className="block text-[11px] font-medium tracking-[0.16em] uppercase text-[#B5AEA4] mb-1.5"
                    >
                      Email Address *
                    </label>
                    <div className="relative">
                      <Mail
                        className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8E877D]"
                        strokeWidth={1.7}
                      />
                      <input
                        id="auth-email-input"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label
                        htmlFor="auth-password-input"
                        className="block text-[11px] font-medium tracking-[0.16em] uppercase text-[#B5AEA4]"
                      >
                        Password *
                      </label>
                      {isLogin && (
                        <button
                          type="button"
                          onClick={handleForgotPassword}
                          className="text-[11px] text-[#E8C57B] hover:text-[#F3D797] transition-colors cursor-pointer"
                        >
                          Forgot password?
                        </button>
                      )}
                    </div>
                    <div className="relative">
                      <Lock
                        className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8E877D]"
                        strokeWidth={1.7}
                      />
                      <input
                        id="auth-password-input"
                        type={showPassword ? 'text' : 'password'}
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder={
                          isLogin ? 'Enter your password' : 'Minimum 6 characters'
                        }
                        className={`${inputClass} pr-11`}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((prev) => !prev)}
                        aria-label={
                          showPassword ? 'Hide password' : 'Show password'
                        }
                        className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#A39C92] hover:text-[#FAF7F2] transition-colors cursor-pointer"
                      >
                        {showPassword ? (
                          <EyeOff className="w-4 h-4" strokeWidth={1.7} />
                        ) : (
                          <Eye className="w-4 h-4" strokeWidth={1.7} />
                        )}
                      </button>
                    </div>
                  </div>

                  {!isLogin && (
                    <div>
                      <label
                        htmlFor="auth-confirm-input"
                        className="block text-[11px] font-medium tracking-[0.16em] uppercase text-[#B5AEA4] mb-1.5"
                      >
                        Confirm Password *
                      </label>
                      <div className="relative">
                        <Lock
                          className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8E877D]"
                          strokeWidth={1.7}
                        />
                        <input
                          id="auth-confirm-input"
                          type={showPassword ? 'text' : 'password'}
                          required
                          value={confirmPassword}
                          onChange={(e) => setConfirmPassword(e.target.value)}
                          placeholder="Re-enter your password"
                          className={inputClass}
                        />
                      </div>
                    </div>
                  )}

                  {isLogin && (
                    <label className="flex items-center gap-2.5 pt-1 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={rememberMe}
                        onChange={(e) => setRememberMe(e.target.checked)}
                        className="h-4 w-4 rounded border-white/20 accent-[#E8C57B]"
                      />
                      <span className="text-[12px] text-[#C9C3B9]">
                        Keep me signed in on this device
                      </span>
                    </label>
                  )}

                  <button
                    type="submit"
                    className="mt-2 w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#E8C57B] hover:bg-[#F3D797] active:scale-[0.99] py-3.5 text-[11px] font-semibold tracking-[0.2em] uppercase text-[#0D0C0B] transition-all cursor-pointer shadow-[0_10px_30px_rgba(232,197,123,0.28)]"
                  >
                    {isLogin ? 'Login to VELORIS' : 'Create Account'}
                    <ArrowRight className="w-3.5 h-3.5" strokeWidth={2} />
                  </button>
                </form>

                <p className="mt-6 text-center text-[13px] text-[#B5AEA4]">
                  {isLogin ? (
                    <>
                      Don&apos;t have an account yet?{' '}
                      <Link
                        to="/signup"
                        className="font-medium text-[#E8C57B] hover:text-[#F3D797] underline underline-offset-4"
                      >
                        Sign up free
                      </Link>
                    </>
                  ) : (
                    <>
                      Already have a VELORIS account?{' '}
                      <Link
                        to="/login"
                        className="font-medium text-[#E8C57B] hover:text-[#F3D797] underline underline-offset-4"
                      >
                        Login here
                      </Link>
                    </>
                  )}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
