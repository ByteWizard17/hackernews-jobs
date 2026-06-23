import React from 'react'

function formatTime(ts) {
  if (!ts) return ''
  const d = new Date(ts * 1000)
  return d.toLocaleString()
}

export default function JobItem({ job }) {
  return (
    <article className="job-item">
      <h2 className="job-title">
        {job.url ? (
          <a href={job.url} target="_blank" rel="noopener noreferrer">
            {job.title}
          </a>
        ) : (
          job.title
        )}
      </h2>
      <div className="meta">
        <span className="by">Posted by: {job.by}</span>
        <span className="time">{formatTime(job.time)}</span>
      </div>
    </article>
  )
}
