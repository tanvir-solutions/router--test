import { useLoaderData, useNavigate } from "react-router";
import User from "../User/User"


const Users = () => {
  const users = useLoaderData();
  const navigate = useNavigate();
  return (
    <div className="mt-10">
      <h1 className="font-bold"> 1. This Is User</h1>
<div className="grid grid-cols-2 gap-10 max-h-[300px] overflow-y-auto pr-2">
  {users.map((user) => (
    <User key={user.id} user={user}></User>
  ))}
</div>
<div className="flex items-center justify-center">
  <button
   onClick={()=>navigate(-1)}
    className=" rounded-lg cursor-pointer"
  >
    Go Back
  </button>
</div>
    </div>
  );
};

export default Users;