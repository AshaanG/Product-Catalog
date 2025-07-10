import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../store/useAuthStore";

const Error404Page = () => {
  const navigate = useNavigate();
  const { authUser } = useAuthStore();
  return (
    <div className="flex items-center flex-col justify-center lg:flex-row py-28 px-6 md:px-24 md:py-20 lg:py-32 gap-16 lg:gap-28">
      <div className="w-full lg:w-1/2">
        <img
          className="hidden lg:block"
          src="https://i.ibb.co/v30JLYr/Group-192-2.png"
          alt=""
        />
        <img
          className="hidden md:block lg:hidden"
          src="https://i.ibb.co/c1ggfn2/Group-193.png"
          alt=""
        />
        <img
          className="md:hidden"
          src="https://i.ibb.co/8gTVH2Y/Group-198.png"
          alt=""
        />
      </div>
      <div className="w-full lg:w-1/2 ">
        <h1 className="py-4 text-3xl lg:text-4xl font-extrabold text-gray-800">
          Looks like you've found the doorway to the great nothing
        </h1>
        <p className="py-4 text-base text-gray-800">
          The content you’re looking for doesn’t exist. Either it was removed,
          or you mistyped the link.
        </p>
        <p className="py-2 text-base text-gray-800">
          Sorry about that! 
        </p>
        <button
          onClick={
            () => navigate("/", { replace: true })
          }
          className="btn btn-primary p-6 mt-6 self-center">
          {`Go back ${authUser ? "to Homepage" : "to Login"}`}
        </button>
      </div>
    </div>
  );
};

export default Error404Page;
