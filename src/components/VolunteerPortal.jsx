import React, { useState } from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
} from 'recharts';
import {
  LayoutDashboard,
  School,
  Users,
  GraduationCap,
  PlusCircle,
  ClipboardList,
  Calendar,
  CheckSquare,
  MessageSquare,
  FileBarChart,
  User,
  Download,
} from 'lucide-react';
import PortalLayout from './PortalLayout';
import { useApp } from '../context/AppContext';
import { COURSE_OUTCOMES, LEARNING_TRACKS } from '../data/seedData';
import { calcAttendanceRate, calcStudentEngagement } from '../utils/calculations';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'groups', label: 'Student Groups', icon: Users },
  { id: 'students', label: 'Students', icon: GraduationCap },
  { id: 'create-quest', label: 'Create Quest', icon: PlusCircle },
  { id: 'submissions', label: 'Quest Submissions', icon: ClipboardList },
  { id: 'sessions', label: 'Mentoring Sessions', icon: Calendar },
  { id: 'attendance', label: 'Attendance', icon: CheckSquare },
  { id: 'feedback', label: 'Feedback', icon: MessageSquare },
  { id: 'reports', label: 'Reports', icon: FileBarChart },
  { id: 'profile', label: 'Profile', icon: User },
];

export default function VolunteerPortal() {
  const {
    data,
    currentUser,
    createAndAssignQuest,
    reviewSubmission,
    addMentoringSession,
    saveAttendance,
    addFeedback,
    approvePendingUser,
    rejectPendingUser,
  } = useApp();

  const [activeTab, setActiveTab] = useState('dashboard');

  const volunteer = data.volunteers.find((v) => v.id === currentUser?.profileId) || data.volunteers[0];
  const assignedTrackId = volunteer?.trackId;
  const allowedTracks = assignedTrackId
    ? LEARNING_TRACKS.filter((t) => t.id === assignedTrackId)
    : LEARNING_TRACKS;
  const mySchools = (data.schools || []).filter((s) => (volunteer?.schoolIds || [volunteer?.schoolId]).includes(s.id));
  const myGroups = (data.studentGroups || []).filter((g) => g.volunteerId === volunteer?.id);
  const myGroupIds = myGroups.map((g) => g.id);
  const myStudents = data.students.filter((s) =>
    assignedTrackId ? s.trackId === assignedTrackId : myGroupIds.includes(s.groupId)
  );
  const myStudentIds = myStudents.map((s) => s.id);
  const mySessions = data.mentoringSessions.filter((ses) => ses.volunteerId === volunteer.id);
  const mySubmissions = data.questSubmissions.filter((sub) => myStudentIds.includes(sub.studentId));
  const myAttendance = data.attendance.filter((a) => myStudentIds.includes(a.studentId));

  const pendingSubs = mySubmissions.filter((s) => s.status === 'pending');
  const attRate = calcAttendanceRate(myAttendance);

  // Create Quest form
  const [qTitle, setQTitle] = useState('');
  const [qDesc, setQDesc] = useState('');
  const [qTrack, setQTrack] = useState(assignedTrackId || 'explorers');
  const [qCo, setQCo] = useState('CO1');
  const [qGroup, setQGroup] = useState(myGroups[0]?.id || '');
  const [qXp, setQXp] = useState(100);
  const [qDeadline, setQDeadline] = useState('2026-12-25');

  // Review state
  const [reviewComment, setReviewComment] = useState({});
  const [reviewScore, setReviewScore] = useState({});

  // Session form
  const [sesTitle, setSesTitle] = useState('');
  const [sesGroup, setSesGroup] = useState(myGroups[0]?.id || '');
  const [sesDate, setSesDate] = useState('2026-12-12');
  const [sesTime, setSesTime] = useState('10:30 AM');
  const [sesTopic, setSesTopic] = useState('');

  // Attendance state
  const [selectedSesId, setSelectedSesId] = useState(mySessions[0]?.id || '');
  const [attDraft, setAttDraft] = useState({});

  // Feedback state
  const [fbText, setFbText] = useState('');

  const handleExportCSV = () => {
    const rows = [
      ['Student Name', 'Class', 'XP', 'Level', 'Engagement %'],
      ...myStudents.map((s) => [
        s.name,
        s.classLevel,
        s.xp,
        s.level,
        calcStudentEngagement(s.id, data.questSubmissions, data.attendance, data.assessments, data.feedback),
      ]),
    ];
    const csv = rows.map((r) => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'volunteer-student-report.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <PortalLayout
      portalName="YouthConnect Volunteer"
      portalBadgeColor="bg-[#E0F2FE] text-sky-800"
      navItems={NAV_ITEMS}
      activeTab={activeTab}
      onTabChange={setActiveTab}
    >
      {activeTab === 'dashboard' && (
        <div className="space-y-6">
          <div className="bg-white rounded-3xl p-6 border border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="inline-block px-3 py-1 rounded-full bg-[#E0F2FE] text-sky-800 text-xs font-bold mb-2">
                Motive: {volunteer.motive}
              </span>
              <h2 className="text-2xl font-extrabold text-slate-900">Welcome, {volunteer.name}</h2>
              <p className="text-sm text-slate-500 mt-1">
                Assigned School: <strong>{mySchools.map((s) => s.name).join(', ')}</strong>
              </p>
            </div>
            <button
              onClick={() => setActiveTab('submissions')}
              className="px-5 py-3 rounded-xl bg-[#10B981] hover:bg-emerald-600 text-white text-sm font-semibold cursor-pointer shrink-0"
            >
              Review Submissions ({pendingSubs.length})
            </button>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white rounded-2xl p-5 border border-slate-200/80">
              <p className="text-xs font-semibold text-slate-500">Assigned Students</p>
              <p className="text-2xl font-extrabold text-slate-900 mt-2">{myStudents.length}</p>
              <p className="text-xs text-slate-400 mt-1">Across {myGroups.length} group(s)</p>
            </div>
            <div className="bg-white rounded-2xl p-5 border border-slate-200/80">
              <p className="text-xs font-semibold text-slate-500">Attendance Rate</p>
              <p className="text-2xl font-extrabold text-[#10B981] mt-2">{attRate}%</p>
              <p className="text-xs text-slate-400 mt-1">{myAttendance.length} records</p>
            </div>
            <div className="bg-white rounded-2xl p-5 border border-slate-200/80">
              <p className="text-xs font-semibold text-slate-500">Pending Reviews</p>
              <p className="text-2xl font-extrabold text-amber-600 mt-2">{pendingSubs.length}</p>
              <p className="text-xs text-slate-400 mt-1">Awaiting rubric score</p>
            </div>
            <div className="bg-white rounded-2xl p-5 border border-slate-200/80">
              <p className="text-xs font-semibold text-slate-500">Mentoring Sessions</p>
              <p className="text-2xl font-extrabold text-slate-900 mt-2">{mySessions.length}</p>
              <p className="text-xs text-slate-400 mt-1">Scheduled &amp; completed</p>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'schools' && (
        <div className="grid md:grid-cols-2 gap-6">
          {mySchools.map((sch) => {
            const loc = data.locations.find((l) => l.id === sch.locationId);
            return (
              <div key={sch.id} className="bg-white rounded-3xl p-6 border border-slate-200/80">
                <span className="px-2.5 py-1 rounded-full bg-[#D1FAE5] text-emerald-800 text-xs font-bold">
                  {sch.status}
                </span>
                <h3 className="text-xl font-bold text-slate-900 mt-3">{sch.name}</h3>
                <p className="text-sm text-slate-500 mt-1">{loc?.city}, {loc?.state}</p>
                <p className="text-xs text-slate-500 mt-3">School Coordinator: <strong>{sch.coordinator}</strong></p>
              </div>
            );
          })}
        </div>
      )}

      {activeTab === 'groups' && (
        <div className="grid md:grid-cols-2 gap-6">
          {myGroups.map((grp) => {
            const count = data.students.filter((s) => s.groupId === grp.id).length;
            const trk = LEARNING_TRACKS.find((t) => t.id === grp.trackId);
            return (
              <div key={grp.id} className="bg-white rounded-3xl p-6 border border-slate-200/80">
                <h3 className="text-lg font-bold text-slate-900">{grp.name}</h3>
                <p className="text-xs text-slate-500 mt-1">Track: {trk?.name} ({trk?.ageGroup})</p>
                <p className="text-2xl font-extrabold text-[#10B981] mt-4">{count} Students</p>
              </div>
            );
          })}
        </div>
      )}

      {activeTab === 'students' && (
        <div className="space-y-6">
          {(data.pendingUsers || []).filter(
            (p) => p.role === 'student' && volunteer.schoolIds.includes(p.schoolId)
          ).length > 0 && (
            <div className="bg-[#FEF3C7]/60 rounded-3xl p-6 border border-amber-200">
              <h3 className="text-base font-bold text-amber-900 mb-3">
                Pending Student Approvals (Your School)
              </h3>
              <div className="space-y-2.5">
                {(data.pendingUsers || [])
                  .filter((p) => p.role === 'student' && volunteer.schoolIds.includes(p.schoolId))
                  .map((p) => (
                    <div
                      key={p.id}
                      className="bg-white rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3 border border-amber-100"
                    >
                      <div>
                        <p className="text-sm font-bold text-slate-900">{p.name}</p>
                        <p className="text-xs text-slate-500">
                          {p.email} • {p.classLevel} • Track: {p.trackId}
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
                  ))}
              </div>
            </div>
          )}

          <div className="bg-white rounded-3xl p-6 border border-slate-200/80 overflow-x-auto">
            <h3 className="text-lg font-bold text-slate-900 mb-4">My Assigned Students</h3>
          <table className="w-full text-sm text-left">
            <thead>
              <tr className="border-b border-slate-200 text-xs text-slate-500 uppercase">
                <th className="py-3 px-3">Name</th>
                <th className="py-3 px-3">Class</th>
                <th className="py-3 px-3">XP / Level</th>
                <th className="py-3 px-3">Engagement</th>
              </tr>
            </thead>
            <tbody>
              {myStudents.map((s) => {
                const eng = calcStudentEngagement(
                  s.id,
                  data.questSubmissions,
                  data.attendance,
                  data.assessments,
                  data.feedback
                );
                return (
                  <tr key={s.id} className="border-b border-slate-100">
                    <td className="py-3 px-3 font-semibold text-slate-800">{s.name}</td>
                    <td className="py-3 px-3">{s.classLevel}</td>
                    <td className="py-3 px-3">{s.xp} XP (Lv.{s.level})</td>
                    <td className="py-3 px-3 font-bold text-[#10B981]">{eng}%</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          </div>
        </div>
      )}

      {activeTab === 'create-quest' && (
        <div className="bg-white rounded-3xl p-6 border border-slate-200/80 max-w-2xl">
          <h3 className="text-lg font-bold text-slate-900 mb-4">Create &amp; Assign Custom Quest</h3>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!qTitle.trim() || !qGroup) return;
              createAndAssignQuest(
                {
                  title: qTitle.trim(),
                  description: qDesc.trim() || 'Complete this mentor-assigned community quest.',
                  skillCategory: volunteer.motive,
                  coMapping: [qCo],
                  trackId: qTrack,
                  difficulty: 'Medium',
                  estimatedTime: '40 mins',
                  xpReward: Number(qXp),
                  instructions: 'Follow your mentor guidelines and submit your reflection.',
                  submissionFormat: 'Text Reflection',
                },
                qGroup,
                volunteer.id,
                qDeadline
              );
              setQTitle('');
              setQDesc('');
            }}
            className="space-y-4"
          >
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Quest Title</label>
              <input
                type="text"
                required
                value={qTitle}
                onChange={(e) => setQTitle(e.target.value)}
                placeholder="e.g., Campus Plastic Audit"
                className="w-full p-2.5 rounded-xl border border-slate-200 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Description</label>
              <textarea
                rows={3}
                value={qDesc}
                onChange={(e) => setQDesc(e.target.value)}
                placeholder="Describe the mission..."
                className="w-full p-2.5 rounded-xl border border-slate-200 text-sm"
              />
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Student Group</label>
                <select
                  value={qGroup}
                  onChange={(e) => setQGroup(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-200 text-sm"
                >
                  {myGroups.map((g) => (
                    <option key={g.id} value={g.id}>{g.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Learning Track</label>
                <select
                  value={qTrack}
                  onChange={(e) => setQTrack(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-200 text-sm"
                >
                  {allowedTracks.map((t) => (
                    <option key={t.id} value={t.id}>{t.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">XP Reward</label>
                <input
                  type="number"
                  value={qXp}
                  onChange={(e) => setQXp(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-200 text-sm"
                />
              </div>
            </div>
            <button
              type="submit"
              className="px-6 py-3 rounded-xl bg-[#10B981] hover:bg-emerald-600 text-white text-sm font-semibold cursor-pointer"
            >
              Create &amp; Assign Quest
            </button>
          </form>
        </div>
      )}

      {activeTab === 'submissions' && (
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-slate-900">Quest Submissions</h3>
          {mySubmissions.map((sub) => {
            const stu = data.students.find((s) => s.id === sub.studentId);
            const q = data.quests.find((item) => item.id === sub.questId);
            return (
              <div key={sub.id} className="bg-white rounded-3xl p-5 border border-slate-200/80">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="text-sm font-bold text-slate-900">
                      {stu?.name || 'Student'} — {typeof q?.title === 'object' ? q.title.en : (q?.title || sub.questId)}
                    </p>
                    <p className="text-xs text-slate-400">Submitted: {sub.submittedAt}</p>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-bold capitalize ${
                      sub.status === 'approved'
                        ? 'bg-[#D1FAE5] text-emerald-800'
                        : 'bg-[#FEF3C7] text-amber-800'
                    }`}
                  >
                    {sub.status}
                  </span>
                </div>
                <p className="mt-3 text-sm text-slate-700 bg-[#F8FAF9] p-3.5 rounded-2xl border border-slate-100">
                  {sub.response}
                </p>

                {sub.status === 'pending' && (
                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    <input
                      type="text"
                      placeholder="Add mentor feedback..."
                      value={reviewComment[sub.id] || ''}
                      onChange={(e) => setReviewComment((p) => ({ ...p, [sub.id]: e.target.value }))}
                      className="flex-1 min-w-[200px] p-2.5 rounded-xl border border-slate-200 text-xs"
                    />
                    <select
                      value={reviewScore[sub.id] || 5}
                      onChange={(e) => setReviewScore((p) => ({ ...p, [sub.id]: Number(e.target.value) }))}
                      className="p-2.5 rounded-xl border border-slate-200 text-xs"
                    >
                      {[5, 4, 3, 2, 1].map((n) => (
                        <option key={n} value={n}>Rubric: {n}/5</option>
                      ))}
                    </select>
                    <button
                      onClick={() =>
                        reviewSubmission(
                          sub.id,
                          'approved',
                          reviewScore[sub.id] || 5,
                          reviewComment[sub.id] || 'Great work!'
                        )
                      }
                      className="px-4 py-2.5 rounded-xl bg-[#10B981] text-white text-xs font-semibold cursor-pointer"
                    >
                      Approve &amp; Award XP
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {activeTab === 'sessions' && (
        <div className="grid lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-3xl p-6 border border-slate-200/80">
            <h3 className="text-lg font-bold text-slate-900 mb-4">Schedule Mentoring Session</h3>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!sesTitle.trim()) return;
                const grp = myGroups.find((g) => g.id === sesGroup);
                addMentoringSession({
                  title: sesTitle.trim(),
                  schoolId: grp?.schoolId || mySchools[0]?.id,
                  groupId: sesGroup,
                  volunteerId: volunteer.id,
                  date: sesDate,
                  time: sesTime,
                  topic: sesTopic || volunteer.motive,
                  objectives: 'Interactive mentoring and quest check-in.',
                  activities: 'Group discussion and reflection.',
                });
                setSesTitle('');
                setSesTopic('');
              }}
              className="space-y-3"
            >
              <input
                type="text"
                required
                value={sesTitle}
                onChange={(e) => setSesTitle(e.target.value)}
                placeholder="Session Title"
                className="w-full p-2.5 rounded-xl border border-slate-200 text-sm"
              />
              <select
                value={sesGroup}
                onChange={(e) => setSesGroup(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-slate-200 text-sm"
              >
                {myGroups.map((g) => (
                  <option key={g.id} value={g.id}>{g.name}</option>
                ))}
              </select>
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="date"
                  value={sesDate}
                  onChange={(e) => setSesDate(e.target.value)}
                  className="p-2.5 rounded-xl border border-slate-200 text-sm"
                />
                <input
                  type="text"
                  value={sesTime}
                  onChange={(e) => setSesTime(e.target.value)}
                  className="p-2.5 rounded-xl border border-slate-200 text-sm"
                />
              </div>
              <input
                type="text"
                value={sesTopic}
                onChange={(e) => setSesTopic(e.target.value)}
                placeholder="Mentoring Topic"
                className="w-full p-2.5 rounded-xl border border-slate-200 text-sm"
              />
              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-[#10B981] text-white text-sm font-semibold cursor-pointer"
              >
                Schedule Session
              </button>
            </form>
          </div>

          <div className="bg-white rounded-3xl p-6 border border-slate-200/80 space-y-3">
            <h3 className="text-lg font-bold text-slate-900 mb-2">My Sessions</h3>
            {mySessions.map((ses) => (
              <div key={ses.id} className="p-4 rounded-2xl bg-[#F8FAF9] border border-slate-100">
                <div className="flex justify-between items-center">
                  <p className="font-bold text-sm text-slate-900">{ses.title}</p>
                  <span className="text-xs px-2.5 py-0.5 rounded-full bg-[#E0F2FE] text-sky-800 font-semibold">
                    {ses.status}
                  </span>
                </div>
                <p className="text-xs text-slate-500 mt-1">{ses.date} • {ses.time} • {ses.topic}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'attendance' && (
        <div className="bg-white rounded-3xl p-6 border border-slate-200/80 max-w-2xl">
          <h3 className="text-lg font-bold text-slate-900 mb-4">Mark Session Attendance</h3>
          <select
            value={selectedSesId}
            onChange={(e) => setSelectedSesId(e.target.value)}
            className="w-full p-2.5 rounded-xl border border-slate-200 text-sm mb-4"
          >
            {mySessions.map((ses) => (
              <option key={ses.id} value={ses.id}>{ses.title} ({ses.date})</option>
            ))}
          </select>

          <div className="space-y-3">
            {myStudents.map((stu) => {
              const existing = data.attendance.find(
                (a) => a.sessionId === selectedSesId && a.studentId === stu.id
              );
              const currentStatus = attDraft[stu.id] || existing?.status || 'Present';
              return (
                <div key={stu.id} className="flex items-center justify-between p-3 rounded-2xl bg-[#F8FAF9]">
                  <span className="text-sm font-semibold text-slate-800">{stu.name}</span>
                  <div className="flex gap-1.5">
                    {['Present', 'Late', 'Absent'].map((st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => setAttDraft((p) => ({ ...p, [stu.id]: st }))}
                        className={`px-3 py-1 rounded-lg text-xs font-semibold cursor-pointer ${
                          currentStatus === st
                            ? 'bg-[#10B981] text-white'
                            : 'bg-white border border-slate-200 text-slate-600'
                        }`}
                      >
                        {st}
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          <button
            onClick={() => {
              const records = myStudents.map((stu) => {
                const existing = data.attendance.find(
                  (a) => a.sessionId === selectedSesId && a.studentId === stu.id
                );
                return {
                  studentId: stu.id,
                  status: attDraft[stu.id] || existing?.status || 'Present',
                };
              });
              saveAttendance(selectedSesId, records);
            }}
            className="mt-5 px-6 py-2.5 rounded-xl bg-[#10B981] text-white text-sm font-semibold cursor-pointer"
          >
            Save Attendance
          </button>
        </div>
      )}

      {activeTab === 'feedback' && (
        <div className="bg-white rounded-3xl p-6 border border-slate-200/80 max-w-xl">
          <h3 className="text-lg font-bold text-slate-900 mb-4">Submit Group / Session Observation</h3>
          <textarea
            rows={4}
            value={fbText}
            onChange={(e) => setFbText(e.target.value)}
            placeholder="Enter observations, challenges faced, or suggestions..."
            className="w-full p-3 rounded-xl border border-slate-200 text-sm mb-3"
          />
          <button
            onClick={() => {
              if (!fbText.trim()) return;
              addFeedback({
                fromRole: 'volunteer',
                fromId: volunteer.id,
                fromName: volunteer.name,
                targetType: 'group',
                targetId: myGroups[0]?.id || 'general',
                rating: 5,
                comment: fbText.trim(),
              });
              setFbText('');
            }}
            className="px-5 py-2.5 rounded-xl bg-[#10B981] text-white text-sm font-semibold cursor-pointer"
          >
            Save Observation
          </button>
        </div>
      )}

      {activeTab === 'reports' && (
        <div className="bg-card rounded-card p-6 border border-rule space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-semibold text-ink">Volunteer Reports &amp; Student Statistics</h3>
              <p className="text-sm text-muted">
                All students in your track with their quest marks and participation statistics.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                onClick={handleExportCSV}
                className="hm-btn hm-btn--primary text-sm"
              >
                <Download className="w-4 h-4" /> Export Student Report (CSV)
              </button>
              <button
                onClick={() => window.print()}
                className="hm-btn text-sm"
              >
                Print / Save PDF
              </button>
            </div>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={myStudents.map((stu) => {
                  const subs = mySubmissions.filter((s) => s.studentId === stu.id);
                  const q1 = subs.find((s) => s.questId.endsWith('-q1'));
                  const q2 = subs.find((s) => s.questId.endsWith('-q2'));
                  const q3 = subs.find((s) => s.questId.endsWith('-q3'));
                  return {
                    name: stu.name,
                    'Quest 1 (20m)': Number(q1?.score) || 0,
                    'Quest 2 (10m)': Number(q2?.score) || 0,
                    'Quest 3 (20m)': Number(q3?.score) || 0,
                  };
                })}
              >
                <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                <YAxis domain={[0, 20]} tick={{ fontSize: 12 }} />
                <Tooltip />
                <Legend />
                <Bar dataKey="Quest 1 (20m)" fill="#166534" radius={[4, 4, 0, 0]} />
                <Bar dataKey="Quest 2 (10m)" fill="#1D4ED8" radius={[4, 4, 0, 0]} />
                <Bar dataKey="Quest 3 (20m)" fill="#B45309" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left border-collapse">
              <thead>
                <tr className="border-b border-rule text-muted">
                  <th className="py-2.5 pr-4 font-semibold">Student Name</th>
                  <th className="py-2.5 pr-4 font-semibold">Class</th>
                  <th className="py-2.5 pr-4 font-semibold">Quests Done</th>
                  <th className="py-2.5 pr-4 font-semibold">Total Marks</th>
                  <th className="py-2.5 font-semibold">XP</th>
                </tr>
              </thead>
              <tbody>
                {myStudents.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="py-6 text-center text-muted">
                      No students in your track yet.
                    </td>
                  </tr>
                ) : (
                  myStudents.map((stu) => {
                    const subs = mySubmissions.filter((s) => s.studentId === stu.id);
                    const totalMarks = subs.reduce((acc, s) => acc + (Number(s.score) || 0), 0);
                    return (
                      <tr key={stu.id} className="border-b border-rule/60">
                        <td className="py-2.5 pr-4 font-medium text-ink">{stu.name}</td>
                        <td className="py-2.5 pr-4 text-ink-2">{stu.className || stu.grade || '-'}</td>
                        <td className="py-2.5 pr-4 tabular-nums text-ink-2">{subs.length} / 3</td>
                        <td className="py-2.5 pr-4 font-semibold text-ink tabular-nums">{totalMarks} / 50</td>
                        <td className="py-2.5 tabular-nums text-ink-2">{stu.xp || 0}</td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'profile' && (
        <div className="bg-white rounded-3xl p-6 border border-slate-200/80 max-w-xl space-y-2 text-sm">
          <h3 className="text-lg font-bold text-slate-900 mb-3">Volunteer Profile</h3>
          <p><span className="text-slate-500">Name:</span> <strong>{volunteer.name}</strong></p>
          <p><span className="text-slate-500">Email:</span> <strong>{volunteer.email}</strong></p>
          <p><span className="text-slate-500">Motive:</span> <strong>{volunteer.motive}</strong></p>
          <p><span className="text-slate-500">Bio:</span> {volunteer.bio}</p>
        </div>
      )}
    </PortalLayout>
  );
}
