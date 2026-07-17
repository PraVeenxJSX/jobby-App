import {Link, withRouter} from 'react-router-dom'
import Cookies from 'js-cookie'
import {FiLogOut} from 'react-icons/fi'
import {AiFillHome} from 'react-icons/ai'
import {BsBriefcaseFill} from 'react-icons/bs'

import './index.css'

const Header = props => {
  const onLogout = () => {
    Cookies.remove('jwt_token')

    const {history} = props
    history.replace('/login')
  }

  return (
    <nav className="header-nav">
      <Link to="/">
        <img
          src="https://assets.ccbp.in/frontend/react-js/logo-img.png"
          alt="website logo"
          className="logo"
        />
      </Link>

      <ul className="desktop-menu">
        <li>
          <Link to="/">Home</Link>
        </li>

        <li>
          <Link to="/jobs">Jobs</Link>
        </li>
      </ul>

      <button type="button" onClick={onLogout} className="logout-btn">
        Logout
      </button>

      <ul className="mobile-menu">
        <li>
          <Link to="/">
            <AiFillHome />
          </Link>
        </li>

        <li>
          <Link to="/jobs">
            <BsBriefcaseFill />
          </Link>
        </li>

        <li>
          <button type="button" onClick={onLogout}>
            <FiLogOut />
          </button>
        </li>
      </ul>
    </nav>
  )
}

export default withRouter(Header)
