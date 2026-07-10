import PageHeader from '@/component/modules/PageHeader/PageHeader'
import Details from '@/component/templates/Contact/Details'
import React from 'react'

export default function page() {
  return (
    <div>
      <PageHeader route="contact"/>
      <Details/>
    </div>
  )
}
