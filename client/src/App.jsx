import { useState } from 'react'
import './App.css'

const EXAMPLE_NETWORK_IDS = ['NET-1001', 'NET-1002', 'NET-1003']

function App() {
  const [networkId, setNetworkId] = useState('')
  const [status, setStatus] = useState('idle') // idle | loading | success | error
  const [result, setResult] = useState(null)
  const [errorMessage, setErrorMessage] = useState('')

  async function handleSubmit(event) {
    event.preventDefault()
    const trimmedId = networkId.trim()
    if (!trimmedId) {
      setStatus('error')
      setErrorMessage('Please enter a network ID.')
      setResult(null)
      return
    }

    setStatus('loading')
    setErrorMessage('')

    try {
      const response = await fetch(
        `/api/networks/${encodeURIComponent(trimmedId)}/roles`,
      )
      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Something went wrong.')
      }

      setResult(data)
      setStatus('success')
    } catch (err) {
      setResult(null)
      setStatus('error')
      setErrorMessage(err.message || 'Unable to reach the server.')
    }
  }

  return (
    <main className="page">
      <div className="card">
        <h1>Network Role Lookup</h1>
        <p className="subtitle">
          Enter a network ID to find the company and roles associated with it.
        </p>

        <form className="search-form" onSubmit={handleSubmit}>
          <label htmlFor="networkId" className="visually-hidden">
            Network ID
          </label>
          <input
            id="networkId"
            type="text"
            placeholder="e.g. NET-1001"
            value={networkId}
            onChange={(event) => setNetworkId(event.target.value)}
            autoComplete="off"
          />
          <button type="submit" disabled={status === 'loading'}>
            {status === 'loading' ? 'Searching…' : 'Search'}
          </button>
        </form>

        <p className="hint">
          Try:{' '}
          {EXAMPLE_NETWORK_IDS.map((id, index) => (
            <span key={id}>
              <button
                type="button"
                className="hint-chip"
                onClick={() => setNetworkId(id)}
              >
                {id}
              </button>
              {index < EXAMPLE_NETWORK_IDS.length - 1 ? ' ' : ''}
            </span>
          ))}
        </p>

        {status === 'error' && (
          <div className="alert alert-error" role="alert">
            {errorMessage}
          </div>
        )}

        {status === 'success' && result && (
          <div className="results">
            <h2>{result.companyName}</h2>
            <p className="results-meta">Network ID: {result.networkId}</p>

            {result.roles.length === 0 ? (
              <p>No roles found for this network ID.</p>
            ) : (
              <table>
                <thead>
                  <tr>
                    <th>Role</th>
                    <th>Department</th>
                  </tr>
                </thead>
                <tbody>
                  {result.roles.map((role) => (
                    <tr key={role.roleId}>
                      <td>{role.title}</td>
                      <td>{role.department}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}
      </div>
    </main>
  )
}

export default App
