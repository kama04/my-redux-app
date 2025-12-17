import { useSelector } from "react-redux";

function UserProfile() {
  const selectedUser = useSelector(state => state.user.selectedUser);

  if (!selectedUser) {
    return <p className="profile">Select a user</p>;
  }

  return (
    <div className="profile">
      <h3>User Profile</h3>
      <p>Name: {selectedUser.name}</p>
      <p>Age: {selectedUser.age}</p>
    </div>
  );
}

export default UserProfile;



