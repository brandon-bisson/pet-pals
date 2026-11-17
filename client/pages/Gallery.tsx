import PageTitle from '@/components/PageTitle'

// This is a starter component for the Gallery feature
export default function Gallery() {
  return (
    <>
      <div>
        <PageTitle title="Pet Gallery" />
        <div className="text-center p-8">
          <p>This page will display a gallery of all pets.</p>
        </div>
      </div>
    </>
  )
}