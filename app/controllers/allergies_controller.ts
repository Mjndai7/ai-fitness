import type { HttpContext } from '@adonisjs/core/http';
import Allergy from '#models/allergy';
import User from '#models/user';
import { createAllergyValidator, updateAllergyValidator } from '#validators/allergy';

export default class AllergiesController {
  public async index({ auth, request, inertia }: HttpContext) {
    const user = await auth.user as User;
    if (!user) {
      return inertia.render('auth/login', {
        errors: { serverError: 'You must be logged in to view allergies.' }
      });
    }

    const { page = 1, per = 10, sort = 'createdAt', order = 'desc' } = request.qs();
    const allergies = await user.related('allergies')
      .query()
      .orderBy(sort, order)
      .paginate(page, per);

    return inertia.render('allergies/index', { allergies });
  }

  public async create({ auth, inertia }: HttpContext) {
    const user = await auth.user as User;
    if (!user) {
      return inertia.render('auth/login', {
        errors: { serverError: 'You must be logged in to add an allergy.' }
      });
    }

    return inertia.render('allergies/create');
  }

  public async store({ auth, request, inertia }: HttpContext) {
    const user = await auth.user as User;
    if (!user) {
      return inertia.render('auth/login', {
        errors: { serverError: 'You must be logged in to add an allergy.' }
      });
    }

    try {
      const payload = await request.validateUsing(createAllergyValidator);
      const allergyType = payload.foodAllergiesIntolerances;

      let allergy = await Allergy.findBy('foodAllergiesIntolerances', allergyType);
      if (!allergy) {
        allergy = await Allergy.create({ foodAllergiesIntolerances: allergyType });
      }

      const alreadyAssociated = await user.related('allergies')
        .query()
        .where('foodAllergiesIntolerances', allergyType)
        .first();

      if (alreadyAssociated) {
        return inertia.render('allergies/create', {
          errors: { serverError: 'This allergy is already associated with your account.' }
        });
      }

      await user.related('allergies').attach([allergy.id]);

      return inertia.render('allergies/index', {
        allergies: await user.related('allergies').query().paginate(1, 10),
        flash: { success: 'Allergy added successfully.' }
      });
    } catch (error) {
      if (error.code === 'E_VALIDATION_FAILURE') {
        return inertia.render('allergies/create', {
          errors: error.messages
        });
      }
      return inertia.render('allergies/create', {
        errors: { serverError: 'Failed to add allergy: ' + error.message }
      });
    }
  }

  public async show({ auth, request, inertia }: HttpContext) {
    const user = await auth.user as User;
    if (!user) {
      return inertia.render('auth/login', {
        errors: { serverError: 'You must be logged in to view an allergy.' }
      });
    }

    const { allergyName } = request.qs();
    if (!allergyName) {
      return inertia.render('allergies/index', {
        allergies: await user.related('allergies').query().paginate(1, 10),
        errors: { serverError: 'Allergy name is required.' }
      });
    }

    const allergy = await user.related('allergies')
      .query()
      .where('foodAllergiesIntolerances', allergyName)
      .first();

    if (!allergy) {
      return inertia.render('allergies/index', {
        allergies: await user.related('allergies').query().paginate(1, 10),
        errors: { serverError: 'Allergy not found.' }
      });
    }

    return inertia.render('allergies/show', { allergy });
  }

  public async edit({ auth, request, inertia }: HttpContext) {
    const user = await auth.user as User;
    if (!user) {
      return inertia.render('auth/login', {
        errors: { serverError: 'You must be logged in to edit an allergy.' }
      });
    }

    const { allergyName } = request.qs();
    if (!allergyName) {
      return inertia.render('allergies/index', {
        allergies: await user.related('allergies').query().paginate(1, 10),
        errors: { serverError: 'Allergy name is required.' }
      });
    }

    const allergy = await user.related('allergies')
      .query()
      .where('foodAllergiesIntolerances', allergyName)
      .first();

    if (!allergy) {
      return inertia.render('allergies/index', {
        allergies: await user.related('allergies').query().paginate(1, 10),
        errors: { serverError: 'Allergy not found.' }
      });
    }

    return inertia.render('allergies/edit', { allergy });
  }

  public async update({ auth, request, inertia }: HttpContext) {
    const user = await auth.user as User;
    if (!user) {
      return inertia.render('auth/login', {
        errors: { serverError: 'You must be logged in to update an allergy.' }
      });
    }

    const { allergyName } = request.qs();
    if (!allergyName) {
      return inertia.render('allergies/edit', {
        errors: { serverError: 'Allergy name is required.' }
      });
    }

    const allergy = await user.related('allergies')
      .query()
      .where('foodAllergiesIntolerances', allergyName)
      .first();

    if (!allergy) {
      return inertia.render('allergies/index', {
        allergies: await user.related('allergies').query().paginate(1, 10),
        errors: { serverError: 'Allergy not found.' }
      });
    }

    try {
      const payload = await request.validateUsing(updateAllergyValidator);
      const newAllergyType = payload.foodAllergiesIntolerances;

      if (newAllergyType !== allergy.foodAllergiesIntolerances) {
        let newAllergy = await Allergy.findBy('foodAllergiesIntolerances', newAllergyType);
        if (!newAllergy) {
          newAllergy = await Allergy.create({ foodAllergiesIntolerances: newAllergyType });
        }

        await user.related('allergies').detach([allergy.id]);
        await user.related('allergies').attach([newAllergy.id]);

        return inertia.render('allergies/index', {
          allergies: await user.related('allergies').query().paginate(1, 10),
          flash: { success: 'Allergy updated successfully.' }
        });
      }

      return inertia.render('allergies/index', {
        allergies: await user.related('allergies').query().paginate(1, 10),
        flash: { info: 'No changes made to allergy.' }
      });
    } catch (error) {
      if (error.code === 'E_VALIDATION_FAILURE') {
        return inertia.render('allergies/edit', {
          allergy,
          errors: error.messages
        });
      }
      return inertia.render('allergies/edit', {
        allergy,
        errors: { serverError: 'Failed to update allergy: ' + error.message }
      });
    }
  }

  public async destroy({ auth, request, inertia }: HttpContext) {
    const user = await auth.user as User;
    if (!user) {
      return inertia.render('auth/login', {
        errors: { serverError: 'You must be logged in to remove an allergy.' }
      });
    }

    const { allergyName } = request.qs();
    if (!allergyName) {
      return inertia.render('allergies/index', {
        allergies: await user.related('allergies').query().paginate(1, 10),
        errors: { serverError: 'Allergy name is required.' }
      });
    }

    const allergy = await user.related('allergies')
      .query()
      .where('foodAllergiesIntolerances', allergyName)
      .first();

    if (!allergy) {
      return inertia.render('allergies/index', {
        allergies: await user.related('allergies').query().paginate(1, 10),
        errors: { serverError: 'Allergy not found.' }
      });
    }

    try {
      await user.related('allergies').detach([allergy.id]);

      return inertia.render('allergies/index', {
        allergies: await user.related('allergies').query().paginate(1, 10),
        flash: { success: 'Allergy removed successfully.' }
      });
    } catch (error) {
      return inertia.render('allergies/index', {
        allergies: await user.related('allergies').query().paginate(1, 10),
        errors: { serverError: 'Failed to remove allergy: ' + error.message }
      });
    }
  }
}