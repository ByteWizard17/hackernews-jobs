import React, { useEffect, useState } from 'react'
import JobItem from './components/JobItem'

const JOB_IDS_URL = 'https://hacker-news.firebaseio.com/v0/jobstories.json'
const ITEM_URL = (id) => `https://hacker-news.firebaseio.com/v0/item/${id}.json`
const PAGE_SIZE = 6

export default function App() {
  const [ids, setIds] = useState([])
  const [jobs, setJobs] = useState([])
  const [offset, setOffset] = useState(0)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetchIds()
  }, [])

  useEffect(() => {
    if (ids.length > 0) {
      loadMore() // initial load
    }
   
  }, [ids])

  async function fetchIds() {
    setLoading(true)
    setError(null)
    try {
      const res = await fetch(JOB_IDS_URL)
      const data = await res.json()
      setIds(Array.isArray(data) ? data : [])
    } catch (e) {
      setError('Failed to fetch job IDs')
    } finally {
      setLoading(false)
    }
  }

  async function fetchJob(id) {
    try {
      const res = await fetch(ITEM_URL(id))
      return await res.json()
    } catch (e) {
      return null
    }
  }

  async function loadMore() {
    if (loading) return
    setLoading(true)
    setError(null)
    try {
      const nextIds = ids.slice(offset, offset + PAGE_SIZE)
      const fetched = await Promise.all(nextIds.map((id) => fetchJob(id)))
      const valid = fetched.filter(Boolean)
      setJobs((prev) => [...prev, ...valid])
      setOffset((o) => o + PAGE_SIZE)
    } catch (e) {
      setError('Failed to fetch jobs')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="app">
      <header>
        <h1>Hacker News Job Board</h1>
      </header>
      <main>
        {error && <div className="error">{error}</div>}
        <div className="jobs">
          {jobs.map((job) => (
            <JobItem key={job.id} job={job} />
          ))}
        </div>
        <div className="controls">
          {offset < ids.length ? (
            <button onClick={loadMore} disabled={loading}>
              {loading ? 'Loading...' : 'Load more'}
            </button>
          ) : (
            <div className="end">No more jobs</div>
          )}
        </div>
      </main>
      <footer>
        <small>Data from Hacker News API</small>
      </footer>
    </div>
  )
}
