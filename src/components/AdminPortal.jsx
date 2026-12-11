import React, { useState } from 'react';
import {
  LayoutDashboard,
  School,
  Users,
  GraduationCap,
  Target,
  BarChart3,
  MessageSquare,
  FileBarChart,
  Download,
  Printer,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts';
import PortalLayout from './PortalLayout';
import { useApp } from '../context/AppContext';
import { COURSE_OUTCOMES, LEARNING_TRACKS } from '../data/seedData';
import {
  calcParticipationRate,
  calcAttendanceRate,
  calcQuestCompletionRate,
  calcAverageSkillImprovement,
} from '../utils/calculations';

const NAV_ITEMS = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'schools', label: 'Schools & Locations', icon: School },
  { id: 'volunteers', label: 'Volunteers', icon: Users },
  { id: 'students', label: 'Students', icon: GraduationCap },
  { id: 'feedback', label: 'Feedback', icon: MessageSquare },
  { id: 'reports', label: 'Reports', icon: FileBarChart },
];

const PIE_COLORS = ['#10B981', '#0EA5E9', '#8B5CF6'];

export default function AdminPortal() {
  const { data, addSchool, toggleSchoolStatus, addVolunteer, approvePendingUser, rejectPendingUser } = useApp();
  const [activeTab, setActiveTab] = useState('overview');

  // Add School form
  const [schName, setSchName] = useState('');
  const [schLoc, setSchLoc] = useState(data.locations[0]?.id || 'loc-1');
  const [schCoord, setSchCoord] = useState('');

  // Add Volunteer form
  const [volName, setVolName] = useState('');
  const [volEmail, setVolEmail] = useState('');
  const [volSchool, setVolSchool] = useState(data.schools[0]?.id || 'sch-1');
  const [volMotive, setVolMotive] = useState('STEM Literacy');

  const participationRate = calcParticipationRate(data.students);
  const attendanceRate = calcAttendanceRate(data.attendance);
  const questCompletionRate = calcQuestCompletionRate(
    data.questSubmissions,
    data.questAssignments,
    data.students
  );
  const avgSkillGain = calcAverageSkillImprovement(data.assessments);
  const completedQuestsCount = data.questSubmissions.filter((s) => s.status === 'approved').length;

  const schoolChartData = data.schools.map((sch) => {
    const stuCount = data.students.filter((s) => s.schoolId === sch.id).length;
    const stuIds = data.students.filter((s) => s.schoolId === sch.id).map((s) => s.id);
    const subs = data.questSubmissions.filter(
      (sub) => stuIds.includes(sub.studentId) && sub.status === 'approved'
    ).length;
    return {
      name: sch.name.split(' ').slice(0, 2).join(' '),
      Students: stuCount,
      CompletedQuests: subs,
    };
  });

  const trackChartData = LEARNING_TRACKS.map((t) => ({
    name: t.name,
    value: data.students.filter((s) => s.trackId === t.id).length,
  }));

  const coStats = COURSE_OUTCOMES.map((co) => {
    const relatedQuests = data.quests.filter((q) => q.coMapping.includes(co.id));
    const relatedQuestIds = relatedQuests.map((q) => q.id);
    const approvedSubs = data.questSubmissions.filter(
      (s) => relatedQuestIds.includes(s.questId) && s.status === 'approved'
    );
    const uniqueStudents = new Set(approvedSubs.map((s) => s.studentId)).size;
    const avgRubric =
      approvedSubs.length > 0
        ? (
            approvedSubs.reduce((acc, s) => acc + (s.rubricScore || 4), 0) / approvedSubs.length
          ).toFixed(1)
        : '—';
    return {
      ...co,
      relatedQuests,
      completedCount: approvedSubs.length,
      studentsInvolved: uniqueStudents,
      avgRubric,
    };
  });

  const exportImpactCSV = () => {
    const rows = [
      ['Metric', 'Value'],
      ['Total Registered Students', data.students.length],
      ['Participation Rate (%)', participationRate],
      ['Active Volunteers', data.volunteers.length],
      ['Participating Schools', data.schools.filter((s) => s.status === 'Active').length],
      ['Mentoring Sessions', data.mentoringSessions.length],
      ['Completed Quests', completedQuestsCount],
      ['Quest Completion Rate (%)', questCompletionRate],
      ['Overall Attendance (%)', attendanceRate],
      ['Average Normalized Skill Gain (%)', avgSkillGain],
      [''],
      ['Course Outcome', 'Completed Activities', 'Students Involved', 'Avg Rubric'],
      ...coStats.map((c) => [c.id, c.completedCount, c.studentsInvolved, c.avgRubric]),
    ];
    const csv = rows.map((r) => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'skillquest-impact-report.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <PortalLayout
      portalName="Admin Impact Hub"
      portalBadgeColor="bg-[#EDE9FE] text-purple-800"
      navItems={NAV_ITEMS}
      activeTab={activeTab}
      onTabChange={setActiveTab}
    >
      {activeTab === 'overview' && (
        <div className="space-y-6">
          {(data.pendingUsers || []).length > 0 && (
            <div className="bg-[#FEF3C7]/60 rounded-3xl p-6 border border-amber-200">
              <h3 className="text-base font-bold text-amber-900 mb-3">
                Pending Account Approvals ({data.pendingUsers.length})
              </h3>
              <div className="space-y-2.5">
                {data.pendingUsers.map((p) => {
                  const sch = data.schools.find((s) => s.id === p.schoolId);
                  return (
                    <div
                      key={p.id}
                      className="bg-white rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3 border border-amber-100"
                    >
                      <div>
                        <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 text-[10px] font-bold uppercase mr-2">
                          {p.role}
                        </span>
                        <span className="text-sm font-bold text-slate-900">{p.name}</span>
                        <p className="text-xs text-slate-500 mt-0.5">
                          {p.email} • {sch?.name}
                        </p>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => approvePendingUser(p.id)}
                          className="px-3.5 py-1.5 rounded-xl bg-[#10B981] text-white text-xs font-semibold cursor-pointer"
                        >
                          Approve
                        </button>
                        <button
                          onClick={() => rejectPendingUser(p.id)}
                          className="px-3.5 py-1.5 rounded-xl bg-rose-50 text-rose-700 text-xs font-semibold cursor-pointer"
                        >
                          Reject
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-white rounded-2xl p-5 border border-slate-200/80">
              <p className="text-xs font-semibold text-slate-500">Registered Students</p>
              <p className="text-2xl font-extrabold text-slate-900 mt-1">{data.students.length}</p>
              <p className="text-xs text-[#10B981] mt-1">{participationRate}% active</p>
            </div>
            <div className="bg-white rounded-2xl p-5 border border-slate-200/80">
              <p className="text-xs font-semibold text-slate-500">Active Volunteers</p>
              <p className="text-2xl font-extrabold text-slate-900 mt-1">{data.volunteers.length}</p>
              <p className="text-xs text-slate-400 mt-1">{data.schools.length} schools</p>
            </div>
            <div className="bg-white rounded-2xl p-5 border border-slate-200/80">
              <p className="text-xs font-semibold text-slate-500">Overall Attendance</p>
              <p className="text-2xl font-extrabold text-sky-600 mt-1">{attendanceRate}%</p>
              <p className="text-xs text-slate-400 mt-1">{data.mentoringSessions.length} sessions</p>
            </div>
            <div className="bg-white rounded-2xl p-5 border border-slate-200/80">
              <p className="text-xs font-semibold text-slate-500">Avg Skill Gain</p>
              <p className="text-2xl font-extrabold text-purple-600 mt-1">{avgSkillGain}%</p>
              <p className="text-xs text-slate-400 mt-1">{completedQuestsCount} quests verified</p>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-3xl p-6 border border-slate-200/80">
              <h3 className="text-base font-bold text-slate-900 mb-4">School-wise Engagement</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={schoolChartData}>
                    <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                    <YAxis tick={{ fontSize: 11 }} />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="Students" fill="#0EA5E9" radius={[6, 6, 0, 0]} />
                    <Bar dataKey="CompletedQuests" fill="#10B981" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-6 border border-slate-200/80">
              <h3 className="text-base font-bold text-slate-900 mb-4">Learning Track Distribution</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={trackChartData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
                      {trackChartData.map((_, idx) => (
                        <Cell key={idx} fill={PIE_COLORS[idx % PIE_COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'co-tracker' && (
        <div className="space-y-6">
          <div className="bg-white rounded-3xl p-6 border border-slate-200/80">
            <h2 className="text-xl font-extrabold text-slate-900">Course Outcome Impact Tracker (CO1–CO6)</h2>
            <p className="text-sm text-slate-500 mt-1">
              Live evidence calculated directly from verified student quest submissions and rubric evaluations.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            {coStats.map((co) => (
              <div key={co.id} className="bg-white rounded-3xl p-6 border border-slate-200/80">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span
                    className="px-3 py-1 rounded-full text-xs font-bold"
                    style={{ backgroundColor: co.bg, color: co.color }}
                  >
                    {co.code}
                  </span>
                  <span className="text-xs font-semibold text-slate-500">
                    Avg Rubric: <strong>{co.avgRubric}/5</strong>
                  </span>
                </div>
                <h3 className="text-base font-bold text-slate-900">{co.title}</h3>
                <p className="text-xs text-slate-600 mt-1">{co.description}</p>

                <div className="grid grid-cols-3 gap-2 mt-4 pt-4 border-t border-slate-100 text-center">
                  <div className="p-2 rounded-xl bg-[#F8FAF9]">
                    <p className="text-lg font-extrabold text-slate-900">{co.relatedQuests.length}</p>
                    <p className="text-[11px] text-slate-500">Mapped Quests</p>
                  </div>
                  <div className="p-2 rounded-xl bg-[#F8FAF9]">
                    <p className="text-lg font-extrabold text-[#10B981]">{co.completedCount}</p>
                    <p className="text-[11px] text-slate-500">Verified</p>
                  </div>
                  <div className="p-2 rounded-xl bg-[#F8FAF9]">
                    <p className="text-lg font-extrabold text-sky-600">{co.studentsInvolved}</p>
                    <p className="text-[11px] text-slate-500">Students</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'schools' && (
        <div className="grid lg:grid-cols-3 gap-6">
          <div className="bg-white rounded-3xl p-6 border border-slate-200/80">
            <h3 className="text-base font-bold text-slate-900 mb-4">Add Participating School</h3>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!schName.trim()) return;
                addSchool({
                  name: schName.trim(),
                  locationId: schLoc,
                  coordinator: schCoord.trim() || 'School Coordinator',
                  established: '2026',
                });
                setSchName('');
                setSchCoord('');
              }}
              className="space-y-3"
            >
              <input
                type="text"
                required
                value={schName}
                onChange={(e) => setSchName(e.target.value)}
                placeholder="School Name"
                className="w-full p-2.5 rounded-xl border border-slate-200 text-sm"
              />
              <select
                value={schLoc}
                onChange={(e) => setSchLoc(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-slate-200 text-sm"
              >
                {data.locations.map((l) => (
                  <option key={l.id} value={l.id}>{l.city}, {l.state}</option>
                ))}
              </select>
              <input
                type="text"
                value={schCoord}
                onChange={(e) => setSchCoord(e.target.value)}
                placeholder="Coordinator Name"
                className="w-full p-2.5 rounded-xl border border-slate-200 text-sm"
              />
              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-[#10B981] text-white text-sm font-semibold cursor-pointer"
              >
                Add School
              </button>
            </form>
          </div>

          <div className="lg:col-span-2 space-y-3">
            {data.schools.map((sch) => {
              const loc = data.locations.find((l) => l.id === sch.locationId);
              return (
                <div key={sch.id} className="bg-white rounded-2xl p-5 border border-slate-200/80 flex items-center justify-between gap-4">
                  <div>
                    <h4 className="font-bold text-slate-900">{sch.name}</h4>
                    <p className="text-xs text-slate-500">{loc?.city}, {loc?.state} • {sch.coordinator}</p>
                  </div>
                  <button
                    onClick={() => toggleSchoolStatus(sch.id)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${
                      sch.status === 'Active'
                        ? 'bg-[#D1FAE5] text-emerald-800'
                        : 'bg-slate-100 text-slate-500'
                    }`}
                  >
                    {sch.status}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {activeTab === 'volunteers' && (
        <div className="grid lg:grid-cols-3 gap-6">
          <div className="bg-white rounded-3xl p-6 border border-slate-200/80">
            <h3 className="text-base font-bold text-slate-900 mb-4">Assign New Volunteer</h3>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!volName.trim()) return;
                const sch = data.schools.find((s) => s.id === volSchool);
                addVolunteer({
                  name: volName.trim(),
                  email: volEmail.trim() || 'mentor@skillquest.demo',
                  schoolIds: [volSchool],
                  locationId: sch?.locationId || 'loc-1',
                  motive: volMotive,
                  bio: 'Community mentor.',
                });
                setVolName('');
                setVolEmail('');
              }}
              className="space-y-3"
            >
              <input
                type="text"
                required
                value={volName}
                onChange={(e) => setVolName(e.target.value)}
                placeholder="Volunteer Name"
                className="w-full p-2.5 rounded-xl border border-slate-200 text-sm"
              />
              <input
                type="email"
                value={volEmail}
                onChange={(e) => setVolEmail(e.target.value)}
                placeholder="Email"
                className="w-full p-2.5 rounded-xl border border-slate-200 text-sm"
              />
              <select
                value={volSchool}
                onChange={(e) => setVolSchool(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-slate-200 text-sm"
              >
                {data.schools.map((s) => (
                  <option key={s.id} value={s.id}>{s.name}</option>
                ))}
              </select>
              <select
                value={volMotive}
                onChange={(e) => setVolMotive(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-slate-200 text-sm"
              >
                {[
                  'STEM Literacy',
                  'Career Guidance',
                  'Environmental Awareness',
                  'Digital Literacy',
                  'Communication Development',
                  'Leadership Development',
                ].map((m) => (
                  <option key={m} value={m}>{m}</option>
                ))}
              </select>
              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-[#10B981] text-white text-sm font-semibold cursor-pointer"
              >
                Add Volunteer
              </button>
            </form>
          </div>

          <div className="lg:col-span-2 space-y-3">
            {data.volunteers.map((v) => {
              const schNames = data.schools
                .filter((s) => v.schoolIds.includes(s.id))
                .map((s) => s.name)
                .join(', ');
              return (
                <div key={v.id} className="bg-white rounded-2xl p-5 border border-slate-200/80 flex items-center justify-between gap-4">
                  <div>
                    <h4 className="font-bold text-slate-900">{v.name}</h4>
                    <p className="text-xs text-slate-500">{schNames} • Motive: {v.motive}</p>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-[#E0F2FE] text-sky-800 text-xs font-semibold">
                    Active
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {activeTab === 'students' && (
        <div className="bg-white rounded-3xl p-6 border border-slate-200/80 overflow-x-auto">
          <h3 className="text-lg font-bold text-slate-900 mb-4">All Registered Students</h3>
          <table className="w-full text-sm text-left">
            <thead>
              <tr className="border-b border-slate-200 text-xs text-slate-500 uppercase">
                <th className="py-3 px-3">Name</th>
                <th className="py-3 px-3">Class</th>
                <th className="py-3 px-3">School</th>
                <th className="py-3 px-3">XP</th>
                <th className="py-3 px-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {data.students.map((s) => {
                const sch = data.schools.find((sc) => sc.id === s.schoolId);
                return (
                  <tr key={s.id} className="border-b border-slate-100">
                    <td className="py-3 px-3 font-semibold text-slate-800">{s.name}</td>
                    <td className="py-3 px-3">{s.classLevel}</td>
                    <td className="py-3 px-3">{sch?.name}</td>
                    <td className="py-3 px-3 font-bold text-[#10B981]">{s.xp} XP</td>
                    <td className="py-3 px-3">{s.active ? 'Active' : 'Inactive'}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === 'analytics' && (
        <div className="bg-white rounded-3xl p-6 border border-slate-200/80">
          <h3 className="text-lg font-bold text-slate-900 mb-4">Programme Activity &amp; Engagement</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={coStats}>
                <XAxis dataKey="id" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Legend />
                <Bar dataKey="completedCount" name="Verified Activities" fill="#10B981" radius={[6, 6, 0, 0]} />
                <Bar dataKey="studentsInvolved" name="Students Involved" fill="#8B5CF6" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {activeTab === 'feedback' && (
        <div className="space-y-3">
          {data.feedback.map((f) => (
            <div key={f.id} className="bg-white rounded-2xl p-5 border border-slate-200/80">
              <div className="flex justify-between text-xs text-slate-500 mb-1">
                <span className="font-bold capitalize">{f.fromName} ({f.fromRole})</span>
                <span>{f.createdAt}</span>
              </div>
              <p className="text-sm text-slate-800">{f.comment}</p>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'reports' && (
        <div className="space-y-6">
          <div className="bg-card rounded-card p-6 border border-rule">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
              <div>
                <h3 className="text-lg font-semibold text-ink">Student Test Results &amp; Attendance</h3>
                <p className="text-sm text-muted">
                  Live record of all students who attended and their marks.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <button
                  onClick={exportImpactCSV}
                  className="hm-btn hm-btn--primary text-sm"
                >
                  <Download className="w-4 h-4" /> Export CSV Report
                </button>
                <button
                  onClick={() => window.print()}
                  className="hm-btn text-sm"
                >
                  <Printer className="w-4 h-4" /> Print / Save PDF
                </button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left border-collapse">
                <thead>
                  <tr className="border-b border-rule text-muted">
                    <th className="py-2.5 pr-4 font-semibold">Student Name</th>
                    <th className="py-2.5 pr-4 font-semibold">Quest</th>
                    <th className="py-2.5 pr-4 font-semibold">Marks</th>
                    <th className="py-2.5 pr-4 font-semibold">Status</th>
                    <th className="py-2.5 font-semibold">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {(data.questSubmissions || []).length === 0 ? (
                    <tr>
                      <td colSpan={5} className="py-6 text-center text-muted">
                        No student test submissions recorded yet.
                      </td>
                    </tr>
                  ) : (
                    (data.questSubmissions || []).map((sub) => {
                      const stu = data.students.find((s) => s.id === sub.studentId);
                      const q = data.quests.find((item) => item.id === sub.questId);
                      const qTitle = typeof q?.title === 'object' ? q.title.en : (q?.title || sub.questId);
                      return (
                        <tr key={sub.id} className="border-b border-rule/60">
                          <td className="py-2.5 pr-4 font-medium text-ink">{stu?.name || sub.studentName || 'Student'}</td>
                          <td className="py-2.5 pr-4 text-ink-2">{qTitle}</td>
                          <td className="py-2.5 pr-4 font-semibold text-ink tabular-nums">
                            {sub.score ?? sub.marks ?? 0} / {q?.totalMarks ?? 20}
                          </td>
                          <td className="py-2.5 pr-4 capitalize text-ink-2">{sub.status || 'submitted'}</td>
                          <td className="py-2.5 text-muted tabular-nums">{sub.submittedAt || '-'}</td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </PortalLayout>
  );
}
