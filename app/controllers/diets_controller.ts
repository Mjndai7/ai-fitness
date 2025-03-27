import type { HttpContext } from '@adonisjs/core/http';
import Diet from '#models/diet';
import User from '#models/user';
import { dietValidator, updateDietValidator } from '#validators/diet';
import { DateTime } from 'luxon';

export default class DietsController {
  /**
   * Display a listing of the user's diets
   */
  public async index({ auth, request, inertia }: HttpContext) {
    const user = (await auth.user) as User | undefined;
    if (!user) {
      return inertia.render('auth/login', {
        errors: { message: 'User not authenticated' },
      });
    }

    const { page = 1, per = 10, sort = 'createdAt', order = 'desc' } = request.qs();
    const diets = await user
      .related('diets') // Removed 'as const'
      .query()
      .orderBy(sort, order)
      .paginate(page, per);

    return inertia.render('diets/index', {
      diets: diets.toJSON(), // Pass paginated diets as props
    });
  }

  /**
   * Show the form for creating a new diet
   */
  public async create({ auth, inertia }: HttpContext) {
    const user = (await auth.user) as User | undefined;
    if (!user) {
      return inertia.render('auth/login', {
        errors: { message: 'User not authenticated' },
      });
    }

    return inertia.render('diets/create');
  }

  /**
   * Store a newly created diet
   */
  public async store({ auth, request, response, session, inertia }: HttpContext) {
    try {
      const user = (await auth.user) as User | undefined;
      if (!user) {
        return inertia.render('auth/login', {
          errors: { message: 'User not authenticated' },
        });
      }

      const payload = await request.validateUsing(dietValidator);

      let dayInstance: DateTime | null = null;
      if (payload.day) {
        dayInstance = DateTime.fromFormat(payload.day, 'yyyy-MM-dd');
        if (!dayInstance.isValid) {
          return inertia.render('diets/create', {
            errors: { day: 'Invalid date format for day. Use YYYY-MM-DD' },
            formData: payload,
          });
        }
        dayInstance = dayInstance.startOf('day');
      }

      const diet = await Diet.create({
        name: payload.name || null,
        details: payload.details || null,
        mealType: payload.mealType || null,
        day: dayInstance,
        calories: payload.calories || null,
        fats: payload.fats || null,
        proteins: payload.proteins || null,
        carbs: payload.carbs || null,
        nutritionChallenge: payload.nutritionChallenge || null,
        dietaryPreference: payload.dietaryPreference || null,
        waterIntake: payload.waterIntake || null,
      });

      await user.related('diets').attach([diet.id]); // Removed 'as const'

      session.flash('success', 'Diet added successfully');
      return response.redirect().toRoute('diets.index');
    } catch (error) {
      if (error.code === 'E_VALIDATION_FAILURE') {
        return inertia.render('diets/create', {
          errors: error.messages,
          formData: request.all(),
        });
      }
      console.error('Error adding diet:', error);
      return inertia.render('diets/create', {
        errors: { message: 'Failed to add diet', detail: error.message },
        formData: request.all(),
      });
    }
  }

  /**
   * Display a specific diet
   */
  public async show({ auth, request, inertia }: HttpContext) {
    try {
      const user = (await auth.user) as User | undefined;
      if (!user) {
        return inertia.render('auth/login', {
          errors: { message: 'User not authenticated' },
        });
      }

      const dietId = request.param('id');
      if (!dietId || isNaN(Number(dietId))) {
        return inertia.render('diets/index', {
          errors: { message: 'Valid diet ID is required in the URL' },
        });
      }

      const diet = await user
        .related('diets') // Removed 'as const'
        .query()
        .where('diets.id', Number(dietId))
        .first();

      if (!diet) {
        return inertia.render('diets/index', {
          errors: { message: 'Diet not found for this user' },
        });
      }

      return inertia.render('diets/show', {
        diet: diet.toJSON(), // Pass diet as props
      });
    } catch (error) {
      console.error('Error fetching diet:', error);
      return inertia.render('diets/index', {
        errors: { message: 'Failed to fetch diet', detail: error.message },
      });
    }
  }

  /**
   * Show the form for editing a diet
   */
  public async edit({ auth, request, inertia }: HttpContext) {
    try {
      const user = (await auth.user) as User | undefined;
      if (!user) {
        return inertia.render('auth/login', {
          errors: { message: 'User not authenticated' },
        });
      }

      const dietId = request.param('id');
      if (!dietId || isNaN(Number(dietId))) {
        return inertia.render('diets/index', {
          errors: { message: 'Valid diet ID is required in the URL' },
        });
      }

      const diet = await user
        .related('diets') // Removed 'as const'
        .query()
        .where('diets.id', Number(dietId))
        .first();

      if (!diet) {
        return inertia.render('diets/index', {
          errors: { message: 'Diet not found for this user' },
        });
      }

      return inertia.render('diets/edit', {
        diet: diet.toJSON(), // Pass diet as props for pre-filling form
      });
    } catch (error) {
      console.error('Error fetching diet for edit:', error);
      return inertia.render('diets/index', {
        errors: { message: 'Failed to fetch diet for editing', detail: error.message },
      });
    }
  }

  /**
   * Update a specific diet
   */
  public async update({ auth, request, response, session, inertia }: HttpContext) {
    try {
      const user = (await auth.user) as User | undefined;
      if (!user) {
        return inertia.render('auth/login', {
          errors: { message: 'User not authenticated' },
        });
      }

      const dietId = request.param('id');
      if (!dietId || isNaN(Number(dietId))) {
        return inertia.render('diets/edit', {
          errors: { message: 'Valid diet ID is required in the URL' },
          formData: request.all(),
        });
      }

      const diet = await user
        .related('diets') // Removed 'as const'
        .query()
        .where('diets.id', Number(dietId))
        .first();

      if (!diet) {
        return inertia.render('diets/index', {
          errors: { message: 'Diet not found for this user' },
        });
      }

      const payload = await request.validateUsing(updateDietValidator);

      let dayInstance: DateTime | null = diet.day;
      if (payload.day) {
        dayInstance = DateTime.fromFormat(payload.day, 'yyyy-MM-dd');
        if (!dayInstance.isValid) {
          return inertia.render('diets/edit', {
            errors: { day: 'Invalid date format for day. Use YYYY-MM-DD' },
            diet: diet.toJSON(),
            formData: payload,
          });
        }
        dayInstance = dayInstance.startOf('day');
      }

      await diet.merge({
        name: payload.name || diet.name,
        details: payload.details || diet.details,
        mealType: payload.mealType || diet.mealType,
        day: dayInstance,
        calories: payload.calories || diet.calories,
        fats: payload.fats || diet.fats,
        proteins: payload.proteins || diet.proteins,
        carbs: payload.carbs || diet.carbs,
        nutritionChallenge: payload.nutritionChallenge || diet.nutritionChallenge,
        dietaryPreference: payload.dietaryPreference || diet.dietaryPreference,
        waterIntake: payload.waterIntake || diet.waterIntake,
      }).save();

      session.flash('success', 'Diet updated successfully');
      return response.redirect().toRoute('diets.index');
    } catch (error) {
      if (error.code === 'E_VALIDATION_FAILURE') {
        return inertia.render('diets/edit', {
          errors: error.messages,
          formData: request.all(),
          diet: { id: request.param('id') }, // Pass diet ID to re-fetch on error
        });
      }
      console.error('Error updating diet:', error);
      return inertia.render('diets/edit', {
        errors: { message: 'Failed to update diet', detail: error.message },
        formData: request.all(),
        diet: { id: request.param('id') },
      });
    }
  }

  /**
   * Remove a specific diet
   */
  public async destroy({ auth, request, response, session, inertia }: HttpContext) {
    try {
      const user = (await auth.user) as User | undefined;
      if (!user) {
        return inertia.render('auth/login', {
          errors: { message: 'User not authenticated' },
        });
      }

      const dietId = request.param('id');
      if (!dietId || isNaN(Number(dietId))) {
        return inertia.render('diets/index', {
          errors: { message: 'Valid diet ID is required in the URL' },
        });
      }

      const diet = await user
        .related('diets') // Removed 'as const'
        .query()
        .where('diets.id', Number(dietId))
        .first();

      if (!diet) {
        return inertia.render('diets/index', {
          errors: { message: 'Diet not found for this user' },
        });
      }

      await user.related('diets').detach([diet.id]); // Removed 'as const'

      session.flash('success', 'Diet removed successfully');
      return response.redirect().toRoute('diets.index');
    } catch (error) {
      console.error('Error removing diet:', error);
      return inertia.render('diets/index', {
        errors: { message: 'Failed to remove diet', detail: error.message },
      });
    }
  }
}