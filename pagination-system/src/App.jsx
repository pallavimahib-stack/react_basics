import { useState, useEffect } from 'react'
import ItemList from './components/ItemList'
import Pagination from './components/Pagination'
import './index.css' // Import styles explicitly

function App() {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  
  const [currentPage, setCurrentPage] = useState(1)
  const [itemsPerPage] = useState(9) // 9 items looks good in a grid

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true)
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/posts')
        if (!response.ok) throw new Error('Failed to fetch data')
        const result = await response.json()
        setData(result)
        setError(null)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  // Get current items
  const indexOfLastItem = currentPage * itemsPerPage
  const indexOfFirstItem = indexOfLastItem - itemsPerPage
  const currentItems = data.slice(indexOfFirstItem, indexOfLastItem)

  // Change page
  const paginate = (pageNumber) => setCurrentPage(pageNumber)
  const nextPage = () => setCurrentPage((prev) => Math.min(prev + 1, Math.ceil(data.length / itemsPerPage)))
  const prevPage = () => setCurrentPage((prev) => Math.max(prev - 1, 1))

  return (
    <div className="app-container">
      <header className="header">
        <h1>Pagination System</h1>
        <p>Browse through posts elegantly</p>
      </header>
      
      <main>
        {loading ? (
          <div className="status-container">
            <div className="loader"></div>
          </div>
        ) : error ? (
          <div className="status-container">
            <div className="error">{error}</div>
          </div>
        ) : (
          <>
            <ItemList items={currentItems} />
            <Pagination 
              itemsPerPage={itemsPerPage} 
              totalItems={data.length} 
              currentPage={currentPage}
              paginate={paginate}
              nextPage={nextPage}
              prevPage={prevPage}
            />
          </>
        )}
      </main>
    </div>
  )
}

export default App
