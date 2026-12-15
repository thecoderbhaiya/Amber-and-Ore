import { useEffect, useState } from 'react'
import { supabase } from './supabase'

function SupabaseTest() {
  const [status, setStatus] = useState('Checking connection...')

  useEffect(() => {
    async function checkConnection() {
      const { error } = await supabase
        .from('products')
        .select('id')
        .limit(1)

      if (error) {
        setStatus('Connection error: ' + error.message)
      } else {
        setStatus('Supabase Connected Successfully!')
      }
    }

    checkConnection()
  }, [])

  return <p>{status}</p>
}

export default SupabaseTest