import React from 'react'
import InputField from './fields/InputFields'
import SelectField from './fields/SelectField'

type Option = { id: number | string; name: string }

interface Props {
  data: any
  onChange: (e: React.ChangeEvent<any>) => void
  users: Option[]
  profiles: Option[]
  diets: Option[]
  allergies: Option[]
  goals: Option[]
  challenges: Option[]
  mealLogs: Option[]
  exerciseLogs: Option[]
}

const PlanFields: React.FC<Props> = ({
  data,
  onChange,
  users,
  profiles,
  diets,
  allergies,
  goals,
  challenges,
  mealLogs,
  exerciseLogs,
}) => (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
    <SelectField
      label="User"
      name="userId"
      value={data.userId}
      onChange={onChange}
      options={users}
    />
    <InputField label="Name" name="name" value={data.name} onChange={onChange} />
    <SelectField
      label="Type"
      name="type"
      value={data.type}
      onChange={onChange}
      options={[
        { id: 'meal', name: 'Meal' },
        { id: 'exercise', name: 'Exercise' },
      ]}
    />
    <InputField
      label="Duration (days)"
      name="duration"
      type="number"
      value={data.duration}
      onChange={onChange}
    />
    <SelectField
      label="Profile"
      name="profileId"
      value={data.profileId}
      onChange={onChange}
      options={profiles}
    />
    <SelectField
      label="Diet"
      name="dietId"
      value={data.dietId}
      onChange={onChange}
      options={diets}
    />
    <SelectField
      label="Allergy"
      name="allergyId"
      value={data.allergyId}
      onChange={onChange}
      options={allergies}
    />
    <SelectField
      label="Goal"
      name="goalId"
      value={data.goalId}
      onChange={onChange}
      options={goals}
    />
    <SelectField
      label="Challenge"
      name="challengeId"
      value={data.challengeId}
      onChange={onChange}
      options={challenges}
    />
    <SelectField
      label="Meal Log"
      name="mealLogId"
      value={data.mealLogId}
      onChange={onChange}
      options={mealLogs}
    />
    <SelectField
      label="Exercise Log"
      name="exerciseLogId"
      value={data.exerciseLogId}
      onChange={onChange}
      options={exerciseLogs}
    />
  </div>
)

export default PlanFields
