import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useUser } from '../context/UserContext'
import { request } from '../api/client'
import { displayName } from '../utils/format'

export default function ProfilePage() {
  const { currentUser, users, business, refreshUsers } = useUser()
  const [form, setForm] = useState({
    name: currentUser.name,
    location: currentUser.location || '',
    bio: currentUser.bio || '',
    ...currentUser.attributes,
  })
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [saved, setSaved] = useState(false)

  function field(name) {
    return {
      value: form[name] || '',
      onChange: (e) => {
        setForm({ ...form, [name]: e.target.value })
        setSaved(false)
      },
    }
  }

  async function save(e) {
    e.preventDefault()
    setSaved(false)
    if (!form.name.trim() || (business && !form.businessName.trim())) {
      setError('Names cannot be blank.')
      return
    }
    setSaving(true)
    setError('')
    const { name, location, bio, ...attributes } = form
    const changes = { name: name.trim(), location, bio }
    if (business) changes.attributes = attributes
    try {
      await request('/users/me', currentUser.id, 'PATCH', changes)
      setSaved(true)
      refreshUsers()
    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <>
      <h1>My profile</h1>
      <div className="split">
        <form className="panel stack" onSubmit={save}>
          <h2>
            {business ? 'Business' : 'Customer'} · {currentUser.id}
          </h2>
          <label>
            Name
            <input required maxLength="120" {...field('name')} />
          </label>
          <label>
            Location
            <input maxLength="2000" {...field('location')} />
          </label>
          <label>
            Bio
            <textarea maxLength="2000" {...field('bio')} />
          </label>
          {business && (
            <>
              <label>
                Business name
                <input required maxLength="120" {...field('businessName')} />
              </label>
              <label>
                Address
                <input {...field('businessAddress')} />
              </label>
              <label>
                Business type
                <input {...field('businessType')} />
              </label>
              <label>
                Opening hours
                <input {...field('openingHours')} />
              </label>
            </>
          )}
          {error && <p role="alert">{error}</p>}
          {saved && <p role="status">Changes saved.</p>}
          <button disabled={saving}>{saving ? 'Saving…' : 'Save changes'}</button>
          <Link to={'/users/' + currentUser.id}>View public profile</Link>
        </form>
        <aside className="panel stack">
          <h2>Community</h2>
          {users
            .filter((user) => user.id !== currentUser.id)
            .map((user) => (
              <Link key={user.id} to={'/users/' + user.id}>
                {displayName(user)}
              </Link>
            ))}
        </aside>
      </div>
    </>
  )
}
