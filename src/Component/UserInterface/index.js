import {useState} from 'react'
import Password from '../Password'
import './index.css'

const UserInterface = () => {
  const [listPassword, setListPassword] = useState([])
  const [website, setWebsite] = useState('')
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [searchInput, setSearchInput] = useState('')
  const [showPasswords, setShowPasswords] = useState(false)

  const onChangeWebsiteText = event => {
    setWebsite(event.target.value)
  }
  const onChangeUserName = event => {
    setUsername(event.target.value)
  }
  const onChangePassword = event => {
    setPassword(event.target.value)
  }
  const onChangeSearchInput = event => {
    setSearchInput(event.target.value)
  }
  const onToggleShowPasswords = event => {
    setShowPasswords(event.target.checked)
  }
  const onClickDeleteButton = id => {
    setListPassword(prev => prev.filter(eachItem => eachItem.id !== id))
  }
  const onSubmitForm = event => {
    event.preventDefault()
    const newPassword = {
      id: Date.now(),
      website,
      username,
      password,
    }
    setListPassword(prev => [...prev, newPassword])
    setWebsite('')
    setUsername('')
    setPassword('')
  }
  const filteredList = listPassword.filter(each =>
    each.website.toLowerCase().includes(searchInput.toLowerCase()),
  )

  return (
    <div className="bg-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/password-manager-logo-img.png"
        alt="app logo"
      />
      <div className="card-container">
        <div>
          <h1>Add New Password</h1>
          <form onSubmit={onSubmitForm}>
            <div className="input-Items">
              <img
                src="https://assets.ccbp.in/frontend/react-js/password-manager-website-img.png"
                alt="website"
              />
              <input
                type="text"
                placeholder="Enter Website"
                value={website}
                onChange={onChangeWebsiteText}
              />
            </div>
            <div className="input-Items">
              <img
                src="https://assets.ccbp.in/frontend/react-js/password-manager-username-img.png"
                alt="username"
              />
              <input
                type="text"
                placeholder="Enter Username"
                value={username}
                onChange={onChangeUserName}
              />
            </div>
            <div className="input-Items">
              <img
                src="https://assets.ccbp.in/frontend/react-js/password-manager-password-img.png"
                alt="password"
              />
              <input
                type="password"
                placeholder="Enter Password"
                value={password}
                onChange={onChangePassword}
              />
            </div>
            <button type="submit">Add</button>
          </form>
        </div>
        <img
          src="https://assets.ccbp.in/frontend/react-js/password-manager-sm-img.png"
          alt="password manager"
        />
      </div>

      <div className="Password-container">
        <div className="password-search-items">
          <div className="password-count-container">
            <h1>Your Passwords</h1>
            <p className="list-length">{listPassword.length}</p>
          </div>

          <div className="search-container">
            <img
              src="https://assets.ccbp.in/frontend/react-js/password-manager-search-img.png"
              alt="search"
            />
            <input
              type="search"
              value={searchInput}
              placeholder="Search"
              onChange={onChangeSearchInput}
            />
          </div>
        </div>
      </div>
      <hr />
      <div className="checkBoxButton">
        <input
          type="checkbox"
          id="ShowPasswords"
          checked={showPasswords}
          onChange={onToggleShowPasswords}
        />
        <label htmlFor="ShowPasswords">Show Passwords</label>
      </div>
      {filteredList.length === 0 ? (
        <div className="no-passwords-container">
          <img
            src="https://assets.ccbp.in/frontend/react-js/no-passwords-img.png"
            alt="no passwords"
            className="no-passwords-img"
          />
          <p>No Passwords</p>
        </div>
      ) : (
        <ul>
          {filteredList.map(eachItem => (
            <Password
              key={eachItem.id}
              userList={eachItem}
              showPasswords={showPasswords}
              onClickDeleteButton={onClickDeleteButton}
            />
          ))}
        </ul>
      )}
    </div>
  )
}
export default UserInterface
