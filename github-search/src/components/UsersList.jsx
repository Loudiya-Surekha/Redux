import React from 'react'
import { useSelector } from 'react-redux'

function UsersList() {
    const {users, loading, error } = useSelector((state)=> state.search);
    
    if(loading) return <p>Loading...</p>;
    if(error) return <p>{error}</p>

  return (
    <div>
        <ul>
            {users.map((user)=>(
                <li key={user.id}>{user.login}</li>
            ))}
        </ul>
    </div>
  )
}

export default UsersList