export default function index(props: { allergies: PaginatedData<Alergy> }) {
  return (
    <div>
      {props.allergies.data.map((allergy) => (
        <div key={allergy.id}>
          <p>{allergy.name}</p>
        </div>
      ))}
    </div>
  )
}
