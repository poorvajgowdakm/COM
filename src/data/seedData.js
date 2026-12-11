export const COURSE_OUTCOMES = [];

export const LEARNING_TRACKS = [
  {
    id: 'explorers',
    name: 'Explorers',
    ageGroup: 'Classes 5–7',
    tagline: 'Curiosity, kindness & foundational habits',
    color: '#166534',
    bg: '#DCFCE7',
    topics: [
      'Basic communication',
      'Teamwork',
      'Environmental awareness',
      'Personal hygiene and safety',
    ],
  },
  {
    id: 'builders',
    name: 'Builders',
    ageGroup: 'Classes 8–10',
    tagline: 'Leadership, critical thinking & community action',
    color: '#1D4ED8',
    bg: '#DBEAFE',
    topics: [
      'Leadership',
      'Public speaking',
      'Critical thinking',
      'Digital safety',
    ],
  },
  {
    id: 'pathfinders',
    name: 'Pathfinders',
    ageGroup: 'Post Class 10',
    tagline: 'Career readiness, financial literacy & project design',
    color: '#6D28D9',
    bg: '#EDE9FE',
    topics: [
      'Career awareness',
      'Interview preparation',
      'Financial literacy',
      'Communication',
    ],
  },
];

export const BADGES = [
  { id: 'b1', name: 'First Quest', description: 'Completed your very first learning quest', icon: 'Sparkles', color: '#166534', bg: '#DCFCE7' },
  { id: 'b2', name: 'Team Player', description: 'Completed Teamwork & Respect', icon: 'Users', color: '#1D4ED8', bg: '#DBEAFE' },
  { id: 'b3', name: 'Math Solver', description: 'Completed Maths in Words', icon: 'Lightbulb', color: '#B45309', bg: '#FEF3C7' },
  { id: 'b4', name: 'Safe AI Star', description: 'Completed Predict the Output & Safe AI Use', icon: 'Award', color: '#6D28D9', bg: '#EDE9FE' },
];

export const DEMO_USERS = [
  {
    id: 'u-admin',
    name: 'Preetham M S',
    email: 'preethamms@mail',
    password: 'skill@123',
    role: 'admin',
  },
  {
    id: 'u-vol-1',
    name: 'Poorvaj Gowda K M',
    email: 'poorvajgowdakm@mail',
    password: 'skill@123',
    role: 'volunteer',
    profileId: 'v1',
    volunteerId: 'v1',
    schoolId: 's1',
  },
  {
    id: 'u-vol-2',
    name: 'S K Jagdeesh',
    email: 'skjagdeesh@mail',
    password: 'skill@123',
    role: 'volunteer',
    profileId: 'v2',
    volunteerId: 'v2',
    schoolId: 's1',
  },
  {
    id: 'u-vol-3',
    name: 'Prajwal Kumar P',
    email: 'prajwalkumarp@mail',
    password: 'skill@123',
    role: 'volunteer',
    profileId: 'v3',
    volunteerId: 'v3',
    schoolId: 's1',
  },
];

const makeExplorersQuests = () => [
  {
    id: 'exp-q1',
    track: 'explorers',
    topic: 'Teamwork',
    title: { en: 'Teamwork & Respect', kn: 'ತಂಡ ಕೆಲಸ ಮತ್ತು ಗೌರವ' },
    description: {
      en: '10 questions · 2 marks each · Total 20 marks',
      kn: '10 ಪ್ರಶ್ನೆಗಳು · ಪ್ರತಿ ಪ್ರಶ್ನೆಗೆ 2 ಅಂಕಗಳು · ಒಟ್ಟು 20 ಅಂಕಗಳು',
    },
    totalMarks: 20,
    languageToggle: true,
    type: 'mcq-quiz',
    sections: [
      {
        heading: { en: 'Teamwork & Respect', kn: 'ತಂಡ ಕೆಲಸ ಮತ್ತು ಗೌರವ' },
        questions: [
          {
            marks: 2,
            text: {
              en: 'A teammate is slow in group work. What should you do?',
              kn: 'ಗುಂಪು ಕೆಲಸದಲ್ಲಿ ನಿಮ್ಮ ಸ್ನೇಹಿತ ನಿಧಾನವಾಗಿದ್ದಾನೆ. ನೀವು ಏನು ಮಾಡಬೇಕು?',
            },
            options: [
              { en: 'Laugh at him', kn: 'ಅವನನ್ನು ನೋಡಿ ನಗುವುದು' },
              { en: 'Help and encourage him', kn: 'ಸಹಾಯ ಮಾಡಿ ಪ್ರೋತ್ಸಾಹಿಸುವುದು' },
              { en: 'Leave the group', kn: 'ಗುಂಪು ಬಿಡುವುದು' },
              { en: 'Ignore him', kn: 'ನಿರ್ಲಕ್ಷಿಸುವುದು' },
            ],
            correct: 1,
          },
          {
            marks: 2,
            text: {
              en: 'When another student is speaking in class, what should you do?',
              kn: 'ತರಗತಿಯಲ್ಲಿ ಇನ್ನೊಬ್ಬ ವಿದ್ಯಾರ್ಥಿ ಮಾತನಾಡುವಾಗ ನೀವು ಏನು ಮಾಡಬೇಕು?',
            },
            options: [
              { en: 'Listen quietly and wait for your turn', kn: 'ಶಾಂತವಾಗಿ ಕೇಳಿ ನಿಮ್ಮ ಸರದಿಗಾಗಿ ಕಾಯಿರಿ' },
              { en: 'Talk loudly over them', kn: 'ಅವರ ಮೇಲೆ ಜೋರಾಗಿ ಮಾತನಾಡಿ' },
              { en: 'Walk away', kn: 'ದೂರ ನಡೆಯಿರಿ' },
              { en: 'Make fun of them', kn: 'ಅವರನ್ನು ಗೇಲಿ ಮಾಡಿ' },
            ],
            correct: 0,
          },
          {
            marks: 2,
            text: {
              en: 'Your team wins a prize for a project. Who should get the credit?',
              kn: 'ನಿಮ್ಮ ತಂಡವು ಪ್ರಾಜೆಕ್ಟ್‌ಗೆ ಬಹುಮಾನ ಗೆದ್ದಿದೆ. ಯಾರಿಗೆ ಶ್ರೇಯಸ್ಸು ಸಿಗಬೇಕು?',
            },
            options: [
              { en: 'Only the team leader', kn: 'ಕೇವಲ ತಂಡದ ನಾಯಕನಿಗೆ' },
              { en: 'Only the fastest student', kn: 'ಕೇವಲ ವೇಗವಾಗಿ ಮಾಡಿದವರಿಗೆ' },
              { en: 'All team members together', kn: 'ಎಲ್ಲಾ ತಂಡದ ಸದಸ್ಯರಿಗೆ ಒಟ್ಟಾಗಿ' },
              { en: 'Nobody', kn: 'ಯಾರಿಗೂ ಇಲ್ಲ' },
            ],
            correct: 2,
          },
          {
            marks: 2,
            text: {
              en: 'Two friends in your group disagree on an idea. What is best?',
              kn: 'ನಿಮ್ಮ ಗುಂಪಿನ ಇಬ್ಬರು ಸ್ನೇಹಿತರು ಒಂದು ಆಲೋಚನೆಯ ಬಗ್ಗೆ ಒಪ್ಪುವುದಿಲ್ಲ. ಏನು ಮಾಡುವುದು ಉತ್ತಮ?',
            },
            options: [
              { en: 'Shout at each other', kn: 'ಒಬ್ಬರಿಗೊಬ್ಬರು ಕೂಗಾಡುವುದು' },
              { en: 'Talk calmly and listen to both sides', kn: 'ಶಾಂತವಾಗಿ ಮಾತನಾಡಿ ಇಬ್ಬರ ಮಾತನ್ನು ಕೇಳುವುದು' },
              { en: 'Stop working completely', kn: 'ಕೆಲಸವನ್ನು ಸಂಪೂರ್ಣವಾಗಿ ನಿಲ್ಲಿಸುವುದು' },
              { en: 'Push each other', kn: 'ಒಬ್ಬರನ್ನೊಬ್ಬರು ತಳ್ಳುವುದು' },
            ],
            correct: 1,
          },
          {
            marks: 2,
            text: {
              en: 'A teammate makes a small mistake. How should you respond?',
              kn: 'ನಿಮ್ಮ ತಂಡದ ಸದಸ್ಯರು ಸಣ್ಣ ತಪ್ಪು ಮಾಡಿದ್ದಾರೆ. ನೀವು ಹೇಗೆ ಪ್ರತಿಕ್ರಿಯಿಸಬೇಕು?',
            },
            options: [
              { en: 'Blame them in front of everyone', kn: 'ಎಲ್ಲರ ಮುಂದೆ ಅವರನ್ನು ದೂಷಿಸುವುದು' },
              { en: 'Help them fix it politely', kn: 'ನಯವಾಗಿ ಸರಿಪಡಿಸಲು ಸಹಾಯ ಮಾಡುವುದು' },
              { en: 'Tease them', kn: 'ಅವರನ್ನು ಕಿಚಾಯಿಸುವುದು' },
              { en: 'Tell them to leave', kn: 'ಹೋಗಲು ಹೇಳುವುದು' },
            ],
            correct: 1,
          },
          {
            marks: 2,
            text: {
              en: 'If someone shares a different idea, what should you do?',
              kn: 'ಯಾರಾದರೂ ಬೇರೆ ಆಲೋಚನೆಯನ್ನು ಹಂಚಿಕೊಂಡರೆ ನೀವು ಏನು ಮಾಡಬೇಕು?',
            },
            options: [
              { en: 'Respect their idea and discuss it', kn: 'ಅವರ ಆಲೋಚನೆಯನ್ನು ಗೌರವಿಸಿ ಚರ್ಚಿಸಿ' },
              { en: 'Laugh at the idea', kn: 'ಆಲೋಚನೆಯನ್ನು ನೋಡಿ ನಗಿರಿ' },
              { en: 'Say it is useless', kn: 'ಅದು ಉಪಯೋಗವಿಲ್ಲ ಎಂದು ಹೇಳಿ' },
              { en: 'Refuse to listen', kn: 'ಕೇಳಲು ನಿರಾಕರಿಸಿ' },
            ],
            correct: 0,
          },
          {
            marks: 2,
            text: {
              en: 'How should work be divided in a 4-member team?',
              kn: '4 ಜನರ ತಂಡದಲ್ಲಿ ಕೆಲಸವನ್ನು ಹೇಗೆ ಹಂಚಿಕೊಳ್ಳಬೇಕು?',
            },
            options: [
              { en: 'One person does everything', kn: 'ಒಬ್ಬರೇ ಎಲ್ಲಾ ಕೆಲಸ ಮಾಡುವುದು' },
              { en: 'Divide tasks fairly among all 4', kn: 'ಎಲ್ಲಾ 4 ಜನರಿಗೆ ನ್ಯಾಯವಾಗಿ ಹಂಚುವುದು' },
              { en: 'Nobody does anything', kn: 'ಯಾರೂ ಏನೂ ಮಾಡದಿರುವುದು' },
              { en: 'Only 2 people work', kn: 'ಕೇವಲ 2 ಜನರು ಮಾತ್ರ ಕೆಲಸ ಮಾಡುವುದು' },
            ],
            correct: 1,
          },
          {
            marks: 2,
            text: {
              en: 'When you realize you made a mistake in a group, what should you do?',
              kn: 'ಗುಂಪಿನಲ್ಲಿ ನೀವು ತಪ್ಪು ಮಾಡಿದ್ದೀರಿ ಎಂದು ತಿಳಿದಾಗ ಏನು ಮಾಡಬೇಕು?',
            },
            options: [
              { en: 'Hide it', kn: 'ಅದನ್ನು ಮುಚ್ಚಿಡಿ' },
              { en: 'Blame someone else', kn: 'ಬೇರೆಯವರ ಮೇಲೆ ದೋಷ ಹಾಕಿ' },
              { en: 'Say sorry and correct it', kn: 'ಕ್ಷಮೆ ಕೇಳಿ ಸರಿಪಡಿಸಿ' },
              { en: 'Get angry', kn: 'ಕೋಪಗೊಳ್ಳಿ' },
            ],
            correct: 2,
          },
          {
            marks: 2,
            text: {
              en: 'If a quarrel in a team cannot be solved, what should you do?',
              kn: 'ತಂಡದ ಜಗಳವನ್ನು ಬಗೆಹರಿಸಲು ಸಾಧ್ಯವಾಗದಿದ್ದರೆ ಏನು ಮಾಡಬೇಕು?',
            },
            options: [
              { en: 'Fight', kn: 'ಜಗಳವಾಡಿ' },
              { en: 'Ask a teacher or mentor for help', kn: 'ಶಿಕ್ಷಕರು ಅಥವಾ ಮಾರ್ಗದರ್ಶಕರ ಸಹಾಯ ಕೇಳಿ' },
              { en: 'Break things', kn: 'ವಸ್ತುಗಳನ್ನು ಒಡೆಯಿರಿ' },
              { en: 'Walk out of school', kn: 'ಶಾಲೆಯಿಂದ ಹೊರನಡೆಯಿರಿ' },
            ],
            correct: 1,
          },
          {
            marks: 2,
            text: {
              en: 'Working well with colleagues in the future requires:',
              kn: 'ಭವಿಷ್ಯದಲ್ಲಿ ಸಹೋದ್ಯೋಗಿಗಳೊಂದಿಗೆ ಚೆನ್ನಾಗಿ ಕೆಲಸ ಮಾಡಲು ಏನು ಬೇಕು?',
            },
            options: [
              { en: 'Respect and clear communication', kn: 'ಗೌರವ ಮತ್ತು ಸ್ಪಷ್ಟ ಮಾತುಕತೆ' },
              { en: 'Always working alone', kn: 'ಯಾವಾಗಲೂ ಒಬ್ಬರೇ ಕೆಲಸ ಮಾಡುವುದು' },
              { en: 'Never listening to others', kn: 'ಇತರರ ಮಾತನ್ನು ಕೇಳದಿರುವುದು' },
              { en: 'Competing unfairly', kn: 'ಅನ್ಯಾಯವಾಗಿ ಸ್ಪರ್ಧಿಸುವುದು' },
            ],
            correct: 0,
          },
        ],
      },
    ],
  },
  {
    id: 'exp-q2',
    track: 'explorers',
    topic: 'Basic communication',
    title: { en: 'Maths in Words', kn: 'ಪದಗಳಲ್ಲಿ ಗಣಿತ' },
    description: {
      en: '5 word problems · 2 marks each · Total 10 marks',
      kn: '5 ಪದಗಳ ಲೆಕ್ಕಗಳು · ಪ್ರತಿ ಪ್ರಶ್ನೆಗೆ 2 ಅಂಕಗಳು · ಒಟ್ಟು 10 ಅಂಕಗಳು',
    },
    totalMarks: 10,
    languageToggle: true,
    type: 'mcq-quiz',
    sections: [
      {
        heading: { en: 'Maths in Words', kn: 'ಪದಗಳಲ್ಲಿ ಗಣಿತ' },
        questions: [
          {
            marks: 2,
            text: {
              en: 'Ravi has 12 pencils and gives 5 to a friend. How many pencils are left?',
              kn: 'ರವಿ ಬಳಿ 12 ಪೆನ್ಸಿಲ್‌ಗಳಿವೆ. ಅವನು 5 ಪೆನ್ಸಿಲ್‌ಗಳನ್ನು ಸ್ನೇಹಿತನಿಗೆ ಕೊಡುತ್ತಾನೆ. ಎಷ್ಟು ಉಳಿದಿವೆ?',
            },
            options: [
              { en: '5', kn: '5' },
              { en: '7', kn: '7' },
              { en: '8', kn: '8' },
              { en: '17', kn: '17' },
            ],
            correct: 1,
          },
          {
            marks: 2,
            text: {
              en: 'There are 4 benches with 5 students on each bench. How many students in total?',
              kn: '4 ಬೆಂಚ್‌ಗಳಿವೆ ಮತ್ತು ಪ್ರತಿ ಬೆಂಚ್‌ನಲ್ಲಿ 5 ವಿದ್ಯಾರ್ಥಿಗಳಿದ್ದಾರೆ. ಒಟ್ಟು ಎಷ್ಟು ವಿದ್ಯಾರ್ಥಿಗಳಿದ್ದಾರೆ?',
            },
            options: [
              { en: '9', kn: '9' },
              { en: '15', kn: '15' },
              { en: '20', kn: '20' },
              { en: '25', kn: '25' },
            ],
            correct: 2,
          },
          {
            marks: 2,
            text: {
              en: '2 kg of rice costs ₹60. What is the price of 1 kg of rice?',
              kn: '2 ಕೆ.ಜಿ ಅಕ್ಕಿಯ ಬೆಲೆ ₹60. 1 ಕೆ.ಜಿ ಅಕ್ಕಿಯ ಬೆಲೆ ಎಷ್ಟು?',
            },
            options: [
              { en: '₹20', kn: '₹20' },
              { en: '₹30', kn: '₹30' },
              { en: '₹40', kn: '₹40' },
              { en: '₹120', kn: '₹120' },
            ],
            correct: 1,
          },
          {
            marks: 2,
            text: {
              en: 'Sheela walks 3 km in the morning and 2 km in the evening. How many km in total?',
              kn: 'ಶೀಲಾ ಬೆಳಿಗ್ಗೆ 3 ಕಿ.ಮೀ ಮತ್ತು ಸಂಜೆ 2 ಕಿ.ಮೀ ನಡೆಯುತ್ತಾಳೆ. ಒಟ್ಟು ಎಷ್ಟು ಕಿ.ಮೀ?',
            },
            options: [
              { en: '1 km', kn: '1 ಕಿ.ಮೀ' },
              { en: '5 km', kn: '5 ಕಿ.ಮೀ' },
              { en: '6 km', kn: '6 ಕಿ.ಮೀ' },
              { en: '4 km', kn: '4 ಕಿ.ಮೀ' },
            ],
            correct: 1,
          },
          {
            marks: 2,
            text: {
              en: '20 sweets are shared equally among 4 children. How many does each child get?',
              kn: '20 ಸಿಹಿತಿಂಡಿಗಳನ್ನು 4 ಮಕ್ಕಳಿಗೆ ಸಮನಾಗಿ ಹಂಚಲಾಗಿದೆ. ಪ್ರತಿಯೊಬ್ಬರಿಗೆ ಎಷ್ಟು ಸಿಗುತ್ತದೆ?',
            },
            options: [
              { en: '4', kn: '4' },
              { en: '5', kn: '5' },
              { en: '6', kn: '6' },
              { en: '16', kn: '16' },
            ],
            correct: 1,
          },
        ],
      },
    ],
  },
  {
    id: 'exp-q3',
    track: 'explorers',
    topic: 'Personal hygiene and safety',
    title: { en: 'Predict the Output & Safe AI Use', kn: 'ಔಟ್‌ಪುಟ್ ಊಹಿಸಿ ಮತ್ತು ಸುರಕ್ಷಿತ AI ಬಳಕೆ' },
    description: {
      en: '10 questions (5 code + 5 safe AI) · 2 marks each · Total 20 marks',
      kn: '10 ಪ್ರಶ್ನೆಗಳು (5 ಕೋಡ್ + 5 ಸುರಕ್ಷಿತ AI) · ಪ್ರತಿ ಪ್ರಶ್ನೆಗೆ 2 ಅಂಕಗಳು · ಒಟ್ಟು 20 ಅಂಕಗಳು',
    },
    totalMarks: 20,
    languageToggle: true,
    type: 'mcq-quiz',
    sections: [
      {
        heading: { en: 'Part A: Predict the Output', kn: 'ಭಾಗ A: ಔಟ್‌ಪುಟ್ ಊಹಿಸಿ' },
        questions: [
          {
            marks: 2,
            text: { en: 'Predict the output of this code.', kn: 'ಈ ಕೋಡ್‌ನ ಔಟ್‌ಪುಟ್ ಏನಾಗುತ್ತದೆ ಎಂದು ಊಹಿಸಿ.' },
            code: 'a = 2\nb = 3\nc = a + b\nprint(c)',
            options: [
              { en: '23', kn: '23' },
              { en: '5', kn: '5' },
              { en: 'a + b', kn: 'a + b' },
              { en: 'Error', kn: 'ದೋಷ' },
            ],
            correct: 1,
          },
          {
            marks: 2,
            text: { en: 'Predict the output of this code.', kn: 'ಈ ಕೋಡ್‌ನ ಔಟ್‌ಪುಟ್ ಏನಾಗುತ್ತದೆ ಎಂದು ಊಹಿಸಿ.' },
            code: 'x = 10\ny = 4\nz = x - y\nprint(z)',
            options: [
              { en: '14', kn: '14' },
              { en: '6', kn: '6' },
              { en: '4', kn: '4' },
              { en: '10', kn: '10' },
            ],
            correct: 1,
          },
          {
            marks: 2,
            text: { en: 'Predict the output of this code.', kn: 'ಈ ಕೋಡ್‌ನ ಔಟ್‌ಪುಟ್ ಏನಾಗುತ್ತದೆ ಎಂದು ಊಹಿಸಿ.' },
            code: 'a = 3\nb = 4\nc = a * b\nprint(c)',
            options: [
              { en: '7', kn: '7' },
              { en: '12', kn: '12' },
              { en: '34', kn: '34' },
              { en: '1', kn: '1' },
            ],
            correct: 1,
          },
          {
            marks: 2,
            text: { en: 'Predict the output of this code.', kn: 'ಈ ಕೋಡ್‌ನ ಔಟ್‌ಪುಟ್ ಏನಾಗುತ್ತದೆ ಎಂದು ಊಹಿಸಿ.' },
            code: 'name = "Ravi"\nprint("Hi", name)',
            options: [
              { en: 'Hi name', kn: 'Hi name' },
              { en: 'Hi Ravi', kn: 'Hi Ravi' },
              { en: 'Ravi', kn: 'Ravi' },
              { en: 'Hi', kn: 'Hi' },
            ],
            correct: 1,
          },
          {
            marks: 2,
            text: { en: 'Predict the output of this code.', kn: 'ಈ ಕೋಡ್‌ನ ಔಟ್‌ಪುಟ್ ಏನಾಗುತ್ತದೆ ಎಂದು ಊಹಿಸಿ.' },
            code: 'a = 5\na = a + 2\nprint(a)',
            options: [
              { en: '5', kn: '5' },
              { en: '2', kn: '2' },
              { en: '7', kn: '7' },
              { en: '52', kn: '52' },
            ],
            correct: 2,
          },
        ],
      },
      {
        heading: { en: 'Part B: Safe and Ethical Use of AI', kn: 'ಭಾಗ B: AI ನ ಸುರಕ್ಷಿತ ಮತ್ತು ನೈತಿಕ ಬಳಕೆ' },
        questions: [
          {
            marks: 2,
            text: {
              en: 'An AI chatbot asks for your OTP to "help" you. What should you do?',
              kn: 'AI ಚಾಟ್‌ಬಾಟ್ ನಿಮ್ಮ OTP ಕೇಳುತ್ತಿದೆ. ನೀವು ಏನು ಮಾಡಬೇಕು?',
            },
            options: [
              { en: 'Share it', kn: 'ಹಂಚಿಕೊಳ್ಳುವುದು' },
              { en: 'Never share it', kn: 'ಎಂದಿಗೂ ಹಂಚಿಕೊಳ್ಳಬಾರದು' },
              { en: 'Share half', kn: 'ಅರ್ಧ ಹಂಚಿಕೊಳ್ಳುವುದು' },
              { en: 'Post it online', kn: 'ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ಹಾಕುವುದು' },
            ],
            correct: 1,
          },
          {
            marks: 2,
            text: {
              en: 'Can an AI tool sometimes give a wrong answer?',
              kn: 'AI ಉಪಕರಣವು ಕೆಲವೊಮ್ಮೆ ತಪ್ಪು ಉತ್ತರವನ್ನು ನೀಡಬಹುದೇ?',
            },
            options: [
              { en: 'Yes, always check with a teacher or book', kn: 'ಹೌದು, ಯಾವಾಗಲೂ ಶಿಕ್ಷಕರು ಅಥವಾ ಪುಸ್ತಕದಿಂದ ಪರಿಶೀಲಿಸಿ' },
              { en: 'No, AI is always 100% right', kn: 'ಇಲ್ಲ, AI ಯಾವಾಗಲೂ 100% ಸರಿ' },
              { en: 'Only on Sundays', kn: 'ಭಾನುವಾರ ಮಾತ್ರ' },
              { en: 'Never', kn: 'ಎಂದಿಗೂ ಇಲ್ಲ' },
            ],
            correct: 0,
          },
          {
            marks: 2,
            text: {
              en: 'Should you copy homework from AI without understanding it?',
              kn: 'ಅರ್ಥಮಾಡಿಕೊಳ್ಳದೆ AI ನಿಂದ ಮನೆಕೆಲಸವನ್ನು ನಕಲು ಮಾಡಬಹುದೇ?',
            },
            options: [
              { en: 'Yes, it saves time', kn: 'ಹೌದು, ಸಮಯ ಉಳಿಸುತ್ತದೆ' },
              { en: 'No, use AI only to learn and understand', kn: 'ಇಲ್ಲ, ಕಲಿಯಲು ಮತ್ತು ಅರ್ಥಮಾಡಿಕೊಳ್ಳಲು ಮಾತ್ರ ಬಳಸಿ' },
              { en: 'Yes, always', kn: 'ಹೌದು, ಯಾವಾಗಲೂ' },
              { en: 'Only in maths', kn: 'ಗಣಿತದಲ್ಲಿ ಮಾತ್ರ' },
            ],
            correct: 1,
          },
          {
            marks: 2,
            text: {
              en: 'Using AI to make fake photos or bully someone is:',
              kn: 'ನಕಲಿ ಫೋಟೋಗಳನ್ನು ಮಾಡಲು ಅಥವಾ ಯಾರನ್ನಾದರೂ ಕಿರುಕುಳ ನೀಡಲು AI ಬಳಸುವುದು:',
            },
            options: [
              { en: 'Funny', kn: 'ತಮಾಷೆಯಾಗಿದೆ' },
              { en: 'Wrong and unsafe', kn: 'ತಪ್ಪು ಮತ್ತು ಅಸುರಕ್ಷಿತ' },
              { en: 'Allowed in school', kn: 'ಶಾಲೆಯಲ್ಲಿ ಅನುಮತಿಸಲಾಗಿದೆ' },
              { en: 'Good teamwork', kn: 'ಉತ್ತಮ ತಂಡ ಕೆಲಸ' },
            ],
            correct: 1,
          },
          {
            marks: 2,
            text: {
              en: 'When you are unsure if an online tool is safe, whom should you ask?',
              kn: 'ಆನ್‌ಲೈನ್ ಉಪಕರಣ ಸುರಕ್ಷಿತವೇ ಎಂದು ಖಚಿತವಿಲ್ಲದಿದ್ದರೆ ಯಾರನ್ನು ಕೇಳಬೇಕು?',
            },
            options: [
              { en: 'A stranger online', kn: 'ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ಅಪರಿಚಿತರನ್ನು' },
              { en: 'A teacher or parent', kn: 'ಶಿಕ್ಷಕರು ಅಥವಾ ಪೋಷಕರನ್ನು' },
              { en: 'Nobody', kn: 'ಯಾರನ್ನೂ ಕೇಳಬೇಡಿ' },
              { en: 'Click every link', kn: 'ಎಲ್ಲಾ ಲಿಂಕ್‌ಗಳನ್ನು ಕ್ಲಿಕ್ ಮಾಡಿ' },
            ],
            correct: 1,
          },
        ],
      },
    ],
  },
];

const cloneForTrack = (trackId, prefix) =>
  makeExplorersQuests().map((q, i) => ({
    ...q,
    id: `${prefix}-q${i + 1}`,
    track: trackId,
    topic: LEARNING_TRACKS.find((t) => t.id === trackId)?.topics[i % 4] || q.topic,
  }));

export const INITIAL_DATA = {
  schools: [
    { id: 's1', name: 'Halagevaderahalli Govt Primary School , RR Nagar', location: 'RR Nagar, Bengaluru', status: 'Active' },
  ],
  volunteers: [
    { id: 'v1', name: 'Poorvaj Gowda K M', email: 'poorvajgowdakm@mail', schoolId: 's1', schoolIds: ['s1'], trackId: 'explorers', motive: 'Youth Mentoring' },
    { id: 'v2', name: 'S K Jagdeesh', email: 'skjagdeesh@mail', schoolId: 's1', schoolIds: ['s1'], trackId: 'builders', motive: 'Youth Mentoring' },
    { id: 'v3', name: 'Prajwal Kumar P', email: 'prajwalkumarp@mail', schoolId: 's1', schoolIds: ['s1'], trackId: 'pathfinders', motive: 'Youth Mentoring' },
  ],
  studentGroups: [
    { id: 'g1', name: 'Explorers (Classes 5–7)', schoolId: 's1', volunteerId: 'v1', trackId: 'explorers' },
    { id: 'g2', name: 'Builders (Classes 8–10)', schoolId: 's1', volunteerId: 'v2', trackId: 'builders' },
    { id: 'g3', name: 'Pathfinders (Post Class 10)', schoolId: 's1', volunteerId: 'v3', trackId: 'pathfinders' },
  ],
  students: [],
  quests: [
    ...makeExplorersQuests(),
    ...cloneForTrack('builders', 'bld'),
    ...cloneForTrack('pathfinders', 'pth'),
  ],
  submissions: [],
  questSubmissions: [],
  questAssignments: [],
  mentoringSessions: [],
  attendance: [],
  assessments: [],
  feedback: [],
};
