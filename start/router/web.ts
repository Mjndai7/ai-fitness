import router from '@adonisjs/core/services/router';
import { middleware } from '#start/kernel';
import AutoSwagger from 'adonis-autoswagger';
import swagger from '#config/swagger';
import env from '#start/env';

// Swagger Documentation Routes
router.get('/swagger', async () => {
  return AutoSwagger.default.docs(router.toJSON(), swagger);
});

router.get('/api-docs', async () => {
  return env.get('NODE_ENV') !== 'production'
    ? AutoSwagger.default.ui('/swagger', swagger)
    : AutoSwagger.default.scalar('/swagger');
});

// Guest Routes
router.group(() => {
  router.group(() => {
    router.any('', '#controllers/login_controller.index');
    router.on('otp').renderInertia('auth/otp');
    router.any('verify', '#controllers/login_controller.store');
  }).prefix('login');

  router.group(() => {
    router.any('', '#controllers/register_controller.index');
  }).prefix('register');
}).use(middleware.guest());

router.get('/', '#controllers/home_controller.index');

// Authenticated Routes
router.group(() => {
  // Users Controller Routes for Inertia
  router.group(() => {
    router.get('me', '#controllers/users_controller.me').as('users.me');
    router.put('me', '#controllers/users_controller.updateMe').as('users.updateMe');
    router.delete('me', '#controllers/users_controller.destroy').as('users.destroy');
  }).prefix('users');

  // Settings Controller Routes
  router.group(() => {
    router.get('', '#controllers/settings_controller.index').as('settings.index');
    router.get(':page', '#controllers/settings_controller.show').as('settings.show');
  }).prefix('settings').as('settings');

  // Allergies Controller Routes 
  router.group(() => {
    router.get('', '#controllers/allergies_controller.index').as('allergies.index');
    router.get('create', '#controllers/allergies_controller.create').as('allergies.create');
    router.post('', '#controllers/allergies_controller.store').as('allergies.store');
    router.get('show', '#controllers/allergies_controller.show').as('allergies.show'); // Uses ?allergyName=
    router.get('edit', '#controllers/allergies_controller.edit').as('allergies.edit'); // Uses ?allergyName=
    router.patch('update', '#controllers/allergies_controller.update').as('allergies.update'); // Uses ?allergyName=
    router.delete('destroy', '#controllers/allergies_controller.destroy').as('allergies.destroy'); // Uses ?allergyName=
  }).prefix('allergies');

  // Goals Controller Routes
  router.group(() => {
    router.get('', '#controllers/goals_controller.index').as('goals.index');
    router.post('', '#controllers/goals_controller.store').as('goals.store');
    router.get(':id', '#controllers/goals_controller.show').as('goals.show');
    router.put(':id', '#controllers/goals_controller.update').as('goals.update');
    router.delete(':id', '#controllers/goals_controller.destroy').as('goals.destroy');
  }).prefix('goals');

  // User-specific Goals Routes
  router.group(() => {
    router.get('goals', '#controllers/goals_controller.index').as('users.goals.index');
    router.post('goals', '#controllers/goals_controller.store').as('users.goals.store');
    router.get('goals/:id', '#controllers/goals_controller.show').as('users.goals.show');
    router.put('goals/:id', '#controllers/goals_controller.update').as('users.goals.update');
    router.delete('goals/:id', '#controllers/goals_controller.destroy').as('users.goals.destroy');
  }).prefix('users/:userId');

  // Diets Controller Routes
  router.group(() => {
    router.get('', '#controllers/diets_controller.index').as('diets.index');
    router.get('users/:userId', '#controllers/diets_controller.show').as('diets.show');
    router.post('', '#controllers/diets_controller.store').as('diets.store');
    router.patch(':id', '#controllers/diets_controller.update').as('diets.update');
    router.delete(':id', '#controllers/diets_controller.destroy').as('diets.destroy');
  }).prefix('diets');

  // Profiles Controller Routes
  router.group(() => {
    router.get('', '#controllers/profiles_controller.index').as('profiles.index');
    router.post('', '#controllers/profiles_controller.store').as('profiles.store');
    router.get(':id', '#controllers/profiles_controller.show').as('profiles.show');
    router.put(':id', '#controllers/profiles_controller.update').as('profiles.update');
    router.delete(':id', '#controllers/profiles_controller.destroy').as('profiles.destroy');
  }).prefix('profiles');

  // Challenges Controller Routes
  router.group(() => {
    router.get('', '#controllers/challenges_controller.index').as('challenges.index');
    router.post('', '#controllers/challenges_controller.store').as('challenges.store');
    router.get(':id', '#controllers/challenges_controller.show').as('challenges.show');
    router.put(':id', '#controllers/challenges_controller.update').as('challenges.update');
    router.delete(':id', '#controllers/challenges_controller.destroy').as('challenges.destroy');
  }).prefix('challenges');

  // User-specific Challenges Routes
  router.group(() => {
    router.get('challenges', '#controllers/challenges_controller.index').as('users.challenges.index');
    router.post('challenges', '#controllers/challenges_controller.store').as('users.challenges.store');
    router.get('challenges/:id', '#controllers/challenges_controller.show').as('users.challenges.show');
    router.put('challenges/:id', '#controllers/challenges_controller.update').as('users.challenges.update');
    router.delete('challenges/:id', '#controllers/challenges_controller.destroy').as('users.challenges.destroy');
  }).prefix('users/:userId');

  // Other routes
  router.resource('activity', '#controllers/activities_controller');
  router.on('calendar').renderInertia('calendar');
  router.on('messages').renderInertia('messages');
  router.on('weight').renderInertia('weight');
  router.on('diet').renderInertia('diet');
  router.on('exercise').renderInertia('exercise');
  router.on('dashboard').renderInertia('dashboard');

  router.post('logout', async ({ auth, response }) => {
    await auth.use('web').logout();
    return response.redirect('/login');
  });
}).use(middleware.auth());