import React, { useEffect } from 'react'
import { useInfiniteQuery } from '@tanstack/react-query'
import { useInView } from 'react-intersection-observer'
import { getItems } from '../util/localStorageApi'

function InfiniteQueryScroll() {
    const fetchPosts = async ({ pageParam = 1 }) => {
        const response = await getItems(pageParam, 5)
        return response
    }

    const { data, isLoading, isError, fetchNextPage, hasNextPage, isFetching } = useInfiniteQuery({
        queryKey: ["items"],
        queryFn: fetchPosts,
        initialPageParam: 1,
        getNextPageParam: (lastPage, allPages) => {
            return lastPage.hasMore ? allPages.length + 1 : undefined
        }
    })

    const { ref, inView } = useInView()
    
    useEffect(() => {
        if (inView && hasNextPage) {
            fetchNextPage()
        }
    }, [inView, fetchNextPage, hasNextPage])

    if (isLoading) return <div> loading...</div>
    if (isError) return <div>Error loading data</div>

    return (
        <div className='container'>
            <h3>InfiniteQueryScroll</h3>
            <div className='posts-page'> 
                {data?.pages.map((page, pageIndex) => 
                    page.data.map((item) => (
                        <div className='data-page' key={item.id}> 
                            {item.name}
                        </div>
                    ))
                )}
            </div>
            <div ref={ref}> 
                {isFetching ? "loading..." : hasNextPage ? "Load more" : "No more items"}
            </div>
        </div>
    )
}

export default InfiniteQueryScroll