import router from '@adonisjs/core/services/router';
import { middleware } from '#start/kernel';

// Home route (Public)
router.get('/', '#controllers/home_controller.index').as('home');

// Guest routes (login, register)
router
  .group(() => {
    router
      .group(() => {
        router.any('', '#controllers/login_controller.index').as('login.index');
        router.on('otp').renderInertia('auth/otp').as('login.otp');
        router.any('verify', '#controllers/login_controller.store').as('login.verify');
      })
      .prefix('login');

    router
      .group(() => {
        router.any('', '#controllers/register_controller.index').as('register.index');
      })
      .prefix('register');
  })
  .use(middleware.session()) // Session management
  .use(middleware.shield())  // CSRF protection (replaces middleware.web)
  .use(middleware.guest());  // Ensures unauthenticated users only

// Authenticated routes
router
  .group(() => {
    router
      .group(() => {
        router.get('me', '#controllers/users_controller.me').as('users.me');
        router.put('me', '#controllers/users_controller.updateMe').as('users.updateMe');
        router.delete('me', '#controllers/users_controller.destroy').as('users.destroy');
      })
      .prefix('users');

    // Settings Routes (Updated)
    router
      .group(() => {
        router.get('', '#controllers/settings_controller.index').as('settings.index'); // /settings
        router.get(':page', '#controllers/settings_controller.show').as('settings.show'); // /settings/:page
        router.put(':page', '#controllers/settings_controller.update').as('settings.update'); // PUT /settings/:page
      })
      .prefix('settings');

    router
      .group(() => {
        router.get('', '#controllers/allergies_controller.index').as('allergies.index');
        router.get('create', '#controllers/allergies_controller.create').as('allergies.create');
        router.post('', '#controllers/allergies_controller.store').as('allergies.store');
        router.get(':allergyName', '#controllers/allergies_controller.show').as('allergies.show');
        router.get(':allergyName/edit', '#controllers/allergies_controller.edit').as('allergies.edit');
        router.patch(':allergyName', '#controllers/allergies_controller.update').as('allergies.update');
        router.delete(':allergyName', '#controllers/allergies_controller.destroy').as('allergies.destroy');
      })
      .prefix('allergies');

    router
      .group(() => {
        router.get('', '#controllers/goals_controller.index').as('goals.index');
        router.get('create', '#controllers/goals_controller.create').as('goals.create');
        router.post('', '#controllers/goals_controller.store').as('goals.store');
        router.get(':id', '#controllers/goals_controller.show').as('goals.show');
        router.get(':id/edit', '#controllers/goals_controller.edit').as('goals.edit');
        router.put(':id', '#controllers/goals_controller.update').as('goals.update');
        router.delete(':id', '#controllers/goals_controller.destroy').as('goals.destroy');
      })
      .prefix('goals');

    router
      .group(() => {
        router.get('', '#controllers/diets_controller.index').as('diets.index');
        router.get('create', '#controllers/diets_controller.create').as('diets.create');
        router.post('', '#controllers/diets_controller.store').as('diets.store');
        router.get(':id', '#controllers/diets_controller.show').as('diets.show');
        router.get(':id/edit', '#controllers/diets_controller.edit').as('diets.edit');
        router.put(':id', '#controllers/diets_controller.update').as('diets.update');
        router.delete(':id', '#controllers/diets_controller.destroy').as('diets.destroy');
      })
      .prefix('diets');

    // Profiles Routes (Updated)
    router
      .group(() => {
        router.get('', '#controllers/profiles_controller.index').as('profiles.index'); // /profiles
        router.post('', '#controllers/profiles_controller.store').as('profiles.store'); // POST /profiles
        router.get('show', '#controllers/profiles_controller.show').as('profiles.show'); // /profiles/show
        router.put('', '#controllers/profiles_controller.update').as('profiles.update'); // PUT /profiles
        router.delete('', '#controllers/profiles_controller.destroy').as('profiles.destroy'); // DELETE /profiles
      })
      .prefix('profiles');

    // Challenges Management
    router
      .group(() => {
        router.get('', '#controllers/challenges_controller.index').as('challenges.index');
        router.get('create', '#controllers/challenges_controller.create').as('challenges.create');
        router.post('', '#controllers/challenges_controller.store').as('challenges.store');
        router.get(':id', '#controllers/challenges_controller.show').as('challenges.show');
        router.get(':id/edit', '#controllers/challenges_controller.edit').as('challenges.edit');
        router.put(':id', '#controllers/challenges_controller.update').as('challenges.update');
        router.delete(':id', '#controllers/challenges_controller.destroy').as('challenges.destroy');
      })
      .prefix('challenges');

    router
      .resource('activity', '#controllers/activities_controller')
      .as('activity'); // Named route prefix for resource

    // Inertia Pages
    router.on('calendar').renderInertia('calendar').as('calendar');
    router.on('messages').renderInertia('messages').as('messages');
    router.on('weight').renderInertia('weight').as('weight');
    router.on('diet').renderInertia('diet').as('diet');
    router.on('exercise').renderInertia('exercise').as('exercise');
    router.on('dashboard').renderInertia('dashboard').as('dashboard');

    router.post('logout', '#controllers/auth_controller.logout').as('logout');
  })
  .use(middleware.session()) // Session management
  .use(middleware.shield())  // CSRF protection (replaces middleware.web)
  .use(middleware.auth());   // Web session authentication

// Route Descriptions for Testing

// Public Routes
// GET / - Home page (home_controller.index)
// GET|POST /login - Login page (login_controller.index)
// GET /login/otp - OTP page (auth/otp)
// GET|POST /login/verify - Verify login (login_controller.store)
// GET|POST /register - Register page (register_controller.index)

// Authenticated Routes
// GET /users/me - View user profile
// PUT /users/me - Update user profile
// DELETE /users/me - Delete user account

// GET /settings - Main settings page (settings/page)
// GET /settings/:page - Subpage (e.g., /settings/profile renders settings/profile)
// PUT /settings/:page - Update settings for a specific page (e.g., PUT /settings/profile)

// GET /allergies - List allergies
// GET /allergies/create - Create allergy form
// POST /allergies - Store new allergy
// GET /allergies/:allergyName - Show allergy
// GET /allergies/:allergyName/edit - Edit allergy form
// PATCH /allergies/:allergyName - Update allergy
// DELETE /allergies/:allergyName - Delete allergy

// GET /goals - List goals
// GET /goals/create - Create goal form
// POST /goals - Store new goal
// GET /goals/:id - Show goal
// GET /goals/:id/edit - Edit goal form
// PUT /goals/:id - Update goal
// DELETE /goals/:id - Delete goal

// GET /diets - List diets
// GET /diets/create - Create diet form
// POST /diets - Store new diet
// GET /diets/:id - Show diet
// GET /diets/:id/edit - Edit diet form
// PUT /diets/:id - Update diet
// DELETE /diets/:id - Delete diet

// GET /profiles - View authenticated user's profile (profiles/index)
// POST /profiles - Create authenticated user's profile
// GET /profiles/show - Show authenticated user's profile details (profiles/show)
// PUT /profiles - Update authenticated user's profile
// DELETE /profiles - Delete authenticated user's profile

// GET /challenges - List challenges
// GET /challenges/create - Create challenge form
// POST /challenges - Store new challenge
// GET /challenges/:id - Show challenge
// GET /challenges/:id/edit - Edit challenge form
// PUT /challenges/:id - Update challenge
// DELETE /challenges/:id - Delete challenge

// GET /activity - List activities
// POST /activity - Store new activity
// GET /activity/:id - Show activity
// PUT /activity/:id - Update activity
// DELETE /activity/:id - Delete activity

// GET /calendar - Calendar page
// GET /messages - Messages page
// GET /weight - Weight page
// GET /diet - Diet page
// GET /exercise - Exercise page
// GET /dashboard - Dashboard page

// POST /logout - Logout and redirect