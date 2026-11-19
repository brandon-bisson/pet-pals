import { Route, createRoutesFromElements } from 'react-router-dom'

import App from '@/components/layout/App'
import Home from '@/pages/Home'
import Pet from '@/pages/Pet'
import Random from '@/pages/Random.tsx'
import Owner from '@/pages/Owner'
import AddPet from '@/pages/AddPet'
import UpdatePet from '@/pages/UpdatePet'
import Gallery from '@/pages/Gallery'
import NotFound from '@/pages/NotFound'

export const routes = createRoutesFromElements(
	<Route path="/" element={<App />}>
		<Route index element={<Home />} />
		<Route path="/pets/:id" element={<Pet />} />
		<Route path="/pets/:id/edit" element={<UpdatePet />} />
		<Route path="/random" element={<Random />} />
		<Route path="/gallery" element={<Gallery />} />
		<Route path="/owners/:ownerId" element={<Owner />} />
		<Route path="/add-pet" element={<AddPet />} />
		<Route path="*" element={<NotFound />} />
	</Route>,
)
