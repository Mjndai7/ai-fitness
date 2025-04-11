'use client'

import type React from 'react'

import { useState, useEffect } from 'react'
import { format } from 'date-fns'
import { CalendarIcon } from 'lucide-react'

import { Button } from '~/components/ui/button'
import { Calendar } from '~/components/ui/calendar'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '~/components/ui/dialog'
import { Input } from '~/components/ui/input'
import { Label } from '~/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '~/components/ui/select'
import { Popover, PopoverContent, PopoverTrigger } from '~/components/ui/popover'
import { Textarea } from '~/components/ui/textarea'
import { createDiet, updateDiet, type DietFormData } from '~/utils/diet-api'
import { toast } from 'sonner'
import type { Diet } from '~/types/diet'

interface MealFormModalProps {
  isOpen: boolean
  onClose: () => void
  onSave: () => void
  meal?: Diet // For editing existing meal
}

export function MealFormModal({ isOpen, onClose, onSave, meal }: MealFormModalProps) {
  const isEditing = !!meal
  const [isLoading, setIsLoading] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const [formData, setFormData] = useState<DietFormData>({
    name: '',
    mealType: 'breakfast',
    day: new Date().toISOString().split('T')[0],
    calories: 0,
    fats: 0,
    proteins: 0,
    carbs: 0,
    details: '',
    dietaryPreference: '',
  })

  // Initialize form with meal data when editing
  useEffect(() => {
    if (meal) {
      setFormData({
        name: meal.name || '',
        mealType: meal.mealType || 'breakfast',
        day: meal.day || new Date().toISOString().split('T')[0],
        calories: meal.calories || 0,
        fats: meal.fats || 0,
        proteins: meal.proteins || 0,
        carbs: meal.carbs || 0,
        details: meal.details || '',
        dietaryPreference: meal.dietaryPreference || '',
      })
    } else {
      // Reset form when adding new meal
      setFormData({
        name: '',
        mealType: 'breakfast',
        day: new Date().toISOString().split('T')[0],
        calories: 0,
        fats: 0,
        proteins: 0,
        carbs: 0,
        details: '',
        dietaryPreference: '',
      })
    }
    setErrors({})
  }, [meal, isOpen])

  const handleChange = (field: string, value: any) => {
    setFormData({
      ...formData,
      [field]:
        field === 'calories' || field === 'fats' || field === 'proteins' || field === 'carbs'
          ? Number(value)
          : value,
    })

    // Clear error for this field when user makes a change
    if (errors[field]) {
      const newErrors = { ...errors }
      delete newErrors[field]
      setErrors(newErrors)
    }
  }

  const handleDateSelect = (date: Date | undefined) => {
    if (date) {
      setFormData({
        ...formData,
        day: date.toISOString().split('T')[0],
      })
    }
  }

  // Add defensive checks for error handling
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setErrors({})

    try {
      if (isEditing && meal) {
        await updateDiet(meal.id, formData, {
          onSuccess: () => {
            onSave()
            onClose()
          },
          onError: (errors) => {
            // Ensure errors is an object before setting it
            if (errors && typeof errors === 'object') {
              setErrors(errors)
            } else {
              setErrors({ general: 'An unexpected error occurred' })
            }
          },
          onFinish: () => {
            setIsLoading(false)
          },
        })
      } else {
        await createDiet(formData, {
          onSuccess: () => {
            onSave()
            onClose()
          },
          onError: (errors) => {
            // Ensure errors is an object before setting it
            if (errors && typeof errors === 'object') {
              setErrors(errors)
            } else {
              setErrors({ general: 'An unexpected error occurred' })
            }
          },
          onFinish: () => {
            setIsLoading(false)
          },
        })
      }
    } catch (error) {
      toast.error('An unexpected error occurred')
      setErrors({ general: 'An unexpected error occurred' })
      setIsLoading(false)
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-[500px] max-h-[85vh] flex flex-col">
        <DialogHeader>
          <DialogTitle>{isEditing ? 'Edit Meal' : 'Add New Meal'}</DialogTitle>
          <DialogDescription>
            {isEditing
              ? 'Update the details of your meal.'
              : 'Enter the details of your meal below.'}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="flex flex-col flex-1 overflow-hidden">
          <div className="grid gap-4 py-4 overflow-y-auto pr-1 custom-scrollbar">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="meal-type" className="text-right">
                Meal Type
              </Label>
              <Select
                value={formData.mealType as string}
                onValueChange={(value) => handleChange('mealType', value)}
              >
                <SelectTrigger id="meal-type" className="col-span-3">
                  <SelectValue placeholder="Select meal type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="breakfast">Breakfast</SelectItem>
                  <SelectItem value="lunch">Lunch</SelectItem>
                  <SelectItem value="dinner">Dinner</SelectItem>
                  <SelectItem value="snack">Snack</SelectItem>
                </SelectContent>
              </Select>
              {errors.mealType && (
                <p className="text-destructive text-xs col-span-3 col-start-2">{errors.mealType}</p>
              )}
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="name" className="text-right">
                Name
              </Label>
              <Input
                id="name"
                value={formData.name || ''}
                onChange={(e) => handleChange('name', e.target.value)}
                className="col-span-3"
                required
              />
              {errors.name && (
                <p className="text-destructive text-xs col-span-3 col-start-2">{errors.name}</p>
              )}
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="date" className="text-right">
                Date
              </Label>
              <div className="col-span-3">
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className="w-full justify-start text-left font-normal"
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {formData.day ? format(new Date(formData.day), 'PPP') : 'Select date'}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0">
                    <Calendar
                      mode="single"
                      selected={formData.day ? new Date(formData.day) : undefined}
                      onSelect={handleDateSelect}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
                {errors.day && <p className="text-destructive text-xs mt-1">{errors.day}</p>}
              </div>
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="calories" className="text-right">
                Calories
              </Label>
              <Input
                id="calories"
                type="number"
                min="0"
                value={formData.calories || 0}
                onChange={(e) => handleChange('calories', e.target.value)}
                className="col-span-3"
              />
              {errors.calories && (
                <p className="text-destructive text-xs col-span-3 col-start-2">{errors.calories}</p>
              )}
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label className="text-right">Macros</Label>
              <div className="col-span-3 grid grid-cols-3 gap-2">
                <div>
                  <Label htmlFor="proteins" className="text-xs">
                    Protein (g)
                  </Label>
                  <Input
                    id="proteins"
                    type="number"
                    min="0"
                    value={formData.proteins || 0}
                    onChange={(e) => handleChange('proteins', e.target.value)}
                  />
                  {errors.proteins && <p className="text-destructive text-xs">{errors.proteins}</p>}
                </div>
                <div>
                  <Label htmlFor="carbs" className="text-xs">
                    Carbs (g)
                  </Label>
                  <Input
                    id="carbs"
                    type="number"
                    min="0"
                    value={formData.carbs || 0}
                    onChange={(e) => handleChange('carbs', e.target.value)}
                  />
                  {errors.carbs && <p className="text-destructive text-xs">{errors.carbs}</p>}
                </div>
                <div>
                  <Label htmlFor="fats" className="text-xs">
                    Fat (g)
                  </Label>
                  <Input
                    id="fats"
                    type="number"
                    min="0"
                    value={formData.fats || 0}
                    onChange={(e) => handleChange('fats', e.target.value)}
                  />
                  {errors.fats && <p className="text-destructive text-xs">{errors.fats}</p>}
                </div>
              </div>
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="dietaryPreference" className="text-right">
                Dietary Preference
              </Label>
              <Select
                value={formData.dietaryPreference || ''}
                onValueChange={(value) => handleChange('dietaryPreference', value)}
              >
                <SelectTrigger id="dietaryPreference" className="col-span-3">
                  <SelectValue placeholder="Select preference" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">None</SelectItem>
                  <SelectItem value="vegan">Vegan</SelectItem>
                  <SelectItem value="vegetarian">Vegetarian</SelectItem>
                  <SelectItem value="pescatarian">Pescatarian</SelectItem>
                  <SelectItem value="keto">Keto</SelectItem>
                  <SelectItem value="paleo">Paleo</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-4 items-start gap-4">
              <Label htmlFor="details" className="text-right pt-2">
                Details
              </Label>
              <Textarea
                id="details"
                value={formData.details || ''}
                onChange={(e) => handleChange('details', e.target.value)}
                placeholder="Add any additional details about this meal"
                className="col-span-3"
                rows={3}
              />
              {errors.details && (
                <p className="text-destructive text-xs col-span-3 col-start-2">{errors.details}</p>
              )}
            </div>
          </div>
          <DialogFooter className="pt-4 border-t mt-2">
            <Button type="button" variant="outline" onClick={onClose} disabled={isLoading}>
              Cancel
            </Button>
            <Button type="submit" disabled={isLoading}>
              {isLoading ? 'Saving...' : isEditing ? 'Update Meal' : 'Add Meal'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
