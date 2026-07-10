import PageHeader from '@/component/modules/PageHeader/PageHeader'
import ReservationDetails from '@/component/templates/Reservation/ReservationDetail'
import React from 'react'

export default function page() {
  return (
    <div>
      <PageHeader route="reservation"/>
      <ReservationDetails/>
    </div>
  )
}
