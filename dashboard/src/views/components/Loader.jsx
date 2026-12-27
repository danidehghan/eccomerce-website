import { ClipLoader } from "react-spinners";
import "./Loader.css"

const Loader = ({ spinnerText }) => {
  return (
    <div className="loader-enter flex items-center justify-center gap-3">
      <ClipLoader size={19} color="#FFFFFF" />
      <span className="text-sm font-bold tracking-wide">{spinnerText}</span>
    </div>
  );
};

export default Loader;
