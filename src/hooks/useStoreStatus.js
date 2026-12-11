import { useEffect, useState } from 'react'
import { getStoreStatus } from '../utils/schedule'

/** Estado abierto/cerrado, recalculado cada 30 segundos. */
export function useStoreStatus() {
  const [status, setStatus] = useState(() => getStoreStatus())

  useEffect(() => {
    const id = setInterval(() => setStatus(getStoreStatus()), 30_000)
    return () => clearInterval(id)
  }, [])

  return status
}
