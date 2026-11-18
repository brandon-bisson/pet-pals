import PageTitle from '@/components/PageTitle'
import useGetPets from '@/hooks/use-pets'

import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'

import React from 'react'
import Slider from 'react-slick'

// This is the starter Home page component
// This will be fully implemented in Feature 2
function Home() {
  const { data: pets, isPending, isError, error } = useGetPets()

  if (isPending) {
    return <h1>LOADING!</h1>
  } else if (isError) {
    return <p>No pets found! Error: {error.message}</p>
  }

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
  }

  return (
    <>
      <PageTitle title="WELCOME TO HOME!" />

      <Slider {...settings}>
        {pets.map((pet) => (
          <div key={pet.id} className="carousel-card">
            <img src={pet.imgUrl} alt={pet.name} />
            <h1>Pet Name: {pet.petName}</h1>
            <h1>Owner: {pet.name}</h1>
            <p>{pet.bio}</p>
          </div>
        ))}
      </Slider>
    </>
  )
}

export default Home
