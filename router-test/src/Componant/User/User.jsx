const User = ({ user }) => {
  console.log(user);
  const { name, username, email } = user;

  return (
    <div className=" rounded-xl text-center border border-amber-600">
      <h1>{name}</h1>
      <p>@{username}</p>
      <p>{email}</p>
    </div>
  );
};

export default User; 