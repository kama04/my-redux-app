import { useSelector, useDispatch } from "react-redux";
import { selectUser } from "../redux/userSlice";

function UserList() {
  const users = useSelector(state => state.user.users);
  const dispatch = useDispatch();

  return (
    <ul className="user-list">
      {users.map(user => (
        <li
          key={user.id}
          onClick={() => dispatch(selectUser(user))}
        >
          {user.name}
        </li>
      ))}
    </ul>
  );
}

export default UserList;

