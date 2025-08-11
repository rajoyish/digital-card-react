import 'bootstrap-icons/font/bootstrap-icons.css';
import './App.css';
import ProfileCardImage from './components/ProfileCardImage';
import ProfileCardHeader from './components/ProfileCardHeader';
import ProfileCardContact from './components/ProfileCardContact';
import ProfileCardSectionAbout from './components/ProfileCardSectionAbout';
import ProfileCardSectionInterests from './components/ProfileCardSectionInterests';
import ProfileCardFooter from './components/ProfileCardFooter';

function App() {
  return (
    <>
      <article className="profile-card">
        <ProfileCardImage />
        <ProfileCardHeader />
        <ProfileCardContact />
        <ProfileCardSectionAbout />
        <ProfileCardSectionInterests />
        <ProfileCardFooter />
      </article>
    </>
  );
}

export default App;
