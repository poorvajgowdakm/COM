import React, { useState, useEffect } from 'react';
import {
  Sparkles,
  Users,
  School,
  CalendarCheck,
  ArrowRight,
  CheckCircle2,
  Compass,
  Hammer,
  Rocket,
  ShieldCheck,
  BarChart3,
  Award,
  Play,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { LEARNING_TRACKS } from '../data/seedData';

export default function LandingPage({ onOpenAuth }) {
  const { data } = useApp();
  const [demoStep, setDemoStep] = useState(0);
  const [activeSection, setActiveSection] = useState('home');

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'how-it-works', label: 'How It Works' },
    { id: 'tracks', label: 'Learning Tracks' },
    { id: 'impact', label: 'Our Impact' },
  ];

  useEffect(() => {
    const ids = ['home', 'about', 'how-it-works', 'tracks', 'impact'];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length > 0) {
          visible.sort((a, b) => b.intersectionRatio - a.intersectionRatio);
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.4, 0.7] }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const workflowSteps = [
    {
      role: 'Admin',
      title: '1. Admin Assigns Volunteer',
      desc: 'Programme Admin maps Priya Nair to Vidya Mandir Public School (Bengaluru) with an Environmental Awareness motive.',
      badge: 'Admin Impact Hub',
      surface: 'bg-paper-2 border-rule text-ink',
    },
    {
      role: 'Volunteer',
      title: '2. Volunteer Manages School & Assigns Quest',
      desc: 'Priya creates & assigns "Design a Waste Segregation Campaign" to Green Innovators.',
      badge: 'YouthConnect',
      surface: 'bg-paper-2 border-rule text-ink',
    },
    {
      role: 'Student',
      title: '3. Student Completes Quest',
      desc: 'Aarav Sharma (Class 9) completes the 3-bin classroom campaign and submits his reflection.',
      badge: 'SkillQuest',
      surface: 'bg-mint/25 border-rule text-ink',
    },
    {
      role: 'Volunteer',
      title: '4. Volunteer Reviews & Awards XP',
      desc: 'Priya reviews the submission, gives a 5/5 rubric score, and awards +130 XP & the Eco Champion badge.',
      badge: 'Verification',
      surface: 'bg-accent/25 border-rule text-ink',
    },
    {
      role: 'Admin',
      title: '5. Admin Measures Programme Impact',
      desc: 'Quest completion, school engagement, and skill gain update live in the Impact Hub.',
      badge: 'Live Analytics',
      surface: 'bg-mint/25 border-rule text-ink',
    },
  ];

  const trackIcons = {
    explorers: Compass,
    builders: Hammer,
    pathfinders: Rocket,
  };

  return (
    <div className="min-h-screen bg-paper text-ink">
      {/* Masthead */}
      <header className="sticky top-0 z-40 bg-paper border-b border-rule">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-6">
          <a href="#home" className="group flex items-center gap-2.5 text-ink no-underline">
            <span className="w-9 h-9 rounded-stock bg-accent text-accent-ink flex items-center justify-center border border-rule transition-transform duration-150 group-hover:-translate-y-0.5 motion-reduce:transform-none">
              <Sparkles className="w-5 h-5" />
            </span>
            <span className="font-display font-semibold text-lg tracking-tight text-ink transition-colors duration-150 group-hover:text-accent">
              SkillQuest Connect
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-7 text-sm">
            {navLinks.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setActiveSection(item.id)}
                  className={`py-1 border-b-2 transition-colors ${
                    isActive
                      ? 'font-bold text-ink border-accent'
                      : 'font-medium text-muted border-transparent hover:text-ink'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => onOpenAuth('student')}
              className="hm-btn text-sm"
            >
              Login
            </button>
            <button
              type="button"
              onClick={() => onOpenAuth('student')}
              className="hm-btn hm-btn--primary text-sm"
            >
              Get Started
            </button>
          </div>
        </div>
      </header>

      {/* Hero Banner */}
      <section id="home" className="scroll-mt-20 pt-12 pb-14 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 min-w-0">
            <h1 className="text-4xl sm:text-5xl font-semibold text-ink leading-[1.05] tracking-tight break-words">
              Learn together, <span className="hm-mark">grow together</span> with community mentors.
            </h1>
            <p className="mt-5 text-lg text-ink-2 leading-relaxed max-w-xl">
              Solve real-world problems, earn quest XP, and build community impact.
            </p>
            <div className="mt-7 flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() => onOpenAuth('student')}
                className="hm-btn hm-btn--primary"
              >
                Get Started <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href="#tracks"
                className="hm-btn no-underline"
              >
                Explore Programmes
              </a>
            </div>
          </div>

          {/* Card-stock Summary Sheet */}
          <div className="lg:col-span-5">
            <div className="bg-card rounded-card p-6 border border-rule">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-mint/25 rounded-stock p-4 border border-rule">
                  <div className="w-10 h-10 rounded-input bg-mint text-ink flex items-center justify-center mb-3">
                    <Award className="w-5 h-5" />
                  </div>
                  <p className="text-xs font-medium text-ink-2">Gamified Quests</p>
                  <p className="text-2xl font-semibold text-ink mt-1">{data.quests.length} Missions</p>
                  <p className="text-xs text-muted mt-1">XP, Badges &amp; Streaks</p>
                </div>

                <div className="bg-paper-2 rounded-stock p-4 border border-rule">
                  <div className="w-10 h-10 rounded-input bg-accent text-accent-ink flex items-center justify-center mb-3">
                    <Users className="w-5 h-5" />
                  </div>
                  <p className="text-xs font-medium text-ink-2">Active Mentors</p>
                  <p className="text-2xl font-semibold text-ink mt-1">{data.volunteers.length} Volunteers</p>
                  <p className="text-xs text-muted mt-1">School-level guidance</p>
                </div>

                <div className="col-span-2 bg-paper-2 rounded-stock p-4 border border-rule flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-medium text-ink-2">Community Impact Alignment</p>
                    <p className="text-base font-semibold text-ink mt-0.5">Live School &amp; Quest Impact Tracker</p>
                    <p className="text-xs text-muted mt-1">Real-time evidence from field surveys &amp; assessments</p>
                  </div>
                  <div className="w-12 h-12 rounded-input bg-accent text-accent-ink flex items-center justify-center shrink-0">
                    <BarChart3 className="w-6 h-6" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="scroll-mt-20 py-12 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <div className="bg-paper-2 border border-rule rounded-card p-8">
          <h2 className="text-2xl font-semibold text-ink">About SkillQuest Connect</h2>
          <p className="mt-3 text-ink-2 leading-relaxed max-w-3xl">
            SkillQuest Connect unifies gamified student skill-building (<strong>SkillQuest</strong>), structured
            volunteer &amp; school mentoring (<strong>YouthConnect</strong>), and evidence-based programme evaluation
            (<strong>Admin Impact Hub</strong>) built for measurable student growth and school impact.
          </p>
        </div>
      </section>

      {/* How It Works & Interactive 3-Portal Demo */}
      <section id="how-it-works" className="scroll-mt-20 py-14 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <div className="max-w-2xl mb-10">
          <h2 className="text-3xl font-semibold text-ink">How SkillQuest Connect Works</h2>
          <p className="mt-3 text-ink-2">
            Click through the interactive workflow below to see how Students, Volunteers, and Administrators collaborate.
          </p>
        </div>

        <div className="bg-card rounded-card p-6 sm:p-8 border border-rule">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <div className="flex flex-wrap gap-2">
              {workflowSteps.map((s, idx) => (
                <button
                  type="button"
                  key={s.title}
                  onClick={() => setDemoStep(idx)}
                  className={`hm-btn text-xs ${
                    demoStep === idx ? 'hm-btn--primary' : ''
                  }`}
                >
                  Step {idx + 1}: {s.role}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setDemoStep((prev) => (prev + 1) % workflowSteps.length)}
              className="hm-btn text-xs"
            >
              <Play className="w-3.5 h-3.5" /> Next Step
            </button>
          </div>

          <div className={`p-6 rounded-stock border ${workflowSteps[demoStep].surface} transition-colors`}>
            <span className="inline-block text-xs font-semibold text-ink-2 mb-2">
              {workflowSteps[demoStep].badge}
            </span>
            <h3 className="text-xl font-semibold text-ink">{workflowSteps[demoStep].title}</h3>
            <p className="mt-2 text-sm text-ink-2">{workflowSteps[demoStep].desc}</p>
          </div>
        </div>
      </section>

      {/* Learning Tracks */}
      <section id="tracks" className="scroll-mt-20 py-14 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <div className="max-w-2xl mb-10">
          <h2 className="text-3xl font-semibold text-ink">Age-Based Learning Tracks</h2>
          <p className="mt-3 text-ink-2">
            Tailored missions and mentoring themes designed for every stage of a student’s journey.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {LEARNING_TRACKS.map((track) => {
            const Icon = trackIcons[track.id] || Compass;
            return (
              <div
                key={track.id}
                className="bg-card rounded-card p-6 border border-rule"
              >
                <div
                  className="w-12 h-12 rounded-stock flex items-center justify-center mb-4 bg-paper-2 text-ink border border-rule"
                >
                  <Icon className="w-6 h-6" />
                </div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-xl font-semibold text-ink">{track.name}</h3>
                  <span className="px-2.5 py-1 rounded-pill text-xs font-medium bg-paper-2 text-ink-2 border border-rule">
                    {track.ageGroup}
                  </span>
                </div>
                <p className="mt-2 text-sm text-ink-2">{track.tagline}</p>

                <div className="mt-5 pt-4 border-t border-rule">
                  <p className="text-xs font-medium text-muted mb-2">Key topics</p>
                  <ul className="space-y-1.5">
                    {track.topics.slice(0, 4).map((t) => (
                      <li key={t} className="flex items-center gap-2 text-sm text-ink-2">
                        <CheckCircle2 className="w-4 h-4 text-ink shrink-0" />
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Live Community Impact Counters */}
      <section id="impact" className="scroll-mt-20 py-14 bg-paper-2 border-y border-rule">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-8">
            <h2 className="text-3xl font-semibold text-ink">Our Impact</h2>
            <p className="mt-2 text-ink-2">
              Live community numbers across participating schools, students, and mentors.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            <div className="p-5 rounded-card bg-card border border-rule">
              <Users className="w-5 h-5 text-ink-2 mb-2" />
              <p className="text-3xl font-semibold text-ink tabular-nums">{data.students.length}</p>
              <p className="text-sm text-muted mt-1">Registered Students</p>
            </div>
            <div className="p-5 rounded-card bg-card border border-rule">
              <ShieldCheck className="w-5 h-5 text-ink-2 mb-2" />
              <p className="text-3xl font-semibold text-ink tabular-nums">{data.volunteers.length}</p>
              <p className="text-sm text-muted mt-1">Active Volunteers</p>
            </div>
            <div className="p-5 rounded-card bg-card border border-rule">
              <School className="w-5 h-5 text-ink-2 mb-2" />
              <p className="text-3xl font-semibold text-ink tabular-nums">{data.schools.filter((s) => s.status === 'Active').length}</p>
              <p className="text-sm text-muted mt-1">Participating Schools</p>
            </div>
            <div className="p-5 rounded-card bg-card border border-rule">
              <CalendarCheck className="w-5 h-5 text-ink-2 mb-2" />
              <p className="text-3xl font-semibold text-ink tabular-nums">{data.mentoringSessions.length}</p>
              <p className="text-sm text-muted mt-1">Mentoring Sessions</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-paper border-t border-rule py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted">
          <div className="flex items-center gap-2 font-semibold text-ink">
            <Sparkles className="w-4 h-4 text-ink" />
            SkillQuest Connect
          </div>
          <div className="flex flex-wrap gap-6">
            <a href="#about" className="hover:text-ink transition-colors">About</a>
            <a href="#how-it-works" className="hover:text-ink transition-colors">How It Works</a>
            <a href="#tracks" className="hover:text-ink transition-colors">Programmes</a>
            <a href="#impact" className="hover:text-ink transition-colors">Impact</a>
          </div>
          <p className="text-xs text-muted">Community Mentoring &amp; Social Impact Platform</p>
        </div>
      </footer>
    </div>
  );
}
