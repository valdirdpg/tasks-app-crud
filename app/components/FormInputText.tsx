import { Dispatch, FC, InputHTMLAttributes, SetStateAction } from "react";

interface FormInputTextProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  setValue: Dispatch<SetStateAction<string>>;
}

export const FormInputText: FC<FormInputTextProps> = ({
  id,
  label,
  value,
  setValue,
  ...inputProps
}) => (
  <fieldset className="grid gap-y-1">
    <label htmlFor={id}>{label}</label>
    <input
      autoComplete="none"
      id={id}
      className="px-2 py-2 border outline-none ring-offset-fuchsia-950 hover:via-zinc-500 text-cyan-950 focus:ring-2 focus:ring-blue-500 shadow-black rounded-lg"
      type="text"
      name={id}
      value={value}
      onChange={(e) => setValue(e.target.value)}
      {...inputProps}
    />
  </fieldset>
);
