import React from 'react'
import TextAreaField from './TextAreaField'

type Props = {
  hasHealthIssues: boolean
  healthIssuesDetails: string
  onChange: (e: React.ChangeEvent<any>) => void
}

const HealthIssuesSection: React.FC<Props> = ({
  hasHealthIssues,
  healthIssuesDetails,
  onChange,
}) => (
  <>
    <div>
      <label className="inline-flex items-center gap-2">
        <input
          type="checkbox"
          name="hasHealthIssues"
          checked={hasHealthIssues}
          onChange={onChange}
          className="form-checkbox"
        />
        Has Health Issues
      </label>
    </div>
    {hasHealthIssues && (
      <TextAreaField
        label="Health Issues Details"
        name="healthIssuesDetails"
        value={healthIssuesDetails}
        onChange={onChange}
      />
    )}
  </>
)

export default HealthIssuesSection
