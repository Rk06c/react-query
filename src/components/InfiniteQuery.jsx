import React from 'react'
import { useInfiniteQuery } from '@tanstack/react-query'
import { getItems } from '../util/localStorageApi'

export default function InfiniteQuery() {
    const fetchPosts = async ({ pageParam = 1 }) => {
        const response = await getItems(pageParam, 5)
        return response
    }

    const { data, isLoading, isError, fetchNextPage, hasNextPage } = useInfiniteQuery({
        queryKey: ["items"],
        queryFn: fetchPosts,
        initialPageParam: 1,
        getNextPageParam: (lastPage, allPages) => {
            return lastPage.hasMore ? allPages.length + 1 : undefined
        }
    })

    if (isLoading) return <div> loading...</div>
    if (isError) return <div>Error loading data</div>
    
    return (
        <div className='container'>
            <h3 className='posts-page'>infinity query</h3>
            <div> 
                {data?.pages.map((page, pageIndex) => 
                    page.data.map((item) => (
                        <div className='data-page' key={item.id}> 
                            {item.name}
                        </div>
                    ))
                )}
            </div>
            <button onClick={() => fetchNextPage()} 
                disabled={!hasNextPage}
            >  
                Load More 
            </button>
        </div>
    )
}