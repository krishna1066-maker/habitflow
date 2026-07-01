/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from 'express';
import path from 'path';
import fs from 'fs';
import { createServer as createViteServer } from 'vite';
import { User, Habit, Task, Goal, FocusSession, HabitCategory } from './src/types';

const app = express();
const PORT = 3000;

app.use(express.json());

// Helper to get past date strings dynamically relative to today
function getPastDateString(daysAgo: number): string {
  const d = new Date();
  d.setDate(d.getDate() - daysAgo);
  return d.toISOString().split('T')[0];
}

// Generate comprehensive seed database
function getSeedData() {
  const todayStr = getPastDateString(0);
  const yesterdayStr = getPastDateString(1);
  const user: User = {
    id: 'pavan_user',
    username: 'pavan',
    email: 'pavan@example.com',
    createdAt: getPastDateString(30),
    bio: 'Frontend Architect & Habit Enthusiast. Building consistency day by day.',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&h=150',
    streak: 15,
    longestStreak: 21,
    theme: 'light',
  };

  // Seed habits with comprehensive completion histories
  const habits: Habit[] = [
    {
      id: 'habit_1',
      userId: 'pavan_user',
      title: 'Drink 3L Water',
      icon: 'Droplet',
      color: 'blue',
      category: 'health',
      frequency: 'daily',
      reminder: '08:00',
      goalValue: 1,
      startDate: getPastDateString(25),
      history: Array.from({ length: 22 }, (_, i) => getPastDateString(i)), // Completed every day for the last 22 days
      createdAt: getPastDateString(25),
    },
    {
      id: 'habit_2',
      userId: 'pavan_user',
      title: '30 mins Reading',
      icon: 'BookOpen',
      color: 'purple',
      category: 'study',
      frequency: 'daily',
      reminder: '21:30',
      goalValue: 1,
      startDate: getPastDateString(20),
      history: [0, 1, 2, 3, 4, 5, 7, 8, 9, 10, 12, 13, 14, 15, 16, 18, 19].map(getPastDateString),
      createdAt: getPastDateString(20),
    },
    {
      id: 'habit_3',
      userId: 'pavan_user',
      title: 'Gym Workout',
      icon: 'Dumbbell',
      color: 'red',
      category: 'fitness',
      frequency: 'weekly',
      reminder: '18:00',
      goalValue: 1,
      startDate: getPastDateString(25),
      // Workout 3 times a week
      history: [0, 2, 4, 7, 9, 11, 14, 16, 18, 21, 23].map(getPastDateString),
      createdAt: getPastDateString(25),
    },
    {
      id: 'habit_4',
      userId: 'pavan_user',
      title: 'Coding Practice',
      icon: 'Code',
      color: 'emerald',
      category: 'coding',
      frequency: 'daily',
      reminder: '10:00',
      goalValue: 1,
      startDate: getPastDateString(15),
      history: [0, 1, 2, 3, 4, 6, 7, 8, 9, 11, 12, 13, 14].map(getPastDateString),
      createdAt: getPastDateString(15),
    },
    {
      id: 'habit_5',
      userId: 'pavan_user',
      title: 'Morning Meditation',
      icon: 'Sparkles',
      color: 'amber',
      category: 'personal',
      frequency: 'daily',
      reminder: '07:00',
      goalValue: 1,
      startDate: getPastDateString(15),
      history: [0, 1, 3, 4, 5, 7, 8, 10, 11, 12, 14].map(getPastDateString),
      createdAt: getPastDateString(15),
    },
    {
      id: 'habit_6',
      userId: 'pavan_user',
      title: 'Daily Evening Walk',
      icon: 'Footprints',
      color: 'indigo',
      category: 'health',
      frequency: 'daily',
      reminder: '19:00',
      goalValue: 1,
      startDate: getPastDateString(15),
      history: [0, 1, 2, 3, 4, 5, 6, 8, 9, 10, 11, 12, 13].map(getPastDateString),
      createdAt: getPastDateString(15),
    },
  ];

  const tasks: Task[] = [
    {
      id: 'task_1',
      userId: 'pavan_user',
      title: 'Design Dashboard Layout',
      description: 'Create a clean, Notion-inspired multi-panel dashboard wireframe and styling palette.',
      status: 'completed',
      priority: 'high',
      category: 'coding',
      dueDate: todayStr,
      createdAt: getPastDateString(2),
    },
    {
      id: 'task_2',
      userId: 'pavan_user',
      title: 'Implement Auth Endpoint',
      description: 'Write express controller for JWT-like token authorization and file persistence.',
      status: 'completed',
      priority: 'high',
      category: 'coding',
      dueDate: todayStr,
      createdAt: getPastDateString(2),
    },
    {
      id: 'task_3',
      userId: 'pavan_user',
      title: 'Create Goal Progress Charts',
      description: 'Integrate Recharts curves for showing focus hours and habit completions.',
      status: 'doing',
      priority: 'medium',
      category: 'coding',
      dueDate: getPastDateString(-2),
      createdAt: getPastDateString(1),
    },
    {
      id: 'task_4',
      userId: 'pavan_user',
      title: 'Read Book Chapter 5',
      description: 'System Design Interview - Chapter 5 on Consistent Hashing.',
      status: 'todo',
      priority: 'medium',
      category: 'study',
      dueDate: getPastDateString(-1),
      createdAt: getPastDateString(1),
    },
    {
      id: 'task_5',
      userId: 'pavan_user',
      title: 'Register for Hackathon',
      description: 'Team registration for upcoming AI hackathon online.',
      status: 'todo',
      priority: 'low',
      category: 'personal',
      dueDate: getPastDateString(-3),
      createdAt: getPastDateString(3),
    },
  ];

  const goals: Goal[] = [
    {
      id: 'goal_1',
      userId: 'pavan_user',
      title: 'Solve 300 DSA Questions',
      category: 'coding',
      target: 300,
      current: 245,
      unit: 'Questions',
      createdAt: getPastDateString(30),
    },
    {
      id: 'goal_2',
      userId: 'pavan_user',
      title: 'Read 12 Books This Year',
      category: 'study',
      target: 12,
      current: 8,
      unit: 'Books',
      createdAt: getPastDateString(30),
    },
    {
      id: 'goal_3',
      userId: 'pavan_user',
      title: 'Exercise regularly',
      category: 'fitness',
      target: 100,
      current: 74,
      unit: 'Days',
      createdAt: getPastDateString(30),
    },
  ];

  // Seed Pomodoro focus sessions (about 5.3 hours tracked over last week)
  const focusSessions: FocusSession[] = [];
  const focusMinutesPerDay = [150, 120, 180, 90, 240, 110, 130]; // values summing up to focus patterns
  for (let i = 0; i < 7; i++) {
    const totalMin = focusMinutesPerDay[i];
    const sessionsCount = Math.ceil(totalMin / 25);
    for (let s = 0; s < sessionsCount; s++) {
      focusSessions.push({
        id: `focus_session_${i}_${s}`,
        userId: 'pavan_user',
        duration: Math.min(25, totalMin - s * 25),
        type: 'focus',
        date: getPastDateString(i),
        createdAt: getPastDateString(i) + 'T10:00:00Z',
      });
    }
  }

  return {
    users: [
      {
        ...user,
        password: 'password', // Simple password storage for seed user
      },
    ],
    habits,
    tasks,
    goals,
    focusSessions,
    otps: {} as Record<string, string>,
  };
}

const DB_PATH = path.join(process.cwd(), 'db.json');

function readDb() {
  if (!fs.existsSync(DB_PATH)) {
    const initial = getSeedData();
    fs.writeFileSync(DB_PATH, JSON.stringify(initial, null, 2), 'utf-8');
    return initial;
  }
  try {
    const raw = fs.readFileSync(DB_PATH, 'utf-8');
    return JSON.parse(raw);
  } catch (err) {
    console.error('Error reading db.json, returning seed data', err);
    return getSeedData();
  }
}

function writeDb(data: any) {
  try {
    fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), 'utf-8');
  } catch (err) {
    console.error('Error writing to db.json', err);
  }
}

// Auth Middleware
function authMiddleware(req: express.Request, res: express.Response, next: express.NextFunction): void {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    res.status(401).json({ error: 'Unauthorized: Missing or invalid token' });
    return;
  }
  const token = authHeader.split(' ')[1];
  const db = readDb();
  
  // Custom simple token check (e.g. "token-pavan_user" or registered user token)
  let foundUser = null;
  if (token.startsWith('token-')) {
    const userId = token.replace('token-', '');
    foundUser = db.users.find((u: any) => u.id === userId);
  }

  if (!foundUser) {
    res.status(401).json({ error: 'Unauthorized: Invalid token' });
    return;
  }

  (req as any).user = foundUser;
  next();
}

// API Routes
// 1. Auth API
app.post('/api/auth/register', (req, res) => {
  const { username, email, password } = req.body;
  if (!username || !email || !password) {
    res.status(400).json({ error: 'Missing required fields' });
    return;
  }

  const db = readDb();
  const existing = db.users.find((u: any) => u.email.toLowerCase() === email.toLowerCase());
  if (existing) {
    res.status(400).json({ error: 'Email already registered' });
    return;
  }

  const userId = `user_${Date.now()}`;
  const newUser = {
    id: userId,
    username,
    email,
    password,
    createdAt: getPastDateString(0),
    bio: `Passionate achiever joining HabitFlow.`,
    avatar: `https://api.dicebear.com/7.x/bottts/svg?seed=${username}`,
    streak: 0,
    longestStreak: 0,
    theme: 'light' as const,
  };

  db.users.push(newUser);
  writeDb(db);

  const token = `token-${userId}`;
  const { password: _, ...userWithoutPassword } = newUser;
  res.json({ user: userWithoutPassword, token });
});

app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    res.status(400).json({ error: 'Missing credentials' });
    return;
  }

  const db = readDb();
  const user = db.users.find((u: any) => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
  if (!user) {
    res.status(400).json({ error: 'Invalid email or password' });
    return;
  }

  const token = `token-${user.id}`;
  const { password: _, ...userWithoutPassword } = user;
  res.json({ user: userWithoutPassword, token });
});

app.get('/api/auth/me', authMiddleware, (req, res) => {
  const { password: _, ...userWithoutPassword } = (req as any).user;
  res.json(userWithoutPassword);
});

app.post('/api/auth/forgot-password', (req, res) => {
  const { email } = req.body;
  if (!email) {
    res.status(400).json({ error: 'Email required' });
    return;
  }
  const db = readDb();
  const user = db.users.find((u: any) => u.email.toLowerCase() === email.toLowerCase());
  if (!user) {
    res.status(404).json({ error: 'Email not found' });
    return;
  }

  // Simulated OTP (always return 4592 or random)
  const otp = '4592';
  db.otps = db.otps || {};
  db.otps[email.toLowerCase()] = otp;
  writeDb(db);

  res.json({ message: 'OTP sent successfully (Simulated)', otp });
});

app.post('/api/auth/reset-password', (req, res) => {
  const { email, otp, newPassword } = req.body;
  if (!email || !otp || !newPassword) {
    res.status(400).json({ error: 'Missing required parameters' });
    return;
  }

  const db = readDb();
  db.otps = db.otps || {};
  const savedOtp = db.otps[email.toLowerCase()];
  if (!savedOtp || savedOtp !== otp) {
    res.status(400).json({ error: 'Invalid or expired OTP' });
    return;
  }

  const userIndex = db.users.findIndex((u: any) => u.email.toLowerCase() === email.toLowerCase());
  if (userIndex === -1) {
    res.status(404).json({ error: 'User not found' });
    return;
  }

  db.users[userIndex].password = newPassword;
  delete db.otps[email.toLowerCase()];
  writeDb(db);

  res.json({ message: 'Password reset successful!' });
});

app.post('/api/auth/logout', (req, res) => {
  res.json({ message: 'Logged out successfully' });
});

// 2. Profile API
app.put('/api/profile', authMiddleware, (req, res) => {
  const user = (req as any).user;
  const { username, bio, avatar, theme } = req.body;
  
  const db = readDb();
  const userIndex = db.users.findIndex((u: any) => u.id === user.id);
  
  if (userIndex !== -1) {
    if (username !== undefined) db.users[userIndex].username = username;
    if (bio !== undefined) db.users[userIndex].bio = bio;
    if (avatar !== undefined) db.users[userIndex].avatar = avatar;
    if (theme !== undefined) db.users[userIndex].theme = theme;
    
    writeDb(db);
    const { password: _, ...userWithoutPassword } = db.users[userIndex];
    res.json(userWithoutPassword);
  } else {
    res.status(404).json({ error: 'User not found' });
  }
});

// 3. Habits API
app.get('/api/habits', authMiddleware, (req, res) => {
  const user = (req as any).user;
  const db = readDb();
  const userHabits = db.habits.filter((h: any) => h.userId === user.id);
  res.json(userHabits);
});

app.post('/api/habits', authMiddleware, (req, res) => {
  const user = (req as any).user;
  const { title, icon, color, category, frequency, reminder, goalValue } = req.body;
  if (!title || !icon || !color || !category || !frequency) {
    res.status(400).json({ error: 'Missing habit parameters' });
    return;
  }

  const db = readDb();
  const newHabit: Habit = {
    id: `habit_${Date.now()}`,
    userId: user.id,
    title,
    icon,
    color,
    category,
    frequency,
    reminder: reminder || '08:00',
    goalValue: goalValue || 1,
    startDate: getPastDateString(0),
    history: [],
    createdAt: new Date().toISOString(),
  };

  db.habits.push(newHabit);
  writeDb(db);
  res.json(newHabit);
});

app.put('/api/habits/:id', authMiddleware, (req, res) => {
  const user = (req as any).user;
  const { id } = req.params;
  const { title, icon, color, category, frequency, reminder, goalValue } = req.body;

  const db = readDb();
  const habitIndex = db.habits.findIndex((h: any) => h.id === id && h.userId === user.id);

  if (habitIndex === -1) {
    res.status(404).json({ error: 'Habit not found or unauthorized' });
    return;
  }

  const updated = {
    ...db.habits[habitIndex],
    ...(title !== undefined && { title }),
    ...(icon !== undefined && { icon }),
    ...(color !== undefined && { color }),
    ...(category !== undefined && { category }),
    ...(frequency !== undefined && { frequency }),
    ...(reminder !== undefined && { reminder }),
    ...(goalValue !== undefined && { goalValue }),
  };

  db.habits[habitIndex] = updated;
  writeDb(db);
  res.json(updated);
});

app.delete('/api/habits/:id', authMiddleware, (req, res) => {
  const user = (req as any).user;
  const { id } = req.params;

  const db = readDb();
  const originalLength = db.habits.length;
  db.habits = db.habits.filter((h: any) => !(h.id === id && h.userId === user.id));

  if (db.habits.length === originalLength) {
    res.status(404).json({ error: 'Habit not found or unauthorized' });
    return;
  }

  writeDb(db);
  res.json({ success: true, message: 'Habit deleted successfully' });
});

// Toggle Habit completion for a date
app.post('/api/habits/:id/toggle', authMiddleware, (req, res) => {
  const user = (req as any).user;
  const { id } = req.params;
  const { date } = req.body; // YYYY-MM-DD
  const targetDate = date || getPastDateString(0);

  const db = readDb();
  const habitIndex = db.habits.findIndex((h: any) => h.id === id && h.userId === user.id);

  if (habitIndex === -1) {
    res.status(404).json({ error: 'Habit not found or unauthorized' });
    return;
  }

  const habit = db.habits[habitIndex];
  const historyIndex = habit.history.indexOf(targetDate);
  if (historyIndex > -1) {
    // Already completed, so uncomplete it
    habit.history.splice(historyIndex, 1);
  } else {
    // Complete it
    habit.history.push(targetDate);
  }

  // Recalculate User Streaks based on history
  // Gather all completed dates across all habits to compute global streaks
  const allHistoryDatesSet = new Set<string>();
  const userHabits = db.habits.filter((h: any) => h.userId === user.id);
  userHabits.forEach((h: any) => h.history.forEach((d: string) => allHistoryDatesSet.add(d)));
  
  // Sort dates descending
  const sortedDates = Array.from(allHistoryDatesSet).sort((a, b) => new Date(b).getTime() - new Date(a).getTime());
  
  let currentStreak = 0;
  const todayStr = getPastDateString(0);
  const yesterdayStr = getPastDateString(1);

  if (sortedDates.includes(todayStr) || sortedDates.includes(yesterdayStr)) {
    let checkDateStr = sortedDates.includes(todayStr) ? todayStr : yesterdayStr;
    let checkIndex = sortedDates.indexOf(checkDateStr);
    
    currentStreak = 1;
    let expectedDate = new Date(checkDateStr);
    
    for (let i = checkIndex + 1; i < sortedDates.length; i++) {
      expectedDate.setDate(expectedDate.getDate() - 1);
      const expectedStr = expectedDate.toISOString().split('T')[0];
      if (sortedDates.includes(expectedStr)) {
        currentStreak++;
      } else {
        break;
      }
    }
  }

  // Update user streaks
  const userIdx = db.users.findIndex((u: any) => u.id === user.id);
  if (userIdx > -1) {
    db.users[userIdx].streak = currentStreak;
    if (currentStreak > db.users[userIdx].longestStreak) {
      db.users[userIdx].longestStreak = currentStreak;
    }
  }

  db.habits[habitIndex] = habit;
  writeDb(db);
  res.json({ habit, userStreak: currentStreak });
});

// 4. Tasks API
app.get('/api/tasks', authMiddleware, (req, res) => {
  const user = (req as any).user;
  const db = readDb();
  const userTasks = db.tasks.filter((t: any) => t.userId === user.id);
  res.json(userTasks);
});

app.post('/api/tasks', authMiddleware, (req, res) => {
  const user = (req as any).user;
  const { title, description, status, priority, category, dueDate } = req.body;
  if (!title) {
    res.status(400).json({ error: 'Task title is required' });
    return;
  }

  const db = readDb();
  const newTask: Task = {
    id: `task_${Date.now()}`,
    userId: user.id,
    title,
    description: description || '',
    status: status || 'todo',
    priority: priority || 'medium',
    category: category || 'personal',
    dueDate: dueDate || getPastDateString(0),
    createdAt: new Date().toISOString(),
  };

  db.tasks.push(newTask);
  writeDb(db);
  res.json(newTask);
});

app.put('/api/tasks/:id', authMiddleware, (req, res) => {
  const user = (req as any).user;
  const { id } = req.params;
  const { title, description, status, priority, category, dueDate } = req.body;

  const db = readDb();
  const taskIdx = db.tasks.findIndex((t: any) => t.id === id && t.userId === user.id);

  if (taskIdx === -1) {
    res.status(404).json({ error: 'Task not found or unauthorized' });
    return;
  }

  const updated = {
    ...db.tasks[taskIdx],
    ...(title !== undefined && { title }),
    ...(description !== undefined && { description }),
    ...(status !== undefined && { status }),
    ...(priority !== undefined && { priority }),
    ...(category !== undefined && { category }),
    ...(dueDate !== undefined && { dueDate }),
  };

  db.tasks[taskIdx] = updated;
  writeDb(db);
  res.json(updated);
});

app.delete('/api/tasks/:id', authMiddleware, (req, res) => {
  const user = (req as any).user;
  const { id } = req.params;

  const db = readDb();
  const originalLength = db.tasks.length;
  db.tasks = db.tasks.filter((t: any) => !(t.id === id && t.userId === user.id));

  if (db.tasks.length === originalLength) {
    res.status(404).json({ error: 'Task not found or unauthorized' });
    return;
  }

  writeDb(db);
  res.json({ success: true, message: 'Task deleted successfully' });
});

// 5. Goals API
app.get('/api/goals', authMiddleware, (req, res) => {
  const user = (req as any).user;
  const db = readDb();
  const userGoals = db.goals.filter((g: any) => g.userId === user.id);
  res.json(userGoals);
});

app.post('/api/goals', authMiddleware, (req, res) => {
  const user = (req as any).user;
  const { title, category, target, current, unit } = req.body;
  if (!title || !category || target === undefined || unit === undefined) {
    res.status(400).json({ error: 'Missing required goal parameters' });
    return;
  }

  const db = readDb();
  const newGoal: Goal = {
    id: `goal_${Date.now()}`,
    userId: user.id,
    title,
    category,
    target: Number(target),
    current: Number(current || 0),
    unit,
    createdAt: new Date().toISOString(),
  };

  db.goals.push(newGoal);
  writeDb(db);
  res.json(newGoal);
});

app.put('/api/goals/:id', authMiddleware, (req, res) => {
  const user = (req as any).user;
  const { id } = req.params;
  const { title, category, target, current, unit } = req.body;

  const db = readDb();
  const goalIdx = db.goals.findIndex((g: any) => g.id === id && g.userId === user.id);

  if (goalIdx === -1) {
    res.status(404).json({ error: 'Goal not found or unauthorized' });
    return;
  }

  const updated = {
    ...db.goals[goalIdx],
    ...(title !== undefined && { title }),
    ...(category !== undefined && { category }),
    ...(target !== undefined && { target: Number(target) }),
    ...(current !== undefined && { current: Number(current) }),
    ...(unit !== undefined && { unit }),
  };

  db.goals[goalIdx] = updated;
  writeDb(db);
  res.json(updated);
});

app.delete('/api/goals/:id', authMiddleware, (req, res) => {
  const user = (req as any).user;
  const { id } = req.params;

  const db = readDb();
  const originalLength = db.goals.length;
  db.goals = db.goals.filter((g: any) => !(g.id === id && g.userId === user.id));

  if (db.goals.length === originalLength) {
    res.status(404).json({ error: 'Goal not found or unauthorized' });
    return;
  }

  writeDb(db);
  res.json({ success: true, message: 'Goal deleted successfully' });
});

// 6. Pomodoro API
app.post('/api/pomodoro', authMiddleware, (req, res) => {
  const user = (req as any).user;
  const { duration, type } = req.body; // duration in mins, type: focus or break
  if (!duration || !type) {
    res.status(400).json({ error: 'Duration and session type required' });
    return;
  }

  const db = readDb();
  const newSession: FocusSession = {
    id: `focus_session_${Date.now()}`,
    userId: user.id,
    duration: Number(duration),
    type,
    date: getPastDateString(0),
    createdAt: new Date().toISOString(),
  };

  db.focusSessions = db.focusSessions || [];
  db.focusSessions.push(newSession);
  writeDb(db);
  res.json(newSession);
});

// 7. Analytics API
app.get('/api/analytics', authMiddleware, (req, res) => {
  const user = (req as any).user;
  const db = readDb();

  const userHabits = db.habits.filter((h: any) => h.userId === user.id);
  const userSessions = (db.focusSessions || []).filter((s: any) => s.userId === user.id);

  // Today progress
  const todayStr = getPastDateString(0);
  const dailyHabits = userHabits.filter((h: any) => h.frequency === 'daily');
  const totalDailyCount = dailyHabits.length;
  const completedDailyCount = dailyHabits.filter((h: any) => h.history.includes(todayStr)).length;
  const completionRate = totalDailyCount > 0 ? Math.round((completedDailyCount / totalDailyCount) * 100) : 0;

  // Focus hours total & last 7 days focus hours
  const totalFocusMinutes = userSessions
    .filter((s: any) => s.type === 'focus')
    .reduce((sum: number, s: any) => sum + s.duration, 0);
  const focusHours = parseFloat((totalFocusMinutes / 60).toFixed(1));

  // Category Distribution for Recharts Pie Chart
  const categories: Record<HabitCategory, number> = {
    health: 0,
    study: 0,
    coding: 0,
    fitness: 0,
    personal: 0,
  };
  userHabits.forEach((h: any) => {
    if (categories[h.category as HabitCategory] !== undefined) {
      categories[h.category as HabitCategory] += h.history.length;
    }
  });
  const categoryDistribution = Object.keys(categories).map((cat) => ({
    name: cat.charAt(0).toUpperCase() + cat.slice(1),
    value: categories[cat as HabitCategory],
  }));

  // Weekly Stats (last 7 days completed vs pending daily habits)
  const weeklyStats = [];
  for (let i = 6; i >= 0; i--) {
    const dStr = getPastDateString(i);
    // Format to short day (Mon, Tue...)
    const d = new Date();
    d.setDate(d.getDate() - i);
    const dayLabel = d.toLocaleDateString('en-US', { weekday: 'short' });

    const totalForDay = userHabits.filter((h: any) => {
      // Habit existed on that day (or simpler check)
      return new Date(h.startDate).getTime() <= d.getTime();
    }).length;

    const completedForDay = userHabits.filter((h: any) => h.history.includes(dStr)).length;
    const pendingForDay = Math.max(0, totalForDay - completedForDay);

    weeklyStats.push({
      date: dayLabel,
      completed: completedForDay,
      pending: pendingForDay,
    });
  }

  // Monthly stats (aggregate last 6 months completions)
  const monthlyMap: Record<string, number> = {};
  for (let i = 5; i >= 0; i--) {
    const d = new Date();
    d.setMonth(d.getMonth() - i);
    const monthLabel = d.toLocaleDateString('en-US', { month: 'short' });
    monthlyMap[monthLabel] = 0;
  }

  userHabits.forEach((h: any) => {
    h.history.forEach((histDate: string) => {
      const d = new Date(histDate);
      const monthLabel = d.toLocaleDateString('en-US', { month: 'short' });
      if (monthlyMap[monthLabel] !== undefined) {
        monthlyMap[monthLabel]++;
      }
    });
  });

  const monthlyStats = Object.keys(monthlyMap).map((m) => ({
    name: m,
    completed: monthlyMap[m],
  }));

  // Heatmap GitHub-style 365 Contribution Graph
  // We'll calculate completions count for past 365 days
  const heatmapData: Record<string, number> = {};
  userHabits.forEach((h: any) => {
    h.history.forEach((dStr: string) => {
      heatmapData[dStr] = (heatmapData[dStr] || 0) + 1;
    });
  });

  // Streaks
  const userInDb = db.users.find((u: any) => u.id === user.id);
  const currentStreak = userInDb ? userInDb.streak : 0;
  const longestStreak = userInDb ? userInDb.longestStreak : 0;

  res.json({
    completionRate,
    currentStreak,
    longestStreak,
    focusHours,
    weeklyStats,
    monthlyStats,
    categoryDistribution,
    heatmapData,
  });
});

// Vite Middleware & Static Serving Setup
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
