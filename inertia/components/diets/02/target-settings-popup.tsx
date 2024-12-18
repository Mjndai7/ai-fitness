import { useState } from "react"
import { Button } from "~/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "~/components/ui/dialog"
import { Input } from "~/components/ui/input"
import { Label } from "~/components/ui/label"

interface TargetSettings {
  energy: number
  protein: number
  netCarbs: number
  fat: number
}

interface TargetSettingsPopupProps {
  currentTargets: TargetSettings
  onSave: (newTargets: TargetSettings) => void
}

export function TargetSettingsPopup({ currentTargets, onSave }: TargetSettingsPopupProps) {
  const [targets, setTargets] = useState<TargetSettings>(currentTargets)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setTargets(prev => ({ ...prev, [name]: parseFloat(value) || 0 }))
  }

  const handleSave = () => {
    onSave(targets)
  }

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">Set Targets</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Set Target Calories and Macronutrients</DialogTitle>
          <DialogDescription>
            Adjust your daily targets for energy and macronutrients here.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="energy" className="text-right">
              Energy
            </Label>
            <Input
              id="energy"
              name="energy"
              type="number"
              value={targets.energy}
              onChange={handleInputChange}
              className="col-span-3"
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="protein" className="text-right">
              Protein
            </Label>
            <Input
              id="protein"
              name="protein"
              type="number"
              value={targets.protein}
              onChange={handleInputChange}
              className="col-span-3"
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="netCarbs" className="text-right">
              Net Carbs
            </Label>
            <Input
              id="netCarbs"
              name="netCarbs"
              type="number"
              value={targets.netCarbs}
              onChange={handleInputChange}
              className="col-span-3"
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="fat" className="text-right">
              Fat
            </Label>
            <Input
              id="fat"
              name="fat"
              type="number"
              value={targets.fat}
              onChange={handleInputChange}
              className="col-span-3"
            />
          </div>
        </div>
        <DialogFooter>
          <Button onClick={handleSave}>Save changes</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}