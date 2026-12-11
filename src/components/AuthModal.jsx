import React, { useState } from 'react';
import { X, Eye, EyeOff, Lock, Mail, Sparkles, ShieldCheck, GraduationCap, Users } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function AuthModal({ isOpen, initialRole = 'student', onClose }) {
  const { data, login, registerUser, demoLogin } = useApp();
  const [mode, setMode] = useState('login'); // 'login' | 'register'
  const [role, setRole] = useState(initialRole);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [schoolId, setSchoolId] = useState(data.schools[0]?.id || 'sch-1');
  const [classLevel, setClassLevel] = useState('Class 8');
  const [trackId, setTrackId] = useState('builders');
  const [motive, setMotive] = useState('STEM Literacy');
  const [showPassword, setShowPassword] = useState(false);
  const [showVolPicker, setShowVolPicker] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  if (!isOpen) return null;

  const roles = [
    { id: 'student', label: 'Student', icon: GraduationCap, demoEmail: 'student@skillquest.demo' },
    { id: 'volunteer', label: 'Volunteer', icon: Users, demoEmail: 'volunteer@skillquest.demo' },
    { id: 'admin', label: 'Admin', icon: ShieldCheck, demoEmail: 'admin@skillquest.demo' },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');
    if (mode === 'login') {
      if (!email.trim() || !password.trim()) {
        setError('Please enter both email and password.');
        return;
      }
      const res = login(email, password, role);
      if (!res.ok) {
        setError(res.error);
      } else {
        onClose();
      }
    } else {
      if (!name.trim() || !email.trim() || !password.trim()) {
        setError('Please fill in your name, email, and password.');
        return;
      }
      const res = registerUser({
        role,
        name,
        email,
        password,
        schoolId,
        classLevel,
        trackId,
        motive,
      });
      if (!res.ok) {
        setError(res.error);
      } else {
        setSuccessMsg(
          role === 'student'
            ? 'Registration submitted! Your School Volunteer or Admin will approve your account.'
            : 'Registration submitted! An Admin will review and approve your volunteer account.'
        );
        setName('');
        setEmail('');
        setPassword('');
      }
    }
  };

  const handleDemo = (targetRole) => {
    demoLogin(targetRole);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-xs p-4">
      <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl border border-slate-100 relative">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2 mb-6">
          <div className="w-9 h-9 rounded-xl bg-[#10B981] text-white flex items-center justify-center">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900">Sign in to SkillQuest</h2>
            <p className="text-xs text-slate-500">Select your portal role to continue</p>
          </div>
        </div>

        {/* Role Tabs */}
        <div className="grid grid-cols-3 gap-2 p-1 bg-[#F4F5F7] rounded-2xl mb-6">
          {roles.map((r) => {
            const Icon = r.icon;
            const active = role === r.id;
            return (
              <button
                key={r.id}
                type="button"
                onClick={() => {
                  setRole(r.id);
                  setError('');
                }}
                className={`flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  active ? 'bg-white text-[#10B981] shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Icon className="w-4 h-4" />
                {r.label}
              </button>
            );
          })}
        </div>

        {error && (
          <div className="mb-4 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-medium">
            {error}
          </div>
        )}
        {successMsg && (
          <div className="mb-4 p-3 rounded-xl bg-[#D1FAE5] border border-emerald-200 text-emerald-900 text-xs font-medium">
            {successMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-3.5">
          {mode === 'register' && (
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Full Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your full name"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#10B981]"
              />
            </div>
          )}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">Email Address</label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={`${role}@skillquest.demo`}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#10B981]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">Password</label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password (demo123)"
                className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#10B981]"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {mode === 'register' && (
            <>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">School / College</label>
                <select
                  value={schoolId}
                  onChange={(e) => setSchoolId(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#10B981]"
                >
                  {data.schools.map((s) => (
                    <option key={s.id} value={s.id}>{s.name}</option>
                  ))}
                </select>
              </div>
              {role === 'student' ? (
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Class</label>
                    <input
                      type="text"
                      value={classLevel}
                      onChange={(e) => setClassLevel(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Track</label>
                    <select
                      value={trackId}
                      onChange={(e) => setTrackId(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
                    >
                      <option value="explorers">Explorers (5–7)</option>
                      <option value="builders">Builders (8–10)</option>
                      <option value="pathfinders">Pathfinders (10+)</option>
                    </select>
                  </div>
                </div>
              ) : (
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Mentoring Motive</label>
                  <select
                    value={motive}
                    onChange={(e) => setMotive(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                  >
                    <option value="STEM Literacy">STEM Literacy</option>
                    <option value="Career Guidance">Career Guidance</option>
                    <option value="Environmental Awareness">Environmental Awareness</option>
                    <option value="Digital Literacy">Digital Literacy</option>
                    <option value="Communication Development">Communication Development</option>
                    <option value="Leadership Development">Leadership Development</option>
                  </select>
                </div>
              )}
            </>
          )}

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-[#10B981] hover:bg-emerald-600 text-white font-semibold text-sm shadow-sm transition-all cursor-pointer"
          >
            {mode === 'login'
              ? `Login as ${role.charAt(0).toUpperCase() + role.slice(1)}`
              : `Request ${role.charAt(0).toUpperCase() + role.slice(1)} Account`}
          </button>
        </form>

        {role !== 'admin' && (
          <div className="mt-4 text-center">
            <button
              type="button"
              onClick={() => {
                setMode(mode === 'login' ? 'register' : 'login');
                setError('');
                setSuccessMsg('');
              }}
              className="text-xs font-semibold text-[#10B981] hover:underline cursor-pointer"
            >
              {mode === 'login'
                ? `New ${role}? Sign up for approval`
                : 'Already have an account? Back to Login'}
            </button>
          </div>
        )}

        {/* Quick Direct Access */}
        <div className="mt-6 pt-5 border-t border-slate-200">
          <p className="text-xs font-semibold text-slate-500 mb-3 text-center">
            Quick Portal Login
          </p>
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => setShowVolPicker((prev) => !prev)}
              className="py-2.5 px-3 rounded-xl bg-paper-2 hover:bg-paper-3 text-ink text-xs font-semibold border border-rule transition-colors cursor-pointer"
            >
              Volunteer Login (3)
            </button>
            <button
              type="button"
              onClick={() => {
                const res = login('preethamms@mail', 'skill@123', 'admin');
                if (res.ok) onClose();
                else setError(res.error);
              }}
              className="py-2.5 px-3 rounded-xl bg-accent hover:bg-accent-deep text-accent-ink text-xs font-semibold transition-colors cursor-pointer"
            >
              Admin Login (Preetham M S)
            </button>
          </div>

          {showVolPicker && (
            <div className="mt-3 p-3 rounded-xl bg-paper border border-rule space-y-2">
              <p className="text-xs font-semibold text-muted">Select Volunteer:</p>
              {[
                { name: 'Poorvaj Gowda K M', email: 'poorvajgowdakm@mail', track: 'Explorers' },
                { name: 'S K Jagdeesh', email: 'skjagdeesh@mail', track: 'Builders' },
                { name: 'Prajwal Kumar P', email: 'prajwalkumarp@mail', track: 'Pathfinders' },
              ].map((v) => (
                <button
                  key={v.email}
                  type="button"
                  onClick={() => {
                    const res = login(v.email, 'skill@123', 'volunteer');
                    if (res.ok) onClose();
                    else setError(res.error);
                  }}
                  className="w-full text-left px-3 py-2 rounded-lg bg-card hover:bg-paper-2 border border-rule text-xs font-semibold text-ink flex items-center justify-between cursor-pointer"
                >
                  <span>{v.name}</span>
                  <span className="text-muted font-normal">{v.track}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
