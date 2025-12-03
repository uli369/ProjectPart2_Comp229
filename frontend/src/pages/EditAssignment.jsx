import { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate, useParams } from 'react-router-dom'

function EditAssignment() {
  const { id } = useParams()
  const navigate = useNavigate()

  const [title, setTitle] = useState('')
  const [courseCode, setCourseCode] = useState('')
  const [description, setDescription] = useState('')
  const [dueDate, setDueDate] = useState('')
  const [status, setStatus] = useState('Not Started')
  const [message, setMessage] = useState('')

  const token = localStorage.getItem('token')

  useEffect(() => {
    const loadAssignment = async () => {
      if (!token) {
        setMessage('You must be logged in to edit assignments.')
        return
      }

      try {
        const res = await axios.get(
          `http://localhost:3000/api/assignments/${id}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        )

        const a = res.data
        setTitle(a.title || '')
        setCourseCode(a.courseCode || '')
        setDescription(a.description || '')
        setDueDate(a.dueDate ? a.dueDate.substring(0, 10) : '')
        setStatus(a.status || 'Not Started')
      } catch (err) {
        setMessage('Could not load assignment.')
      }
    }

    loadAssignment()
  }, [id, token])

  const handleUpdate = async (e) => {
    e.preventDefault()

    if (!token) {
      setMessage('You must be logged in to edit assignments.')
      return
    }

    try {
      await axios.put(
        `http://localhost:3000/api/assignments/${id}`,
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

      setMessage('Assignment updated.')
      navigate('/')
    } catch (err) {
      setMessage('Could not update assignment.')
    }
  }

  return (
    <div>
      <h1>Edit Assignment</h1>

      <form
        onSubmit={handleUpdate}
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
          placeholder="Course Code"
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

        <button type="submit">Update Assignment</button>
      </form>

      <p>{message}</p>
    </div>
  )
}

export default EditAssignment
