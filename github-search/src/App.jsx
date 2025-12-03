import './App.css'
import SearchBar from './components/SearchBar'
import UsersList from './components/UsersList'

function App() {

  return (
    <>
     <div>
      <h2>GitHub User Search</h2>
      <SearchBar/>
      <UsersList/>
     </div>
    </>
  )
}

export default App
