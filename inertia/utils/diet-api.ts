
import { router } from "@inertiajs/react";
import { toast } from "~/components/ui/use-toast";

// Types
export interface DietFormData {
  name?: string;
  details?: string;
  mealType?: string;
  day?: string;
  calories?: number;
  fats?: number;
  proteins?: number;
  carbs?: number;
  nutritionChallenge?: string;
  dietaryPreference?: string;
  waterIntake?: number;
}

interface ApiOptions {
  onStart?: () => void;
  onSuccess?: (data?: any) => void;
  onError?: (errors: Record<string, string>) => void;
  onFinish?: () => void;
}

// Loading state management
const loadingStates: Record<string, boolean> = {}

/**
 * Get all diets with pagination
 */
export const getDiets = async (
  page = 1,
  perPage = 10,
  sort = "created_at",
  order = "desc",
  options: ApiOptions = {}
) => {
  const requestId = `get-diets-${Date.now()}`;
  loadingStates[requestId] = true;
  options.onStart?.();

  try {
    router.visit("/diets", {
      method: "get",
      data: { page, per: perPage, sort, order },
      preserveState: true,
      preserveScroll: true,
      onSuccess: (page) => {
  const dietsData = page.props.diets;

  console.log("Fetched diets:", dietsData);

  if (dietsData && Array.isArray(dietsData.data)) {
    options.onSuccess?.(dietsData.data); // ✅ Only send the array
  } else {
    console.warn("Response is not an array, using fallback data");
    options.onSuccess?.([]); // Fallback to empty array
  }
},
      onError: (errors) => {
        toast.error("Failed to fetch diets", {
          description: errors.message || "An unexpected error occurred"
        });
        options.onError?.(errors);
      },
      onFinish: () => {
        loadingStates[requestId] = false;
        options.onFinish?.();
      }
    });
  } catch (error) {
    toast.error("Failed to fetch diets", {
      description: "Network or server error"
    });
    options.onError?.({ message: "Network or server error" });
    loadingStates[requestId] = false;
    options.onFinish?.();
  }

  return () => loadingStates[requestId];
};


/**
 * Get a specific diet by ID
 */
export const getDiet = async (id: number, options: ApiOptions = {}) => {
  const requestId = `get-diet-${id}-${Date.now()}`;
  loadingStates[requestId] = true;
  options.onStart?.();

  router.get(`/diets/${id}`, {}, {
    preserveState: true,
    onSuccess: (page) => {
      const diet = page?.props?.diet;
      if (diet) {
        options.onSuccess?.(diet);
      } else {
        console.warn("Diet not found in response:", page);
        toast.warn("Diet not found");
      }
    },
    onError: (errors) => {
      const errorMessage = errors?.message || "An unexpected error occurred";
      toast.error("Failed to fetch diet details", { description: errorMessage });
      options.onError?.(errors);
    },
    onFinish: () => {
      loadingStates[requestId] = false;
      options.onFinish?.();
    }
  });

  return () => loadingStates[requestId];
};

/**
 * Create a new diet
 */
export const createDiet = async (dietData: DietFormData, options: ApiOptions = {}) => {
  const requestId = `create-diet-${Date.now()}`;
  loadingStates[requestId] = true;
  options.onStart?.();

  try {
    router.post("/diets", dietData, {
      preserveState: true,
      onSuccess: ({ flash, data }) => {
        if (flash?.status === 'success') {
          toast.success(flash.message, {
            description: "Your new meal has been recorded"
          });
          options.onSuccess?.();
        }
      },
      onError: (errors) => {
        toast.error("Failed to add diet", {
          description: Object.values(errors)[0] || "Please check the form for errors"
        });
        options.onError?.(errors);
      },
      onFinish: () => {
        loadingStates[requestId] = false;
        options.onFinish?.();
      }
    });
  } catch (error) {
    toast.error("Failed to add diet", {
      description: "Network or server error"
    });
    options.onError?.({ message: "Network or server error" });
    loadingStates[requestId] = false;
    options.onFinish?.();
  }

  return () => loadingStates[requestId];
}; // ✅ This closing brace was missing

/**
 * Update an existing diet
 */
export const updateDiet = async (id: number, dietData: DietFormData, options: ApiOptions = {}) => {
  const requestId = `update-diet-${id}-${Date.now()}`;
  loadingStates[requestId] = true;
  options.onStart?.();


  try {
    router.put(`/diets/${id}`, dietData, {
      preserveState: true,
      onSuccess: () => {
        toast.success("Diet updated successfully", {
          description: "Your meal information has been updated"
        });
        options.onSuccess?.();
      },
      onError: (errors) => {
        toast.error("Failed to update diet", {
          description: Object.values(errors)[0] || "Please check the form for errors"
        });
        options.onError?.(errors);
      },
      onFinish: () => {
        loadingStates[requestId] = false;
        options.onFinish?.();
      }
    });
  } catch (error) {
    toast.error("Failed to update diet", {
      description: "Network or server error"
    });
    options.onError?.({ message: "Network or server error" });
    loadingStates[requestId] = false;
    options.onFinish?.();
  }

  return () => loadingStates[requestId];
}

/**
 * Delete a diet
 */
export const deleteDiet = async (id: number, options: ApiOptions = {}) => {
  const requestId = `delete-diet-${id}-${Date.now()}`;
  loadingStates[requestId] = true;
  options.onStart?.();

  try {
    router.delete(`/diets/${id}`, {
      preserveState: true,
      onSuccess: () => {
        toast.success("Diet removed successfully", {
          description: "The meal has been deleted from your records"
        });
        options.onSuccess?.();
      },
      onError: (errors) => {
        toast.error("Failed to remove diet", {
          description: errors.message || "An unexpected error occurred"
        });
        options.onError?.(errors);
      },
      onFinish: () => {
        loadingStates[requestId] = false;
        options.onFinish?.();
      }
    });
  } catch (error) {
    toast.error("Failed to remove diet", {
      description: "Network or server error"
    });
    options.onError?.({ message: "Network or server error" });
    loadingStates[requestId] = false;
    options.onFinish?.();
  }

  return () => loadingStates[requestId];
}

/**
 * Track water intake by updating the diet record
 */
export const updateWaterIntake = async (id: number, waterIntake: number, options: ApiOptions = {}) => {
  const requestId = `update-water-${id}-${Date.now()}`;
  loadingStates[requestId] = true;
  options.onStart?.();

  try {
    router.put(`/diets/${id}`, { waterIntake }, {
      preserveState: true,
      onSuccess: () => {
        toast.success("Water intake updated", {
          description: `Recorded ${waterIntake}ml of water intake`
        });
        options.onSuccess?.();
      },
      onError: (errors) => {
        toast.error("Failed to update water intake", {
          description: errors.message || "An unexpected error occurred"
        });
        options.onError?.(errors);
      },
      onFinish: () => {
        loadingStates[requestId] = false;
        options.onFinish?.();
      }
    });
  } catch (error) {
    toast.error("Failed to update water intake", {
      description: "Network or server error"
    });
    options.onError?.({ message: "Network or server error" });
    loadingStates[requestId] = false;
    options.onFinish?.();
  }

  return () => loadingStates[requestId];
}

/**
 * Check if a request is loading
 */
export const isLoading = (requestId: string): boolean => {
  return !!loadingStates[requestId];
}
