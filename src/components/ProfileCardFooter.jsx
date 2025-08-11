const ProfileCardFooter = () => {
  return (
    <footer className="profile-card__footer">
      <ul className="profile-card__social-list">
        <li className="profile-card__social-item">
          <a href="#" className="profile-card__social-link">
            <i className="bi bi-twitter-x"></i>
          </a>
        </li>
        <li className="profile-card__social-item">
          <a href="#" className="profile-card__social-link">
            <i className="bi bi-facebook"></i>
          </a>
        </li>
        <li className="profile-card__social-item">
          <a href="#" className="profile-card__social-link">
            <i className="bi bi-instagram"></i>
          </a>
        </li>
        <li className="profile-card__social-item">
          <a href="#" className="profile-card__social-link">
            <i className="bi bi-linkedin"></i>
          </a>
        </li>
      </ul>
    </footer>
  );
};

export default ProfileCardFooter;
