const ProfileCardContact = () => {
  return (
    <nav className="profile-card__contact">
      <ul className="profile-card__contact-list">
        <li className="profile-card__contact-item">
          <a
            href="mailto:rajesh@huesarrays.com"
            className="profile-card__contact-link profile-card__contact-link--email"
          >
            <span className="bi bi-envelope"></span>
            <span>Email</span>
          </a>
        </li>
        <li className="profile-card__contact-item">
          <a
            href="https://github.com/rajoyish"
            className="profile-card__contact-link profile-card__contact-link--github"
          >
            <span className="bi bi-github"></span>
            <span>GitHub</span>
          </a>
        </li>
      </ul>
    </nav>
  );
};

export default ProfileCardContact;
