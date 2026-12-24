import { useState } from "react";
import AuthForm from "./components/AuthFrom";

const Register = () => {
  const [state, setState] = useState({ name: "", email: "", password: "" });

  const inputHandle = (e) => {
    setState({
      ...state,
      [e.target.name]: e.target.value,
      
    });
    console.log(e.target.name, e.target.value)
  };

  const submit = (e) => {
    e.preventDefault();
    console.log(state);
  }
  const fields = [
    {
      placeholder: "Name ...",
      type: "text",
      inputId: "name",
      inputName: "name",
    },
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
          Welcome to <span className="text-[#00c853]">Ecommerce</span>
        </>
      }
      description="Please register your account"
      fields={fields}
      submitText="Sign In"
      switchText="Already have an account?"
      switchLabel="Sign In"
      switchLink="/login"
      showTerms={true}
      onChange={inputHandle}
      values={state}
      onSubmit={submit}
    />
  );
};
export default Register;
