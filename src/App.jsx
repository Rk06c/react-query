import React, { useEffect } from 'react'
import './App.css'
import { BrowserRouter, NavLink, Routes, Route } from 'react-router-dom'
import Home from './components/Home'
import RegularFetch from './components/RegularFetch'
import ReactQueryFetch from './components/ReactQueryFetch'
import ReactQueryFetchClick from './components/ReactQueryFetchClick'
import ReactQueryById from './components/ReactQueryById'
import PaginatedQueries from './components/PaginatedQueries'
import InfiniteQuery from './components/InfiniteQuery'
import InfiniteQueryScroll from './components/InfiniteQueryScroll'
import UseQueryDemo from './components/UseQueryDemo'
import { initializeData } from './util/localStorageApi'

export default function App() {
  useEffect(() => {
    initializeData()
  }, [])

  return (
    <>
      <BrowserRouter>
        <nav className='navbar'>
          <NavLink to="/" className="nav-link">Home</NavLink>
          <NavLink to="/regular-fetch" className="nav-link">Regular</NavLink>
          <NavLink to="/react-query" className="nav-link">RactQuery</NavLink>
          <NavLink to='/react-query-click' className="nav-link">RQFClick</NavLink>
          <NavLink to="/paginated-query" className="nav-link"> pagination</NavLink>
          <NavLink to="/infinity-query" className="nav-link">Infinity</NavLink>
          <NavLink to="/infinity-scroll" className="nav-link">InfinityScroll</NavLink>
          <NavLink to="/use-query" className="nav-link">Mutating</NavLink>
        </nav>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/regular-fetch" element={<RegularFetch/>} />
          <Route path="/react-query" element={<ReactQueryFetch />} />
          <Route path="/react-query/:postId" element={<ReactQueryById/>} />
          <Route path='/react-query-click' element={<ReactQueryFetchClick />} />
          <Route path='/paginated-query' element={<PaginatedQueries/>}/>
          <Route path='/infinity-query' element={<InfiniteQuery/>}/>
          <Route path='/infinity-scroll' element={<InfiniteQueryScroll/>}/>
          <Route path='/use-query' element={<UseQueryDemo/>}/>
        </Routes>
      </BrowserRouter>      
    </>
  )
}