import './index.css'

const PasswordItem = props => {
  const {details, showPasswords, deletePassword} = props
  const {id, website, username, password} = details

  const onDelete = () => {
    deletePassword(id)
  }

  return (
    <li className="password-item">
      <p>{website}</p>
      <p>{username}</p>

      {showPasswords ? (
        <p>{password}</p>
      ) : (
        <img
          src="https://assets.ccbp.in/frontend/react-js/password-manager-stars-img.png"
          alt="stars"
        />
      )}

      <button
        type="button"
        data-testid="delete"
        onClick={onDelete}
        className="delete-btn"
      >
        <img
          src="https://assets.ccbp.in/frontend/react-js/password-manager-delete-img.png"
          alt="delete"
          className="delete-icon"
        />
      </button>
    </li>
  )
}

export default PasswordItem
