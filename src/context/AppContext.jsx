import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import { INITIAL_DATA, DEMO_USERS } from '../data/seedData';

const TOKEN_KEY = 'skillquest_session_token';

function readStoredToken() {
  try {
    // Clean up legacy shared-state key if present
    localStorage.removeItem('skillquest_session_v2');
    const raw = localStorage.getItem(TOKEN_KEY);
    if (!raw || typeof raw !== 'string') return null;
    return raw.trim() || null;
  } catch {
    try {
      localStorage.removeItem(TOKEN_KEY);
    } catch {
      // ignore
    }
    return null;
  }
}

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [data, setData] = useState(() => ({
    ...INITIAL_DATA,
    users: DEMO_USERS,
    pendingUsers: [],
  }));

  const [sessionToken, setSessionToken] = useState(() => readStoredToken());
  const [currentUser, setCurrentUser] = useState(null);

  const [toast, setToast] = useState(null);

  useEffect(() => {
    let active = true;
    const loadInitial = async () => {
      try {
        const qRes = await fetch('/api/questions');
        if (qRes.ok && active) {
          const qData = await qRes.json();
          if (Array.isArray(qData.questions) && qData.questions.length > 0) {
            setData((prev) => ({ ...prev, quests: qData.questions }));
          }
        }
      } catch {
        // Keep seed questions if offline
      }

      if (!sessionToken) return;
      try {
        const meRes = await fetch('/api/auth/me', {
          headers: { Authorization: `Bearer ${sessionToken}` },
        });
        if (!meRes.ok) {
          try {
            localStorage.removeItem(TOKEN_KEY);
          } catch {
            // ignore
          }
          if (active) {
            setSessionToken(null);
            setCurrentUser(null);
          }
          return;
        }
        const meData = await meRes.json();
        if (active && meData.user) {
          setCurrentUser(meData.user);
          const subRes = await fetch('/api/submissions/me', {
            headers: { Authorization: `Bearer ${sessionToken}` },
          });
          if (subRes.ok && active) {
            const subData = await subRes.json();
            if (Array.isArray(subData.submissions)) {
              setData((prev) => ({ ...prev, questSubmissions: subData.submissions }));
            }
          }
        }
      } catch {
        // Network error; do not crash
      }
    };
    loadInitial();
    return () => {
      active = false;
    };
  }, [sessionToken]);

  const showToast = (message, type = 'success') => {
    setToast({ id: Date.now(), message, type });
    setTimeout(() => setToast(null), 3500);
  };

  const login = (email, password, expectedRole) => {
    const cleanEmail = email.trim().toLowerCase();
    const pending = (data.pendingUsers || []).find(
      (u) => u.email.toLowerCase() === cleanEmail && u.password === password
    );
    if (pending) {
      return { ok: false, error: 'Your account is pending approval by an Admin or School Volunteer.' };
    }

    const userList = data.users || DEMO_USERS;
    const user = userList.find(
      (u) => u.email.toLowerCase() === cleanEmail && u.password === password
    );
    if (!user) {
      return { ok: false, error: 'Invalid email or password.' };
    }
    if (expectedRole && user.role !== expectedRole) {
      return { ok: false, error: `Please use the ${user.role} login portal for this account.` };
    }
    setCurrentUser(user);
    showToast(`Welcome back, ${user.name}!`);
    return { ok: true, user };
  };

  const registerUser = ({ role, name, email, password, schoolId, classLevel, trackId, motive }) => {
    const cleanEmail = email.trim().toLowerCase();
    const existsInUsers = (data.users || DEMO_USERS).some((u) => u.email.toLowerCase() === cleanEmail);
    const existsInPending = (data.pendingUsers || []).some((u) => u.email.toLowerCase() === cleanEmail);
    if (existsInUsers || existsInPending) {
      return { ok: false, error: 'An account with this email already exists or is pending approval.' };
    }

    const newPending = {
      id: `pend-${Date.now()}`,
      role,
      name: name.trim(),
      email: cleanEmail,
      password,
      schoolId,
      classLevel: classLevel || 'Class 8',
      trackId: trackId || 'builders',
      motive: motive || 'STEM Literacy',
      requestedAt: new Date().toISOString().slice(0, 10),
    };

    setData((prev) => ({
      ...prev,
      pendingUsers: [newPending, ...(prev.pendingUsers || [])],
    }));
    showToast('Registration submitted! Awaiting approval.');
    return { ok: true };
  };

  const approvePendingUser = (pendingId) => {
    setData((prev) => {
      const pend = (prev.pendingUsers || []).find((p) => p.id === pendingId);
      if (!pend) return prev;

      const remainingPending = prev.pendingUsers.filter((p) => p.id !== pendingId);
      let newStudents = prev.students;
      let newVolunteers = prev.volunteers;
      let profileId = '';

      if (pend.role === 'student') {
        profileId = `stu-${Date.now()}`;
        const group = prev.studentGroups.find((g) => g.trackId === pend.trackId) || prev.studentGroups.find((g) => g.schoolId === pend.schoolId) || prev.studentGroups[0];
        newStudents = [
          ...prev.students,
          {
            id: profileId,
            name: pend.name,
            classLevel: pend.classLevel,
            schoolId: pend.schoolId,
            groupId: group?.id || 'grp-1',
            trackId: pend.trackId,
            xp: 0,
            level: 1,
            streak: 0,
            badges: [],
            active: true,
          },
        ];
      } else if (pend.role === 'volunteer') {
        profileId = `vol-${Date.now()}`;
        const sch = prev.schools.find((s) => s.id === pend.schoolId);
        newVolunteers = [
          ...prev.volunteers,
          {
            id: profileId,
            name: pend.name,
            email: pend.email,
            schoolIds: [pend.schoolId],
            locationId: sch?.locationId || 'loc-1',
            motive: pend.motive,
            joinedAt: new Date().toISOString().slice(0, 10),
            bio: 'Newly approved community mentor.',
          },
        ];
      }

      const newUser = {
        id: `u-${Date.now()}`,
        email: pend.email,
        password: pend.password,
        role: pend.role,
        name: pend.name,
        profileId,
      };

      return {
        ...prev,
        pendingUsers: remainingPending,
        students: newStudents,
        volunteers: newVolunteers,
        users: [...(prev.users || DEMO_USERS), newUser],
      };
    });
    showToast('User approved and activated!');
  };

  const rejectPendingUser = (pendingId) => {
    setData((prev) => ({
      ...prev,
      pendingUsers: (prev.pendingUsers || []).filter((p) => p.id !== pendingId),
    }));
    showToast('Registration request rejected.', 'info');
  };

  const demoLogin = (role) => {
    const user = DEMO_USERS.find((u) => u.role === role);
    if (user) {
      setCurrentUser(user);
      showToast(`Signed in as Demo ${role.charAt(0).toUpperCase() + role.slice(1)}`);
      return user;
    }
    return null;
  };

  const logout = () => {
    if (sessionToken) {
      fetch('/api/auth/logout', {
        method: 'POST',
        headers: { Authorization: `Bearer ${sessionToken}` },
      }).catch(() => {});
    }
    try {
      localStorage.removeItem(TOKEN_KEY);
    } catch {
      // ignore
    }
    setSessionToken(null);
    setCurrentUser(null);
    showToast('Signed out successfully', 'info');
  };

  const resetDemoData = () => {
    setData(INITIAL_DATA);
    showToast('Demo data reset to initial state', 'info');
  };

  // Student submits a quest
  const submitQuest = (questId, studentId, responseText, score = null) => {
    const newSub = {
      id: `sub-${Date.now()}`,
      questId,
      studentId,
      status: 'pending',
      submittedAt: new Date().toISOString().slice(0, 10),
      response: responseText,
      score,
      rubricScore: null,
      volunteerComment: '',
    };
    setData((prev) => {
      const next = {
        ...prev,
        questSubmissions: [newSub, ...(prev.questSubmissions || [])],
      };
      fetch('/api/state', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(next),
      }).catch(() => {});
      return next;
    });
    showToast('Quest submitted for volunteer review!');
  };

  // Volunteer reviews a submission
  const reviewSubmission = (submissionId, status, rubricScore, volunteerComment) => {
    setData((prev) => {
      const sub = prev.questSubmissions.find((s) => s.id === submissionId);
      const quest = sub ? prev.quests.find((q) => q.id === sub.questId) : null;
      const wasApproved = sub?.status === 'approved';

      const updatedSubs = prev.questSubmissions.map((s) =>
        s.id === submissionId ? { ...s, status, rubricScore, volunteerComment } : s
      );

      let updatedStudents = prev.students;
      if (status === 'approved' && !wasApproved && sub && quest) {
        updatedStudents = prev.students.map((stu) => {
          if (stu.id !== sub.studentId) return stu;
          const newXp = stu.xp + quest.xpReward;
          const newLevel = Math.floor(newXp / 150) + 1;
          const newBadges =
            quest.badgeId && !stu.badges.includes(quest.badgeId)
              ? [...stu.badges, quest.badgeId]
              : stu.badges;
          return { ...stu, xp: newXp, level: newLevel, badges: newBadges };
        });
      }

      return { ...prev, questSubmissions: updatedSubs, students: updatedStudents };
    });
    showToast(status === 'approved' ? 'Submission approved & XP awarded!' : 'Revision requested.');
  };

  // Student submits assessment
  const submitAssessment = (studentId, type, scores) => {
    const newAsm = {
      id: `asm-${Date.now()}`,
      studentId,
      type,
      date: new Date().toISOString().slice(0, 10),
      scores,
    };
    setData((prev) => ({
      ...prev,
      assessments: [...prev.assessments.filter((a) => !(a.studentId === studentId && a.type === type)), newAsm],
    }));
    showToast(`${type === 'baseline' ? 'Baseline' : 'Final'} assessment saved!`);
  };

  // Volunteer creates & assigns a quest
  const createAndAssignQuest = (questPayload, groupId, volunteerId, deadline) => {
    const newQuest = {
      id: `q-${Date.now()}`,
      ...questPayload,
    };
    const newAssign = {
      id: `qa-${Date.now()}`,
      questId: newQuest.id,
      groupId,
      assignedBy: volunteerId,
      deadline,
    };
    setData((prev) => ({
      ...prev,
      quests: [newQuest, ...prev.quests],
      questAssignments: [newAssign, ...prev.questAssignments],
    }));
    showToast('Custom quest created and assigned to group!');
  };

  // Volunteer schedules a mentoring session
  const addMentoringSession = (sessionPayload) => {
    const newSes = {
      id: `ses-${Date.now()}`,
      status: 'Upcoming',
      observations: '',
      ...sessionPayload,
    };
    setData((prev) => ({
      ...prev,
      mentoringSessions: [newSes, ...prev.mentoringSessions],
    }));
    showToast('Mentoring session scheduled!');
  };

  // Volunteer saves attendance for a session
  const saveAttendance = (sessionId, records) => {
    setData((prev) => {
      const filtered = prev.attendance.filter((a) => a.sessionId !== sessionId);
      const newRecords = records.map((r, idx) => ({
        id: `att-${Date.now()}-${idx}`,
        sessionId,
        studentId: r.studentId,
        status: r.status,
      }));
      return { ...prev, attendance: [...filtered, ...newRecords] };
    });
    showToast('Attendance saved!');
  };

  // Add feedback
  const addFeedback = (fbPayload) => {
    const newFb = {
      id: `fb-${Date.now()}`,
      createdAt: new Date().toISOString().slice(0, 10),
      ...fbPayload,
    };
    setData((prev) => ({
      ...prev,
      feedback: [newFb, ...prev.feedback],
    }));
    showToast('Feedback submitted!');
  };

  // Admin: Add school
  const addSchool = (schoolPayload) => {
    const newSchool = { id: `sch-${Date.now()}`, status: 'Active', ...schoolPayload };
    setData((prev) => ({ ...prev, schools: [...prev.schools, newSchool] }));
    showToast('School added!');
  };

  // Admin: Toggle school status
  const toggleSchoolStatus = (schoolId) => {
    setData((prev) => ({
      ...prev,
      schools: prev.schools.map((s) =>
        s.id === schoolId ? { ...s, status: s.status === 'Active' ? 'Inactive' : 'Active' } : s
      ),
    }));
    showToast('School status updated');
  };

  // Admin: Add volunteer
  const addVolunteer = (volPayload) => {
    const newVol = {
      id: `vol-${Date.now()}`,
      joinedAt: new Date().toISOString().slice(0, 10),
      ...volPayload,
    };
    setData((prev) => ({ ...prev, volunteers: [...prev.volunteers, newVol] }));
    showToast('Volunteer added and assigned!');
  };

  return (
    <AppContext.Provider
      value={{
        data,
        currentUser,
        toast,
        showToast,
        login,
        registerUser,
        approvePendingUser,
        rejectPendingUser,
        demoLogin,
        logout,
        resetDemoData,
        submitQuest,
        reviewSubmission,
        submitAssessment,
        createAndAssignQuest,
        addMentoringSession,
        saveAttendance,
        addFeedback,
        addSchool,
        toggleSchoolStatus,
        addVolunteer,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
