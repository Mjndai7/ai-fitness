import { TextareaField } from './analytics/TextareaField'
import { InputField } from './analytics/InputField'

export function ActivityField({ data, setData }: any) {
  return (
    <div className="grid gap-4">
      <InputField
        label="Category"
        value={data.category}
        onChange={(e) => setData('category', e.target.value)}
      />
      <TextareaField
        label="Details"
        value={data.details}
        onChange={(e) => setData('details', e.target.value)}
      />
    </div>
  )
}
