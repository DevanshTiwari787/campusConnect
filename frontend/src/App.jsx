import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home.jsx'
import ClubDetail from './pages/ClubDetail.jsx'
import Header from './components/Header.jsx'
import SignIn from './pages/SignIn.jsx'
import SignUp from './pages/SignUp.jsx'

export default function App() {
  return (
    <div>
      <Header />
      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/clubs/:id" element={<ClubDetail />} />
          <Route path="/signin" element={<SignIn />} />
          <Route path="/signup" element={<SignUp />} />
        </Routes>
      </main>
      <footer className="footer">Made with ❤️ for campus life</footer>
    </div>
  )
}
