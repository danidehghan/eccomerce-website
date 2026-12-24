const CustomInput = ({
  inputPlaceholde,
  inputId,
  inputName,
  inputType,
  onChange,
  value,
}) => {
  return (
    <input
      className="bg-transparent placeholder:text-slate-400 text-slate-700 text-md border rounded-lg px-5 py-3 transition duration-300 ease focus:outline-none focus: border-slate-400 hover:border-slate-300 shadow-sm focus:shadow"
      type={inputType}
      name={inputName}
      placeholder={inputPlaceholde}
      id={inputId}
      required
      onChange={onChange}
      value={value ?? ""}
    />
  );
};

export default CustomInput;
