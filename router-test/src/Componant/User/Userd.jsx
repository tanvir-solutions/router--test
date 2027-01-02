import { use } from "react";

const Userd = ({ userPromise }) => {
  const userd = use(userPromise);
  const { phone, website, company } = userd;

  return (
    <div className="mt-2 text-sm">
      <p>Phone : {phone}</p>
      <p>Website : {website}</p>
      <p>Company : {company?.name}</p>
    </div>
  );
};

export default Userd;