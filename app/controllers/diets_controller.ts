import type { HttpContext } from "@adonisjs/core/http"
import Diet from "#models/diet"
import type User from "#models/user"
import { dietValidator, updateDietValidator } from "#validators/diet"
import { DateTime } from "luxon"

export default class DietsController {
  /**
   * Display a listing of the user's diets
   */
  public async index({ auth, request, inertia }: HttpContext) {
    const user = (await auth.user) as User | undefined
    if (!user) return inertia.render("auth/login")

    const { page = 1, per = 10, date, meal_type } = request.qs()

    const query = user.related("diets").query()

    if (date) {
      const dayStart = DateTime.fromFormat(date, "yyyy-MM-dd").startOf("day")
      const dayEnd = dayStart.endOf("day")
      query.whereBetween("day", [dayStart.toSQL(), dayEnd.toSQL()])
    } else {
      // Default to today if no date is provided
      const today = DateTime.now().startOf("day")
      const endOfDay = today.endOf("day")
      query.whereBetween("day", [today.toSQL(), endOfDay.toSQL()])
    }

    // Ensure meal_type filtering is case-insensitive and properly applied
    if (meal_type) {
      query.whereILike("mealType", meal_type)
    }

    const diets = await query.orderBy("day", "desc").paginate(page, per)

    return inertia.render("diets/index", {
      diets: diets.toJSON(),
      filters: { date, meal_type }, // Pass filters back to the frontend for debugging
    })
  }

  /**
   * Show the form for creating a new diet
   */
  public async create({ auth, inertia }: HttpContext) {
    const user = (await auth.user) as User | undefined
    if (!user) {
      return inertia.render("auth/login", {
        errors: { message: "User not authenticated" },
      })
    }

    return inertia.render("diets/create")
  }

  /**
   * Store a newly created diet
   */
  public async store({ auth, request, response, session, inertia }: HttpContext) {
    try {
      const user = (await auth.user) as User | undefined
      if (!user) {
        return inertia.render("auth/login", {
          errors: { message: "User not authenticated" },
        })
      }

      const payload = await request.validateUsing(dietValidator)
      const dayInstance = payload.day
        ? DateTime.fromFormat(payload.day, "yyyy-MM-dd").startOf("day")
        : DateTime.now().startOf("day")

      if (dayInstance && !dayInstance.isValid) {
        return inertia.render("diets/create", {
          errors: { day: "Invalid date format for day. Use YYYY-MM-DD" },
          formData: payload,
        })
      }

      const diet = await Diet.create({
        name: payload.name,
        mealType: payload.mealType,
        day: dayInstance,
        calories: payload.calories,
        fats: payload.fats,
        proteins: payload.proteins,
        carbs: payload.carbs,
        details: payload.details || null,
      })

      await user.related("diets").attach([diet.id])

      session.flash("success", "Diet added successfully")
      return response.redirect().toRoute("diets.index")
    } catch (error) {
      if (error.code === "E_VALIDATION_FAILURE") {
        return inertia.render("diets/create", {
          errors: error.messages,
          formData: request.all(),
        })
      }

      return inertia.render("diets/create", {
        errors: { message: "Failed to add diet", detail: error.message },
        formData: request.all(),
      })
    }
  }

  /**
   * Display a specific diet
   */
  public async show({ auth, request, inertia }: HttpContext) {
    try {
      const user = (await auth.user) as User | undefined
      if (!user) {
        return inertia.render("auth/login", {
          errors: { message: "User not authenticated" },
        })
      }

      const dietId = request.param("id")
      if (!dietId || isNaN(Number(dietId))) {
        return inertia.render("diets/index", {
          errors: { message: "Valid diet ID is required in the URL" },
        })
      }

      const diet = await user.related("diets").query().where("diets.id", Number(dietId)).first()

      if (!diet) {
        return inertia.render("diets/index", {
          errors: { message: "Diet not found for this user" },
        })
      }

      return inertia.render("diets/show", {
        diet: diet.toJSON(),
      })
    } catch (error) {
      console.error("Error fetching diet:", error)
      return inertia.render("diets/index", {
        errors: { message: "Failed to fetch diet", detail: error.message },
      })
    }
  }

  /**
   * Show the form for editing a diet
   */
  public async edit({ auth, request, inertia }: HttpContext) {
    try {
      const user = (await auth.user) as User | undefined
      if (!user) {
        return inertia.render("auth/login", {
          errors: { message: "User not authenticated" },
        })
      }

      const dietId = request.param("id")
      if (!dietId || isNaN(Number(dietId))) {
        return inertia.render("diets/index", {
          errors: { message: "Valid diet ID is required in the URL" },
        })
      }

      const diet = await user.related("diets").query().where("diets.id", Number(dietId)).first()

      if (!diet) {
        return inertia.render("diets/index", {
          errors: { message: "Diet not found for this user" },
        })
      }

      return inertia.render("diets/edit", {
        diet: diet.toJSON(),
      })
    } catch (error) {
      console.error("Error fetching diet for edit:", error)
      return inertia.render("diets/index", {
        errors: { message: "Failed to fetch diet for editing", detail: error.message },
      })
    }
  }

  /**
   * Update a specific diet
   */
  public async update({ auth, request, response, session, inertia }: HttpContext) {
    try {
      const user = (await auth.user) as User | undefined
      if (!user) {
        return inertia.render("auth/login", {
          errors: { message: "User not authenticated" },
        })
      }

      const dietId = request.param("id")
      if (!dietId || isNaN(Number(dietId))) {
        return inertia.render("diets/edit", {
          errors: { message: "Valid diet ID is required in the URL" },
          formData: request.all(),
        })
      }

      const diet = await user.related("diets").query().where("diets.id", Number(dietId)).first()

      if (!diet) {
        return inertia.render("diets/index", {
          errors: { message: "Diet not found for this user" },
        })
      }

      const payload = await request.validateUsing(updateDietValidator)

      let dayInstance: DateTime | null = diet.day
      if (payload.day) {
        dayInstance = DateTime.fromFormat(payload.day, "yyyy-MM-dd")
        if (!dayInstance.isValid) {
          return inertia.render("diets/edit", {
            errors: { day: "Invalid date format for day. Use YYYY-MM-DD" },
            diet: diet.toJSON(),
            formData: payload,
          })
        }
        dayInstance = dayInstance.startOf("day")
      }

      await diet
        .merge({
          name: payload.name || diet.name,
          mealType: payload.mealType || diet.mealType,
          day: dayInstance,
          calories: payload.calories ?? diet.calories,
          fats: payload.fats ?? diet.fats,
          proteins: payload.proteins ?? diet.proteins,
          carbs: payload.carbs ?? diet.carbs,
          details: payload.details ?? diet.details,
        })
        .save()

      session.flash("success", "Diet updated successfully")
      return response.redirect().toRoute("diets.index")
    } catch (error) {
      if (error.code === "E_VALIDATION_FAILURE") {
        return inertia.render("diets/edit", {
          errors: error.messages,
          formData: request.all(),
          diet: { id: request.param("id") },
        })
      }

      return inertia.render("diets/edit", {
        errors: { message: "Failed to update diet", detail: error.message },
        formData: request.all(),
        diet: { id: request.param("id") },
      })
    }
  }

  /**
   * Remove a specific diet
   */
  public async destroy({ auth, request, response, session, inertia }: HttpContext) {
    try {
      const user = (await auth.user) as User | undefined
      if (!user) {
        return inertia.render("auth/login", {
          errors: { message: "User not authenticated" },
        })
      }

      const dietId = request.param("id")
      if (!dietId || isNaN(Number(dietId))) {
        return inertia.render("diets/index", {
          errors: { message: "Valid diet ID is required in the URL" },
        })
      }

      const diet = await user.related("diets").query().where("diets.id", Number(dietId)).first()

      if (!diet) {
        return inertia.render("diets/index", {
          errors: { message: "Diet not found for this user" },
        })
      }

      await user.related("diets").detach([diet.id])

      session.flash("success", "Diet removed successfully")
      return response.redirect().toRoute("diets.index")
    } catch (error) {
      console.error("Error removing diet:", error)
      return inertia.render("diets/index", {
        errors: { message: "Failed to remove diet", detail: error.message },
      })
    }
  }
}
