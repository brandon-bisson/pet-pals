import PageTitle from '@/components/PageTitle'
import useGetPets from '@/hooks/use-get-pets'

import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'

import { useRef } from 'react'
import Slider from 'react-slick'

// This is the starter Home page component
// This will be fully implemented in Feature 2
function Home() {
  const { data: pets, isPending, isError, error } = useGetPets()
  const sliderRef = useRef<Slider | null>(null)

  if (isPending) {
    return <h1>LOADING!</h1>
  }

  if (isError) {
    return <p>Failed to load pets. Error: {error.message}</p>
  }
  if (pets.length === 0) {
    return <p>No pets found.</p>
  }

  const settings = {
    arrows: false,
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
  }

  return (
    <>
      <PageTitle title="WELCOME TO HOME!" />
      <div className="relative mx-auto max-w-4xl px-16">
        <button
          type="button"
          aria-label="Previous slide"
          onClick={() => sliderRef.current?.slickPrev()}
          className="absolute left-2 top-1/2 z-10 -translate-y-1/2 cursor-pointer rounded-full bg-black/60 px-3 py-2 text-white hover:bg-black/80"
        >
          ←
        </button>

        <Slider ref={sliderRef} {...settings}>
          {pets.map((pet) => (
            <div key={pet.id}>
              <img
                src={pet.imgUrl}
                alt={pet.name}
                className="mx-auto w-full max-w-2xl"
              />
              <h1 className="text-center">{pet.name}</h1>
              <p className="text-center">{pet.bio}</p>
            </div>
          ))}
        </Slider>

        <button
          type="button"
          aria-label="Next slide"
          onClick={() => sliderRef.current?.slickNext()}
          className="absolute right-2 top-1/2 z-10 -translate-y-1/2 cursor-pointer rounded-full bg-black/60 px-3 py-2 text-white hover:bg-black/80"
        >
          →
        </button>
      </div>
    </>
  )
}

export default Home
