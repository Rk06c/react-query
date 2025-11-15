import React from 'react'
import { useQuery } from '@tanstack/react-query'
import PulseLoader from '../styles/PulseLoader'
import { getPosts } from '../util/localStorageApi'

export default function ReactQueryFetchClick() {
    const fetchPosts = async () => {
        const response = await getPosts()
        return response.data
    }

    const { data, isFetching, isLoading, error, isError, refetch } = useQuery({
        queryKey: ['repoData'],
        queryFn: fetchPosts,
        enabled: false,
    })

    if (isLoading) return <PulseLoader/>
    if (isError) return <div>{error.message}</div>

    return (
        <div className="container">
            <h3>React Query Fetch</h3>
            <ul className="data">
                {data?.map((item) => (
                    <li key={item.id} className="card">
                        <h4>{item.title}</h4>
                        <p>{item.body}</p>
                    </li>
                ))}
            </ul>
            <button className="btn" onClick={refetch}>
                LoadData
            </button>
        </div>
    )
}