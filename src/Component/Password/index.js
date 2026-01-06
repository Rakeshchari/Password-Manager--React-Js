import './index.css'

const Password = props => {
  const {userList, showPasswords, onClickDeleteButton} = props
  const {id, website, username, password} = userList
  const onClickDelete = () => {
    onClickDeleteButton(id)
  }
  const displayPassword = showPasswords ? (
    <p>{password}</p>
  ) : (
    <img
      src="https://assets.ccbp.in/frontend/react-js/password-manager-stars-img.png"
      alt="stars"
    />
  )
  return (
    <li className="list-container">
      <h1>{username[0]}</h1>
      <div className="user-details">
        <p>{website}</p>
        <p>{username}</p>
        {displayPassword}
      </div>
      <button type="button" data-testid="delete" onClick={onClickDelete}>
        <img
          src="https://assets.ccbp.in/frontend/react-js/password-manager-delete-img.png"
          alt="delete"
        />
      </button>
    </li>
  )
}
export default Password
