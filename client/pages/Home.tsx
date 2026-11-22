import PageTitle from '@/components/PageTitle'
import useGetPets from '@/hooks/use-get-pets'

import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'

import { useRef } from 'react'
import Slider from 'react-slick'

// This is the starter Home page component
// This will be fully implemented in Feature 2
function Home() {
  const { data: pets, isPending, isError } = useGetPets()
  const sliderRef = useRef<Slider | null>(null)

  if (isPending) {
    return <p className="p-8 text-center">Loading pets…</p>
  } else if (isError) {
    return (
      <p className="p-8 text-center">
        Sorry, we couldn&apos;t load the pets. Please try again later.
      </p>
    )
  } else if (pets.length === 0) {
    return <p className="p-8 text-center">No pets found.</p>
  }

  const settings = {
    arrows: false,
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
  }

  const arrowClasses =
    'absolute top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-xl text-white hover:bg-black/80 focus:outline-none focus-visible:ring-4 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900'

  return (
    <>
      <PageTitle title="WELCOME TO HOME!" />
      <div className="relative mx-auto max-w-4xl px-14 pb-10 md:px-16">
        <button
          type="button"
          aria-label="Previous pet"
          onClick={() => sliderRef.current?.slickPrev()}
          className={`${arrowClasses} left-1 md:left-2`}
        >
          ←
        </button>

        <Slider ref={sliderRef} {...settings}>
          {pets.map((pet) => (
            <div key={pet.id} className="pb-6">
              <img
                src={pet.imgUrl}
                alt={`${pet.name}, a ${pet.breed.toLowerCase()} ${pet.species.toLowerCase()}`}
                className="mx-auto w-full max-w-2xl"
              />
              <h2 className="mt-2 text-center text-lg font-bold">{pet.name}</h2>
              <p className="text-center">{pet.bio}</p>
            </div>
          ))}
        </Slider>

        <button
          type="button"
          aria-label="Next pet"
          onClick={() => sliderRef.current?.slickNext()}
          className={`${arrowClasses} right-1 md:right-2`}
        >
          →
        </button>
      </div>
    </>
  )
}

export default Home
