import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination, Scrollbar, A11y } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import 'swiper/css/scrollbar'

export default function DietTypes() {
  const dietTypes = [
    {
      type: 'Workouts',
      description: 'Meals designed to fuel your workout.',
      image:
        'https://img.freepik.com/free-photo/world-health-day-celebration-with-healthy-food_23-2151183682.jpg?semt=ais_hybrid',
    },
    {
      type: 'Vegetarians',
      description: 'A plant-based diet for vegetarians.',
      image:
        'https://img.freepik.com/premium-photo/table-with-jar-beans-broccoli-some-other-food_1206963-66923.jpg?semt=ais_hybrid',
    },
    {
      type: 'Meat Lovers',
      description: 'High-protein meals for meat lovers.',
      image:
        'https://img.freepik.com/premium-photo/delicious-fresh-beef-vegetables-carrots-broccoli-cauliflower-black-plate-generative-ai_874904-120253.jpg?semt=ais_hybrid',
    },
    {
      type: 'Fluids',
      description: 'Fluid-based diets including juices and soups.',
      image:
        'https://img.freepik.com/premium-photo/table-with-jar-beans-broccoli-some-other-food_1206963-66923.jpg?semt=ais_hybrid',
    },
    {
      type: 'Intermittent Fasting',
      description: 'Meals for intermittent fasting schedules.',
      image:
        'https://media.istockphoto.com/id/1302129074/photo/blue-alarm-clock-on-white-plate-on-grey-table.jpg?s=612x612&w=0&k=20&c=EFIaertjIIX8rWDnpyvo61zGPhVK80XyiAqXKHeVLSs=',
    },
    {
      type: 'Keto',
      description: 'Low-carb, high-fat meals for Keto diets.',
      image:
        'https://media.istockphoto.com/id/1152434878/photo/buddha-bowl-with-grilled-avocado-asparagus-chickpeas-pea-sprouts-and-broccoli.jpg?s=612x612&w=0&k=20&c=3FAyCEowv-myXuYpgYLGQn8NyDaPhiwY-bADugqr7gg=',
    },
    {
      type: 'Paleo',
      description: 'Meals inspired by the Paleolithic era.',
      image:
        'https://media.istockphoto.com/id/1390699821/photo/assortment-of-healthy-food-for-clean-eating-flexitarian-mediterranean-diet.jpg?s=612x612&w=0&k=20&c=39WLpsVvtRwhVfpHor6_wMBERU9qxKwKbUBaBjv8A5Q=',
    },
    {
      type: 'Mediterranean',
      description: 'Meals rich in fruits, vegetables, and healthy fats.',
      image:
        'https://img.freepik.com/free-photo/classic-greek-salad-fresh-vegetables-cucumber-tomato-sweet-pepper-lettuce-red-onion-feta-cheese-olives-with-olive-oil-healthy-food-top-view_1150-44957.jpg?uid=R54941212&ga=GA1.2.1469073921.1694071789&semt=ais_hybrid',
    },
    {
      type: 'Vegan',
      description: 'Plant-based meals with no animal products.',
      image:
        'https://img.freepik.com/free-photo/buddha-bowl-dish-with-vegetables-legumes-top-view_1150-42589.jpg?uid=R54941212&ga=GA1.2.1469073921.1694071789&semt=ais_hybrid',
    },
    {
      type: 'Gluten-Free',
      description: 'Meals without gluten for those with sensitivities.',
      image:
        'https://media.istockphoto.com/id/155358940/photo/gluten-free-ingredients.jpg?s=612x612&w=0&k=20&c=BUcZaopm_kOvi6Z5YWwFexh-S_-WDM_IKoq9naTCzTM=',
    },
  ]

  return (
    <div className="w-full">
      <Swiper
        modules={[Pagination, Scrollbar, A11y]}
        spaceBetween={20}
        slidesPerView={1}
        pagination={{ clickable: true }}
        scrollbar={{ draggable: true }}
        breakpoints={{
          640: {
            slidesPerView: 1,
          },
          768: {
            slidesPerView: 2,
          },
          1024: {
            slidesPerView: 3,
          },
        }}
      >
        {dietTypes.map((diet) => (
          <SwiperSlide key={diet.type}>
            <div className="bg-white rounded-xl border-2 border-gray-100 overflow-hidden h-100">
              <div className="h-45 bg-white-200">
                <img src={diet.image} alt={diet.type} className="w-full  object-cover" />
              </div>
              <div className="p-4 h-40">
                <h3 className="text-xl font-semibold">{diet.type}</h3>
                <p className="text-gray-600 mt-2">{diet.description}</p>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  )
}
