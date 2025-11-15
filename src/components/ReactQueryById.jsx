import { useQuery } from '@tanstack/react-query'
import React from 'react'
import { useParams } from 'react-router-dom'
import { getPost } from '../util/localStorageApi'

export default function ReactQueryById() {
    const { postId } = useParams()
    
    const fetchPostsId = async () => {
        const response = await getPost(postId)
        return response.data
    }
    
    const { data, isLoading, isError, error } = useQuery({
        queryKey: ['repoData', postId],
        queryFn: fetchPostsId,
    })
    
    if (isLoading) return <div>loading...</div>
    if (isError) return <div>{error.message}</div>

    const { title, body } = data || {}
    
    return (
        <div className='container2'>
            <h3>{title}</h3>
            <p>{body}</p>
        </div>
    )
}