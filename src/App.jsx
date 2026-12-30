import 'bootstrap/dist/css/bootstrap.min.css'
import 'react-widgets/styles.css'
import {
  HashRouter as Router,
  Route,
  Routes
} from 'react-router-dom'

import { projects } from './Components/projects'
import PageHome from './Components/PageHome'
import Navbar from './Components/NavBar'
import './App.scss'
import './appConfig'

const App = () => {
  return (
    <div className='app-container'>
      <div className='app-row-header'>
        <Navbar />
      </div>
      <div className='app-row-body'>
        <Routes>
          <Route path='/' element={<PageHome />} />
          {projects.map(({ path, component: Component }) =>
            <Route key={path} path={`/${path}`} element={<Component />} />
          )}
        </Routes>
      </div>
    </div>
  )
}

const AppWrapper = () =>
  <Router>
    <App />
  </Router>

export default AppWrapper
