import type { HttpContext } from '@adonisjs/core/http';
import Allergy from '#models/allergy';
import User from '#models/user';
import { createAllergyValidator, updateAllergyValidator } from '#validators/allergy';

export default class AllergiesController {
  public async index({ auth, request, inertia }: HttpContext) {
    const user = (await auth.user) as User;
    if (!user) {
      console.log('User is not authenticated');
      return inertia.render('auth/login', {
        errors: { serverError: 'You must be logged in to view allergies.' },
      });
    }

    const { page = 1, per = 10, sort = 'createdAt', order = 'desc' } = request.qs();
    console.log(`Fetching allergies for user ${user.id}, page: ${page}, per: ${per}, sort: ${sort}, order: ${order}`);
    const allergies = await user
      .related('allergies')
      .query()
      .orderBy(sort, order)
      .paginate(page, per);

    console.log(`Fetched allergies:`, allergies);
    return inertia.render('allergies/index', { allergies });
  }

  public async create({ auth, inertia }: HttpContext) {
    const user = (await auth.user) as User;
    if (!user) {
      console.log('User is not authenticated');
      return inertia.render('auth/login', {
        errors: { serverError: 'You must be logged in to add an allergy.' },
      });
    }

    console.log('Rendering create allergy page for user', user.id);
    return inertia.render('allergies/create');
  }

  public async store({ auth, request, response, session, inertia }: HttpContext) {
    const user = (await auth.user) as User;
    if (!user) {
      console.log('User is not authenticated');
      return inertia.render('auth/login', {
        errors: { serverError: 'You must be logged in to add an allergy.' },
      });
    }

    try {
      const payload = await request.validateUsing(createAllergyValidator);
      console.log('Payload received for store:', payload);

      // Ensure foodAllergiesIntolerances is a valid format (array or string)
      const allergyType = Array.isArray(payload.foodAllergiesIntolerances)
        ? payload.foodAllergiesIntolerances.join(',') // convert array to comma-separated string
        : payload.foodAllergiesIntolerances;

      let allergy = await Allergy.findBy('foodAllergiesIntolerances', allergyType);
      if (!allergy) {
        console.log('Allergy type not found, creating new allergy');
        allergy = await Allergy.create({ foodAllergiesIntolerances: allergyType });
      }

      const alreadyAssociated = await user
        .related('allergies')
        .query()
        .where('foodAllergiesIntolerances', allergyType)
        .first();

      if (alreadyAssociated) {
        console.log('This allergy is already associated with the user');
        return inertia.render('allergies/create', {
          errors: { serverError: 'This allergy is already associated with your account.' },
        });
      }

      console.log('Attaching allergy to user', user.id);
      await user.related('allergies').attach([allergy.id]);

      session.flash('success', 'Allergy added successfully.');
      return response.redirect('/allergies');
    } catch (error) {
      console.error('Error while adding allergy:', error);
      if (error.code === 'E_VALIDATION_FAILURE') {
        return inertia.render('allergies/create', {
          errors: error.messages,
        });
      }
      return inertia.render('allergies/create', {
        errors: { serverError: 'Failed to add allergy: ' + error.message },
      });
    }
  }

  public async show({ auth, request, inertia }: HttpContext) {
    const user = (await auth.user) as User;
    if (!user) {
      console.log('User is not authenticated');
      return inertia.render('auth/login', {
        errors: { serverError: 'You must be logged in to view an allergy.' },
      });
    }

    const allergyName = request.param('allergyName');
    if (!allergyName) {
      console.log('Allergy name is required');
      return inertia.render('allergies/index', {
        allergies: await user.related('allergies').query().paginate(1, 10),
        errors: { serverError: 'Allergy name is required.' },
      });
    }

    console.log(`Fetching allergy: ${allergyName}`);
    const allergy = await user
      .related('allergies')
      .query()
      .where('foodAllergiesIntolerances', allergyName)
      .first();

    if (!allergy) {
      console.log('Allergy not found:', allergyName);
      return inertia.render('allergies/index', {
        allergies: await user.related('allergies').query().paginate(1, 10),
        errors: { serverError: 'Allergy not found.' },
      });
    }

    console.log('Rendering allergy details:', allergy);
    return inertia.render('allergies/show', { allergy });
  }

  public async edit({ auth, request, inertia }: HttpContext) {
    const user = (await auth.user) as User;
    if (!user) {
      console.log('User is not authenticated');
      return inertia.render('auth/login', {
        errors: { serverError: 'You must be logged in to edit an allergy.' },
      });
    }

    const allergyName = request.param('allergyName');
    if (!allergyName) {
      console.log('Allergy name is required');
      return inertia.render('allergies/index', {
        allergies: await user.related('allergies').query().paginate(1, 10),
        errors: { serverError: 'Allergy name is required.' },
      });
    }

    console.log(`Fetching allergy to edit: ${allergyName}`);
    const allergy = await user
      .related('allergies')
      .query()
      .where('foodAllergiesIntolerances', allergyName)
      .first();

    if (!allergy) {
      console.log('Allergy not found:', allergyName);
      return inertia.render('allergies/index', {
        allergies: await user.related('allergies').query().paginate(1, 10),
        errors: { serverError: 'Allergy not found.' },
      });
    }

    console.log('Rendering edit allergy page:', allergy);
    return inertia.render('allergies/edit', { allergy });
  }

  public async update({ auth, request, response, session, inertia }: HttpContext) {
    const user = (await auth.user) as User;
    if (!user) {
      console.log('User is not authenticated');
      return inertia.render('auth/login', {
        errors: { serverError: 'You must be logged in to update an allergy.' },
      });
    }

    const allergyName = request.param('allergyName');
    if (!allergyName) {
      console.log('Allergy name is required');
      return inertia.render('allergies/edit', {
        errors: { serverError: 'Allergy name is required.' },
      });
    }

    console.log(`Fetching allergy for update: ${allergyName}`);
    const allergy = await user
      .related('allergies')
      .query()
      .where('foodAllergiesIntolerances', allergyName)
      .first();

    if (!allergy) {
      console.log('Allergy not found:', allergyName);
      return inertia.render('allergies.index', {
        allergies: await user.related('allergies').query().paginate(1, 10),
        errors: { serverError: 'Allergy not found.' },
      });
    }

    try {
      const payload = await request.validateUsing(updateAllergyValidator);
      console.log('Payload received for update:', payload);
      const newAllergyType = payload.foodAllergiesIntolerances;

      if (newAllergyType !== allergy.foodAllergiesIntolerances) {
        let newAllergy = await Allergy.findBy('foodAllergiesIntolerances', newAllergyType);
        if (!newAllergy) {
          console.log('Creating new allergy:', newAllergyType);
          newAllergy = await Allergy.create({ foodAllergiesIntolerances: newAllergyType });
        }

        console.log('Detaching old allergy and attaching new allergy');
        await user.related('allergies').detach([allergy.id]);
        await user.related('allergies').attach([newAllergy.id]);

        session.flash('success', 'Allergy updated successfully.');
        return response.redirect('/allergies');
      }

      session.flash('info', 'No changes made to allergy.');
      return response.redirect('/allergies');
    } catch (error) {
      console.error('Error while updating allergy:', error);
      if (error.code === 'E_VALIDATION_FAILURE') {
        return inertia.render('allergies/edit', {
          allergy,
          errors: error.messages,
        });
      }
      return inertia.render('allergies/edit', {
        allergy,
        errors: { serverError: 'Failed to update allergy: ' + error.message },
      });
    }
  }

  public async destroy({ auth, request, response, session, inertia }: HttpContext) {
    const user = (await auth.user) as User;
    if (!user) {
      console.log('User is not authenticated');
      return inertia.render('auth/login', {
        errors: { serverError: 'You must be logged in to remove an allergy.' },
      });
    }

    const allergyName = request.param('allergyName');
    if (!allergyName) {
      console.log('Allergy name is required');
      return inertia.render('allergies/index', {
        allergies: await user.related('allergies').query().paginate(1, 10),
        errors: { serverError: 'Allergy name is required.' },
      });
    }

    console.log(`Fetching allergy to remove: ${allergyName}`);
    const allergy = await user
      .related('allergies')
      .query()
      .where('foodAllergiesIntolerances', allergyName)
      .first();

    if (!allergy) {
      console.log('Allergy not found:', allergyName);
      return inertia.render('allergies.index', {
        allergies: await user.related('allergies').query().paginate(1, 10),
        errors: { serverError: 'Allergy not found.' },
      });
    }

    try {
      console.log('Detaching allergy from user', user.id);
      await user.related('allergies').detach([allergy.id]);

      session.flash('success', 'Allergy removed successfully.');
      return response.redirect('/allergies');
    } catch (error) {
      console.error('Error while removing allergy:', error);
      return inertia.render('allergies/index', {
        allergies: await user.related('allergies').query().paginate(1, 10),
        errors: { serverError: 'Failed to remove allergy: ' + error.message },
      });
    }
  }
}
