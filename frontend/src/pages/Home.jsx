import { useEffect, useState } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'

function Home() {
  const [assignments, setAssignments] = useState([])
  const [title, setTitle] = useState('')
  const [courseCode, setCourseCode] = useState('')
  const [description, setDescription] = useState('')
  const [dueDate, setDueDate] = useState('')
  const [status, setStatus] = useState('Not Started')
  const [message, setMessage] = useState('')

  const token = localStorage.getItem('token')

  const fetchAssignments = async () => {
    if (!token) {
      setAssignments([])
      setMessage('Please log in to view your assignments.')
      return
    }

    try {
      const res = await axios.get('http://localhost:3000/api/assignments', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      setAssignments(res.data)
      setMessage('')
    } catch (err) {
      setMessage('Could not load assignments.')
    }
  }

  useEffect(() => {
    fetchAssignments()
  }, [])

  const handleCreate = async (e) => {
    e.preventDefault()

    if (!token) {
      setMessage('You must be logged in to add assignments.')
      return
    }

    try {
      await axios.post(
        'http://localhost:3000/api/assignments',
        {
          title,
          courseCode,
          description,
          dueDate,
          status,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )

      setMessage('Assignment created.')
      setTitle('')
      setCourseCode('')
      setDescription('')
      setDueDate('')
      setStatus('Not Started')

      fetchAssignments()
    } catch (err) {
      setMessage('Could not create assignment.')
    }
  }

  const handleDelete = async (id) => {
    if (!token) {
      setMessage('You must be logged in to delete assignments.')
      return
    }

    try {
      await axios.delete(`http://localhost:3000/api/assignments/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      setMessage('Assignment deleted.')
      fetchAssignments()
    } catch (err) {
      setMessage('Could not delete assignment.')
    }
  }

  return (
    <div>
      <h1>Welcome to StudyTrack</h1>

      {!token && (
        <p>Please log in or register to manage your assignments.</p>
      )}

      {token && (
        <>
          <h2>Your Assignments</h2>

          {assignments.length === 0 && <p>No assignments yet.</p>}

          <ul>
            {assignments.map((a) => (
              <li key={a._id}>
                <strong>{a.title}</strong> – {a.courseCode} – {a.status}{' '}
                <Link to={`/edit/${a._id}`}>Edit</Link>{' '}
                <button
                  type="button"
                  onClick={() => handleDelete(a._id)}
                  style={{ marginLeft: '5px' }}
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>

          <h2>Add New Assignment</h2>

          <form
            onSubmit={handleCreate}
            style={{
              display: 'flex',
              flexDirection: 'column',
              width: '300px',
              gap: '8px',
            }}
          >
            <input
              type="text"
              placeholder="Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />

            <input
              type="text"
              placeholder="Course Code (e.g. COMP229)"
              value={courseCode}
              onChange={(e) => setCourseCode(e.target.value)}
              required
            />

            <textarea
              placeholder="Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
            />

            <input
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
            />

            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option>Not Started</option>
              <option>In Progress</option>
              <option>Completed</option>
            </select>

            <button type="submit">Save Assignment</button>
          </form>
        </>
      )}

      <p>{message}</p>
    </div>
  )
}

export default Home
