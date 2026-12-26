"use client"

import { useMemo, useState } from "react"

export type PackageOption = {
  _id: string
  title: string
  price: number
}

export function useBooking(packages: PackageOption[]) {
  const [date, setDate] = useState<Date | undefined>()
  const [time, setTime] = useState<string>()
  const [guests, setGuests] = useState(2)
  const [packageId, setPackageId] = useState<string | undefined>(
    packages?.[0]?._id
  )

  const selectedPackage = useMemo(
    () => packages?.find((p) => p._id === packageId),
    [packageId, packages]
  )

  const total = useMemo(
    () => (selectedPackage?.price || 0) * guests,
    [selectedPackage, guests]
  )

  return {
    state: { date, time, guests, packageId, total },
    actions: { setDate, setTime, setGuests, setPackageId },
  }
}