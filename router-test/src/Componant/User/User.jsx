import { Suspense, useMemo, useState } from "react";
import Userd from "./Userd";

const User = ({ user }) => {
  const [showInfo, setShowInfo] = useState(false);
  const { id, name, username, email } = user;

  const userPromise = useMemo(
    () =>
      fetch(`https://jsonplaceholder.typicode.com/users/${id}`).then((res) =>
        res.json(),
      ),
    [id],
  );

  return (
    <div className="rounded-xl text-center border border-amber-600 p-4">
      <h1>{name}</h1>
      <p>@{username}</p>
      <p>{email}</p>

      <button
        onClick={() => setShowInfo(!showInfo)}
        className="mt-2 px-3 py-1 bg-amber-600 text-white rounded cursor-pointer"
      >
        {showInfo ? "Hide Info" : "Show Info"}
      </button>

      {showInfo && (
        <Suspense fallback={<p className="mt-2">Loading...</p>}>
          <Userd userPromise={userPromise} />
        </Suspense>
      )}
    </div>
  );
};

export default User;