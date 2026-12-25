import { useState } from "react";
import AuthForm from "./components/AuthFrom";

const Login = () => {
  const [state, setState] = useState({email: "", password: "" });

  const inputHandle = (e) => {
    setState({
      ...state,
      [e.target.name]: e.target.value,
    });
    console.log(e.target.name, e.target.value);
  };

  const submit = (e) => {
    e.preventDefault();
    console.log(state);
  };
  const fields = [
    {
      placeholder: "Email ...",
      type: "email",
      inputId: "email",
      inputName: "email",
    },
    {
      placeholder: "Password ...",
      type: "password",
      inputId: "password",
      inputName: "password",
    },
  ];
  return (
    <AuthForm
      title={
        <>
          Welcome back to <span className="text-[#00c853]">Ecommerce</span>
        </>
      }
      description="Please login your account"
      fields={fields}
      submitText="Login"
      switchText="Don't have an account"
      switchLabel="Register"
      switchLink="/register"
      showForgotPassword={true}
      showRememberMe={true}
      onChange={inputHandle}
      values={state}
      onSubmit={submit}
    />
  );
};

export default Login;
