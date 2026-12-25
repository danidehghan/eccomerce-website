import { useState } from "react";
import { useDispatch } from "react-redux";
import AuthForm from "./components/AuthFrom";
import { admin_lgin } from "../../store/Reducers/authReducer";

const AdminLogin = () => {
  const dispatch = useDispatch();
  const [state, setState] = useState({ email: "", password: "" });

  const inputHandle = (e) => {
    setState({
      ...state,
      [e.target.name]: e.target.value,
    });
    console.log(e.target.name, e.target.value);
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
    />
  );
};

export default AdminLogin;
