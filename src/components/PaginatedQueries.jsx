import React, { useState } from 'react'
import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { getItems } from '../util/localStorageApi'

export default function PaginatedQueries() {
    const [page, setPage] = useState(1)
    
    const { isLoading, isError, data, error } = useQuery({
        queryKey: ['items', page],
        queryFn: () => getItems(page, 5),
        placeholderData: keepPreviousData,
    })
    
    const handlePageChange = (newPage) => {
        setPage(newPage)
    }
    
    if (isLoading) return <div>loading....</div>
    if (isError) return <div>{error.message}</div>
    
    return (      
        <div className='container'>
            <h3> Paginated Queries </h3>
            <div className='posts-page'>
                {data?.data.map((post) => (
                    <div key={post.id} className='data-page'>
                        <h4>{post.id}-{post.name}</h4>
                        <p>{post.color}</p>
                    </div>
                ))}
                <button className='btn-page'
                 onClick={() => handlePageChange(page - 1)}
                 disabled={page === 1}> Previous</button>
                 
                {[1, 2, 3, 4].map((pageNum) => (
                    <button key={pageNum} 
                            className={`btn-page ${page === pageNum ? 'active' : ''}`} 
                            onClick={() => handlePageChange(pageNum)}>
                        {pageNum}
                    </button>
                ))}
                
                <button className='btn-page'
                onClick={() => handlePageChange(page + 1)}
                disabled={page === 4}> Next</button>
            </div>
        </div>
    )
}