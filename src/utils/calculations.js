export function calcParticipationRate(students) {
  if (!students || students.length === 0) return 0;
  const active = students.filter((s) => s.active).length;
  return Math.round((active / students.length) * 100);
}

export function calcAttendanceRate(attendanceRecords) {
  if (!attendanceRecords || attendanceRecords.length === 0) return 0;
  const present = attendanceRecords.filter((a) => a.status === 'Present').length;
  return Math.round((present / attendanceRecords.length) * 100);
}

export function calcQuestCompletionRate(submissions, assignments, students) {
  if (!assignments || assignments.length === 0 || !students || students.length === 0) return 0;
  // Total expected quest-student pairs from assignments
  let totalExpected = 0;
  assignments.forEach((a) => {
    const groupStudents = students.filter((s) => s.groupId === a.groupId);
    totalExpected += groupStudents.length;
  });
  if (totalExpected === 0) return 0;
  const completed = submissions.filter((s) => s.status === 'approved').length;
  return Math.min(100, Math.round((completed / totalExpected) * 100));
}

export function calcNormalizedSkillGain(baseline, post, maxScore = 5) {
  if (baseline >= maxScore) {
    return post >= maxScore ? 100 : 0;
  }
  const gain = ((post - baseline) / (maxScore - baseline)) * 100;
  return Math.round(gain);
}

export function calcAverageSkillImprovement(assessments) {
  if (!assessments || assessments.length === 0) return 0;
  const studentIds = [...new Set(assessments.map((a) => a.studentId))];
  const gains = [];

  studentIds.forEach((sid) => {
    const base = assessments.find((a) => a.studentId === sid && a.type === 'baseline');
    const fin = assessments.find((a) => a.studentId === sid && a.type === 'final');
    if (base && fin) {
      const keys = Object.keys(base.scores);
      const baseAvg = keys.reduce((acc, k) => acc + base.scores[k], 0) / keys.length;
      const finAvg = keys.reduce((acc, k) => acc + fin.scores[k], 0) / keys.length;
      gains.push(calcNormalizedSkillGain(baseAvg, finAvg, 5));
    }
  });

  if (gains.length === 0) return 0;
  return Math.round(gains.reduce((a, b) => a + b, 0) / gains.length);
}

export function calcStudentEngagement(studentId, submissions, attendance, assessments, feedback) {
  const stuSubs = submissions.filter((s) => s.studentId === studentId && s.status === 'approved').length;
  const stuAtt = attendance.filter((a) => a.studentId === studentId);
  const attScore = stuAtt.length > 0 ? (stuAtt.filter((a) => a.status === 'Present').length / stuAtt.length) * 40 : 20;
  const questScore = Math.min(40, stuSubs * 15);
  const hasAsm = assessments.some((a) => a.studentId === studentId) ? 10 : 0;
  const hasFb = feedback.some((f) => f.fromId === studentId) ? 10 : 0;
  return Math.min(100, Math.round(attScore + questScore + hasAsm + hasFb));
}
