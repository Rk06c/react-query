import React, { useState ,useEffect } from 'react'
import PulseLoader from '../styles/PulseLoader'
import { getPosts } from '../util/localStorageApi'

export default function RegularFetch() {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  
  const fetchData = async () => {
    setLoading(true)
    try {
      const response = await getPosts()
      setData(response.data)
      setLoading(false)
    } catch (error) {
      setLoading(false)
      setError(error)
    }
  }
  
  useEffect(() => {
    fetchData()
  }, [])
  
  if (loading) return <PulseLoader/>
  if (error) return <div className='error'><p>{error.message}</p></div>
  if (!data.length) return <div className='error'><p>no data found!</p></div>
  
  return (
    <div className='container'>
      <h3>Regular Fetch</h3>
      <div className='data'>
        {data.map((item) => {
          return (
            <div key={item.id} className='card'>
              <h4>{item.title}</h4>
              <p>{item.body}</p>
            </div>
          )
        })}
      </div>
    </div>
  )
}