/* eslint-disable unicorn/filename-case */
// ~/components/sections/DietMealOfTheDay.tsx
export default function DietMealOfTheDay() {
  const meal = {
    name: 'Mediterranean Salad',
    description: 'A refreshing mix of veggies, olives, and feta cheese.',
    imageUrl:
      'https://img.freepik.com/free-photo/classic-greek-salad-fresh-vegetables-cucumber-tomato-sweet-pepper-lettuce-red-onion-feta-cheese-olives-with-olive-oil-healthy-food-top-view_1150-44957.jpg?uid=R54941212&ga=GA1.2.1469073921.1694071789&semt=ais_hybrid', // Add a sample image
  }

  return (
    <>
      <header className="w-full relative h-96 sm:h-96 lg:h-[400px] overflow-hidden">
        <div className="absolute bottom-20 p-4 sm:p-8 text-white w-full sm:w-[60%]">
          <h2 className="text-xs sm:text-sm lg:text-12 font-semibold">DIET OF THE WEEK</h2>
          <h1 className="text-2xl sm:text-3xl lg:text-5xl font-bold"></h1>
          <h1 className="text-2xl sm:text-3xl lg:text-5xl font-bold">{meal.name}</h1>
          <p className="mt-2 sm:mt-4 text-sm sm:text-lg lg:text-xl">{meal.description}</p>
        </div>
      </header>
    </>
  )
}
