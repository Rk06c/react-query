import React from 'react'
import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router-dom'
import PulseLoader from '../styles/PulseLoader'
import { getPosts } from '../util/localStorageApi'

export default function ReactQueryFetch() {
    const fetchPosts = async () => {
        const response = await getPosts()
        return response.data
    }
    
    const { data, isFetching, isLoading, error, isError } = useQuery({
        queryKey: ['repoData'],
        queryFn: fetchPosts,
    })
    
    if (isLoading) return <PulseLoader/>
    if (isError) return <div>{error.message}</div>
    
    return (
        <div className='container'>
            <h3>React Query Fetch</h3>
            <ul className='data'>
                {data?.map((item) => {
                    return (
                        <Link key={item.id} to={`/react-query/${item.id}`}>
                            <li className='card' >
                                <h4>{item.title}</h4>
                            </li>
                        </Link>
                    )
                })}
            </ul>
        </div>
    )
}