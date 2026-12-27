import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import AuthForm from "./components/AuthFrom";
import { admin_lgin, messageClear } from "../../store/Reducers/authReducer";
import Loader from "../components/Loader";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const AdminLogin = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [state, setState] = useState({ email: "", password: "" });
  const { loader, errorMessage, successMessage } = useSelector(
    (state) => state.auth,
  );

  const inputHandle = (e) => {
    setState({
      ...state,
      [e.target.name]: e.target.value,
    });
  };

  const submit = (e) => {
    e.preventDefault();
    dispatch(admin_lgin(state));
  };
  const fields = [
    {
      placeholder: "Admin Email ...",
      type: "email",
      inputId: "email",
      inputName: "email",
    },
    {
      placeholder: "Admin Password ...",
      type: "password",
      inputId: "password",
      inputName: "password",
    },
  ];
  useEffect(() => {
    if (errorMessage) {
      toast.error(errorMessage);
      dispatch(messageClear());
    }
    if (successMessage) {
      toast.success(successMessage);
      dispatch(messageClear());
      navigate('/')
    }
  }, [dispatch, errorMessage, navigate, successMessage]);
  return (
    <AuthForm
      title={
        <>
          Admin <span className="text-[#00c853]">Login</span>
        </>
      }
      fields={fields}
      submitText="Login"
      showForgotPassword={true}
      showRememberMe={true}
      isAdminLogin={true}
      onChange={inputHandle}
      values={state}
      onSubmit={submit}
      disabled={loader ? true : false}
      loader={<Loader spinnerText={"Loading in..."} />}
    />
  );
};

export default AdminLogin;
