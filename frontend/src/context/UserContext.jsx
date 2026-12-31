import { createContext, useContext, useState } from 'react'
import useApi from '../hooks/useApi'
import Feedback from '../components/Feedback'
import { isBusiness } from '../utils/format'

const UserContext = createContext(null)
const storageKey = 'food-rescue.userId'

export function UserProvider({ children }) {
  const [selected, setSelected] = useState(() => localStorage.getItem(storageKey))
  const { result, error, retry } = useApi('/users', null, true, true)
  if (error || !result)
    return (
      <main>
        <Feedback error={error} retry={retry} />
      </main>
    )

  const users = result.data
  const currentUser =
    users.find((user) => user.id === selected) ||
    users.find((user) => !isBusiness(user)) ||
    users[0]

  function switchUser(id) {
    localStorage.setItem(storageKey, id)
    setSelected(id)
  }

  const value = {
    users,
    currentUser,
    business: isBusiness(currentUser),
    switchUser,
    refreshUsers: retry,
  }
  return <UserContext.Provider value={value}>{children}</UserContext.Provider>
}

export function useUser() {
  return useContext(UserContext)
}
