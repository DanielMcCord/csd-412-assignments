import './App.css'
import BooksPage from './components/BooksPage'
import AuthorsPage from './components/AuthorsPage'
import PublishersPage from './components/PublishersPage'

function App() {
  return (
    <>
      <h1>Library Manager</h1>
      <p>Node/Express API + React client</p>
      <BooksPage />
      <AuthorsPage />
      <PublishersPage />
    </>
  )
}

export default App
