const Profile = props => {
  const {profileData} = props

  return (
    <div className="profile-card">
      <img src={profileData.profileImageUrl} alt="profile" />

      <h1>{profileData.name}</h1>

      <p>{profileData.shortBio}</p>
    </div>
  )
}

export default Profile
