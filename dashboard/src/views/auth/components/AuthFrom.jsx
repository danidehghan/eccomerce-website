import CustomInput from "./CustomInput";
import CustomIconButton from "./CustomIconButton";
import logo from "../../../assets/logo.png";
import background from "../../../assets/background.png";
import loginAdminBackground from "../../../assets/loginAdminBackground.png";
import logoLoginAdmin from "../../../assets/adminLoginLogo.png";
import { Checkbox } from "@mui/material";
import { Link } from "react-router-dom";
import { FcGoogle } from "react-icons/fc";
import { FaApple } from "react-icons/fa";

const AuthForm = ({
  title,
  description,
  fields,
  submitText,
  switchText,
  switchLabel,
  switchLink,
  showTerms = false,
  showRememberMe = false,
  showForgotPassword = false,
  isAdminLogin = false,
  onChange,
  values,
  onSubmit,
  disabled,
  loader,
}) => {
  return (
    <div
      className={`min-h-screen w-full bg-cover bg-center bg-no-repeat flex items-center ${isAdminLogin ? "justify-end-safe pe-80" : "justify-center"}`}
      style={{
        backgroundImage: `url(${isAdminLogin ? loginAdminBackground : background})`,
      }}
    >
      <div
        className={`${isAdminLogin ? "w-100 bg-white shadow-[0_10px_40px_rgba(0,200,83,0.12)] rounded-3xl" : "w-90 p-2"}`}
      >
        <div className={`bg-white p-4 rounded-3xl shadow-2xl`}>
          <img
            width={300}
            className="block mx-auto"
            src={isAdminLogin ? logoLoginAdmin : logo}
            alt="Ecommerce logo"
          />

          <h2 className="text-xl font-bold text-[#171717] whitespace-nowrap text-center">
            {title}
          </h2>

          <p className="text-md mb-2 font-medium text-[#171717] text-center">
            {description}
          </p>

          <form onSubmit={onSubmit}>
            <div className="flex flex-col w-full gap-2 mb-3">
              {fields.map((field) => (
                <CustomInput
                  key={field.inputId}
                  inputPlaceholde={field.placeholder}
                  inputType={field.type}
                  inputId={field.inputId}
                  inputName={field.inputName}
                  onChange={onChange}
                  value={values[field.inputName]}
                />
              ))}
              {showTerms && (
                <div className="flex items-center w-full mb-3">
                  <Checkbox color="success" />
                  <label className="text-[#171717]">
                    I agree to privacy policy & terms
                  </label>
                </div>
              )}
              {showRememberMe && (
                <div className="flex items-center justify-between w-full mb-3">
                  <div className="flex items-center">
                    <Checkbox color="success" />
                    <label className="text-[#171717] whitespace-nowrap">
                      Remember Me
                    </label>
                  </div>

                  {showForgotPassword && (
                    <Link
                      to="/forgot-password"
                      className="text-[#00C853] font-medium hover:text-[#00A844] whitespace-nowrap"
                    >
                      Forgot Password?
                    </Link>
                  )}
                </div>
              )}
              <button
                disabled={disabled}
                className="w-full h-12 text-[#ffffff] rounded-xl text-xl font-bold bg-[#00C853] hover:bg-[#00A844] transition duration-300 ease"
              >
                {disabled ? loader : submitText}
              </button>
              <div className="flex items-center mb-3 gap-3 justify-center">
                <p className="text-[#171717]">
                  {switchText}{" "}
                  <Link
                    to={switchLink}
                    className="font-bold text-[#00C853] hover:text-[#00A844] transition duration-300"
                  >
                    {switchLabel}
                  </Link>
                </p>
              </div>
            </div>

            {!isAdminLogin && (
              <div className="w-full flex justify-center items-center mb-3">
                <div className="w-[45%] bg-slate-700 h-px"></div>
                <div className="w-[10%] flex justify-center items-center">
                  <span className="pb-1 text-[#171717]">Or</span>
                </div>
                <div className="w-[45%] bg-slate-700 h-px"></div>
              </div>
            )}

            {!isAdminLogin && (
              <div className="flex flex-col justify-center items-center gap-y-2">
                <CustomIconButton text="Continue with Google" Icon={FcGoogle} />

                <CustomIconButton text="Continue with Apple" Icon={FaApple} />
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
};

export default AuthForm;
