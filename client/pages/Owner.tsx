import PageTitle from '@/components/PageTitle'
import { useParams } from 'react-router-dom'

function Owner() {
  const { ownerId } = useParams() // Replace with dynamic ownerId if needed

  return (
    <>
      <PageTitle title="Owner's Pets" />
    </>
  )
}

export default Owner
