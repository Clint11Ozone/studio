export const MOCK_STUDENTS = [
  {
    id: 'S001',
    name: 'Alice Johnson',
    grade: '10th Grade',
    attendance: [
      { date: '2023-10-01', status: 'Present' as const, subject: 'Mathematics' },
      { date: '2023-10-02', status: 'Present' as const, subject: 'Mathematics' },
      { date: '2023-10-03', status: 'Absent' as const, subject: 'Mathematics' },
      { date: '2023-10-04', status: 'Absent' as const, subject: 'Mathematics' },
      { date: '2023-10-05', status: 'Absent' as const, subject: 'Mathematics' },
    ],
    grades: [
      { subject: 'Mathematics', grade: 45, assignment: 'Midterm Exam' },
      { subject: 'Mathematics', grade: 52, assignment: 'Quiz 1' },
      { subject: 'Science', grade: 88, assignment: 'Lab Report' },
    ],
    fees: {
      total: 5000,
      paid: 3500,
      due: 1500,
      status: 'Partial' as const,
      history: [
        { date: '2023-09-01', amount: 2000, method: 'Credit Card' },
        { date: '2023-09-15', amount: 1500, method: 'Bank Transfer' },
      ]
    }
  },
  {
    id: 'S002',
    name: 'Bob Smith',
    grade: '10th Grade',
    attendance: [
      { date: '2023-10-01', status: 'Present' as const, subject: 'Mathematics' },
      { date: '2023-10-02', status: 'Present' as const, subject: 'Mathematics' },
      { date: '2023-10-03', status: 'Present' as const, subject: 'Mathematics' },
      { date: '2023-10-04', status: 'Present' as const, subject: 'Mathematics' },
      { date: '2023-10-05', status: 'Present' as const, subject: 'Mathematics' },
    ],
    grades: [
      { subject: 'Mathematics', grade: 92, assignment: 'Midterm Exam' },
      { subject: 'Science', grade: 95, assignment: 'Lab Report' },
    ],
    fees: {
      total: 5000,
      paid: 5000,
      due: 0,
      status: 'Paid' as const,
      history: [
        { date: '2023-08-20', amount: 5000, method: 'Check' },
      ]
    }
  },
  {
    id: 'S003',
    name: 'Charlie Davis',
    grade: '10th Grade',
    attendance: [
      { date: '2023-10-01', status: 'Present' as const, subject: 'Mathematics' },
      { date: '2023-10-02', status: 'Late' as const, subject: 'Mathematics' },
      { date: '2023-10-03', status: 'Present' as const, subject: 'Mathematics' },
      { date: '2023-10-04', status: 'Absent' as const, subject: 'Mathematics' },
    ],
    grades: [
      { subject: 'Mathematics', grade: 68, assignment: 'Midterm Exam' },
      { subject: 'Mathematics', grade: 71, assignment: 'Quiz 1' },
    ],
    fees: {
      total: 5000,
      paid: 0,
      due: 5000,
      status: 'Unpaid' as const,
      history: []
    }
  }
];

export const MOCK_CHATS = [
  {
    id: 'c1',
    user: 'Mr. Henderson',
    role: 'Teacher',
    lastMessage: 'The science project is due next Friday.',
    time: '2h ago',
    unread: 2,
  },
  {
    id: 'c2',
    user: 'Mrs. Gable',
    role: 'Parent',
    lastMessage: 'Thank you for the update on Alice.',
    time: '5h ago',
    unread: 0,
  }
];

export const MOCK_ANNOUNCEMENTS = [
  {
    id: 1,
    title: 'Parent-Teacher Meeting',
    content: 'Upcoming meeting this Saturday at 10:00 AM in the school auditorium.',
    date: 'Oct 15, 2023',
    category: 'Event'
  },
  {
    id: 2,
    title: 'Winter Vacation Dates',
    content: 'School will be closed from Dec 20 to Jan 5 for winter break.',
    date: 'Oct 12, 2023',
    category: 'Notice'
  }
];