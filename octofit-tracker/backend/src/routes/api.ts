import { Router } from 'express';
import { Activity, LeaderboardEntry, Team, User, Workout } from '../models/octofit';

const router = Router();

const fallbackUsers = [
  { id: 'demo-user-1', name: 'Maya Chen', email: 'maya@mergington.edu', role: 'student', points: 120, teamId: 'team-alpha' },
  { id: 'demo-user-2', name: 'Liam Ortiz', email: 'liam@mergington.edu', role: 'student', points: 95, teamId: 'team-alpha' },
];

const fallbackTeams = [
  { id: 'team-alpha', name: 'Lightning Squad', captain: 'Maya Chen', points: 215, members: ['Maya Chen', 'Liam Ortiz'] },
];

const fallbackActivities = [
  { id: 'activity-1', userId: 'demo-user-1', type: 'run', duration: 30, distance: 5, notes: 'Morning jog' },
];

const fallbackLeaderboard = [
  { id: 'leaderboard-1', userId: 'demo-user-1', name: 'Maya Chen', points: 120, rank: 1 },
  { id: 'leaderboard-2', userId: 'demo-user-2', name: 'Liam Ortiz', points: 95, rank: 2 },
];

const fallbackWorkouts = [
  { id: 'workout-1', title: 'Full Body Circuit', focus: 'strength', duration: 35, difficulty: 'intermediate' },
  { id: 'workout-2', title: 'Quick Cardio Flow', focus: 'cardio', duration: 20, difficulty: 'beginner' },
];

router.get('/users', async (_req, res) => {
  try {
    const users = await User.find({}).lean();
    if (users.length > 0) {
      return res.json(users.map((user) => ({ ...user, id: String(user._id) })));
    }
  } catch (error) {
    console.warn('Falling back to demo users:', error);
  }

  return res.json(fallbackUsers);
});

router.post('/users', async (req, res) => {
  try {
    const createdUser = await User.create({
      name: req.body.name,
      email: req.body.email,
      role: req.body.role || 'student',
      points: req.body.points || 0,
      teamId: req.body.teamId || null,
    });

    return res.status(201).json({ ...createdUser.toObject(), id: String(createdUser._id) });
  } catch (error) {
    console.warn('Unable to persist user, returning demo payload:', error);
    return res.status(201).json({
      id: `demo-user-${Date.now()}`,
      name: req.body.name,
      email: req.body.email,
      role: req.body.role || 'student',
      points: req.body.points || 0,
      teamId: req.body.teamId || null,
    });
  }
});

router.get('/teams', async (_req, res) => {
  try {
    const teams = await Team.find({}).lean();
    if (teams.length > 0) {
      return res.json(teams.map((team) => ({ ...team, id: String(team._id) })));
    }
  } catch (error) {
    console.warn('Falling back to demo teams:', error);
  }

  return res.json(fallbackTeams);
});

router.post('/teams', async (req, res) => {
  try {
    const createdTeam = await Team.create({
      name: req.body.name,
      captain: req.body.captain,
      points: req.body.points || 0,
      members: req.body.members || [],
    });

    return res.status(201).json({ ...createdTeam.toObject(), id: String(createdTeam._id) });
  } catch (error) {
    console.warn('Unable to persist team, returning demo payload:', error);
    return res.status(201).json({
      id: `team-${Date.now()}`,
      name: req.body.name,
      captain: req.body.captain,
      points: req.body.points || 0,
      members: req.body.members || [],
    });
  }
});

router.get('/activities', async (_req, res) => {
  try {
    const activities = await Activity.find({}).lean();
    if (activities.length > 0) {
      return res.json(activities.map((activity) => ({ ...activity, id: String(activity._id) })));
    }
  } catch (error) {
    console.warn('Falling back to demo activities:', error);
  }

  return res.json(fallbackActivities);
});

router.post('/activities', async (req, res) => {
  try {
    const createdActivity = await Activity.create({
      userId: req.body.userId,
      type: req.body.type,
      duration: req.body.duration || 0,
      distance: req.body.distance || 0,
      notes: req.body.notes || '',
    });

    return res.status(201).json({ ...createdActivity.toObject(), id: String(createdActivity._id) });
  } catch (error) {
    console.warn('Unable to persist activity, returning demo payload:', error);
    return res.status(201).json({
      id: `activity-${Date.now()}`,
      userId: req.body.userId,
      type: req.body.type,
      duration: req.body.duration || 0,
      distance: req.body.distance || 0,
      notes: req.body.notes || '',
    });
  }
});

router.get('/leaderboard', async (_req, res) => {
  try {
    const leaderboard = await LeaderboardEntry.find({}).lean();
    if (leaderboard.length > 0) {
      return res.json(leaderboard.map((entry) => ({ ...entry, id: String(entry._id) })));
    }
  } catch (error) {
    console.warn('Falling back to demo leaderboard:', error);
  }

  return res.json(fallbackLeaderboard);
});

router.get('/workouts', async (_req, res) => {
  try {
    const workouts = await Workout.find({}).lean();
    if (workouts.length > 0) {
      return res.json(workouts.map((workout) => ({ ...workout, id: String(workout._id) })));
    }
  } catch (error) {
    console.warn('Falling back to demo workouts:', error);
  }

  return res.json(fallbackWorkouts);
});

router.post('/workouts', async (req, res) => {
  try {
    const createdWorkout = await Workout.create({
      title: req.body.title,
      focus: req.body.focus,
      duration: req.body.duration || 30,
      difficulty: req.body.difficulty || 'beginner',
    });

    return res.status(201).json({ ...createdWorkout.toObject(), id: String(createdWorkout._id) });
  } catch (error) {
    console.warn('Unable to persist workout, returning demo payload:', error);
    return res.status(201).json({
      id: `workout-${Date.now()}`,
      title: req.body.title,
      focus: req.body.focus,
      duration: req.body.duration || 30,
      difficulty: req.body.difficulty || 'beginner',
    });
  }
});

export default router;
