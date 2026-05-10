import {useState} from 'react'
import PasswordItem from '../PasswordItem'
import {v4 as uuidv4} from 'uuid'
import './index.css'

const PasswordManager = () => {
  const [website, setWebsite] = useState('')
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [passwordList, setPasswordList] = useState([])
  const [searchInput, setSearchInput] = useState('')
  const [showPasswords, setShowPasswords] = useState(false)

  const first = event => {
    setWebsite(event.target.value)
  }
  const second = event => {
    setUsername(event.target.value)
  }
  const third = event => {
    setPassword(event.target.value)
  }
  const onAddPassword = event => {
    event.preventDefault()
    if (website !== '' && username !== '' && password !== '') {
      const newPassword = {
        id: uuidv4(),
        website,
        username,
        password,
      }

      setPasswordList([...passwordList, newPassword])

      setWebsite('')
      setUsername('')
      setPassword('')
    }
  }
  const onDeletePassword = id => {
    const filteredList = passwordList.filter(each => each.id !== id)
    setPasswordList(filteredList)
  }
  const filteredPasswords = passwordList.filter(each =>
    each.website.toLowerCase().includes(searchInput.toLowerCase()),
  )

  return (
    <div className="total">
      <img
        className="img1"
        src="https://assets.ccbp.in/frontend/react-js/password-manager-logo-img.png"
        alt="app logo"
      />
      <div className="upper-card">
        <div className="card1">
          <form onSubmit={onAddPassword}>
            <h1 className="heading">Add New password</h1>
            <div className="inputs">
              <img
                src="https://assets.ccbp.in/frontend/react-js/password-manager-website-img.png"
                alt="website"
                className="icon"
              />
              <input
                type="text"
                placeholder="Enter Website"
                onChange={first}
                value={website}
              />
            </div>
            <div className="inputs">
              <img
                src="https://assets.ccbp.in/frontend/react-js/password-manager-username-img.png"
                alt="username"
                className="icon"
              />
              <input
                type="text"
                placeholder="Enter Username"
                onChange={second}
                value={username}
              />
            </div>
            <div className="inputs">
              <img
                src="https://assets.ccbp.in/frontend/react-js/password-manager-password-img.png"
                alt="password"
                className="icon"
              />
              <input
                type="password"
                placeholder="Enter Password"
                value={password}
                onChange={third}
              />
            </div>
            <button type="submit" className="add-btn">
              Add
            </button>
          </form>
        </div>
        <div>
          <img
            src="https://assets.ccbp.in/frontend/react-js/password-manager-search-img.png"
            alt="password manager"
            className="img2"
          />
        </div>
      </div>
      <div className="bottom-card">
        <div className="row">
          <div className="count-box">
            <h1 className="heading1">Your Passwords</h1>
            <p className="count">{filteredPasswords.length}</p>
          </div>
          <div className="search-box">
            <img
              src="https://assets.ccbp.in/frontend/react-js/password-manager-search-img.png"
              alt="search"
              className="icon"
            />
            <input
              type="search"
              placeholder="Search"
              value={searchInput}
              onChange={e => setSearchInput(e.target.value)}
            />
          </div>
        </div>
      </div>
      <hr className="line" />
      <div className="checkbox-row">
        <input
          type="checkbox"
          id="showPasswords"
          checked={showPasswords}
          onChange={() => setShowPasswords(!showPasswords)}
        />
        <label htmlFor="showPasswords">Show Passwords</label>
        {filteredPasswords.length === 0 ? (
          <div className="empty-view">
            <img
              src="https://assets.ccbp.in/frontend/react-js/no-passwords-img.png"
              alt="no passwords"
              className="empty-img"
            />
            <p>No Passwords</p>
          </div>
        ) : (
          <ul className="password-list">
            {filteredPasswords.map(each => (
              <PasswordItem
                key={each.id}
                details={each}
                showPasswords={showPasswords}
                deletePassword={onDeletePassword}
              />
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}
export default PasswordManager
