
import React from 'react'
import { Button } from "@/components/ui/button"
import Link from 'next/link'

export function ButtonDefault() {
  return <Button>Button</Button>
}

function Page() {
  return (
    <div className='bg-orange-300 min-h-screen flex justify-center items-center flex-col gap-y-6'>
      <h1 className='text-4xl font-bold '>Explore Our Blogs</h1>
      <Link href={'/blog'}>
      <Button>Explore</Button>
      </Link>
    </div>
  )
}

export default Page