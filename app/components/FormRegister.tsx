"use client";
import { useActionState, useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { FormInputText } from "./FormInputText";
import { FormBotton } from "./FormBotton";
import { FormError } from "./FormError";

interface FormRegisterProps {
  action: (prevState: string, formData: FormData) => Promise<string> | void;
}

export default function FormRegister({ action }: FormRegisterProps) {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [errorMessage, formAction, isPending] = useActionState(action, "");

  console.log(errorMessage);
  return (
    <>
      {!isPending && <FormError message={errorMessage} />}
      <form className="grid gap-y-6" action={formAction}>
        <FormInputText
          id="username"
          label="Usuário"
          value={username}
          setValue={setUsername}
        />
        <FormInputText
          id="email"
          label="Email"
          value={email}
          setValue={setEmail}
        />
        <FormInputText
          id="password"
          label="Senha"
          value={password}
          setValue={setPassword}
          type={showPassword ? "text" : "password"}
        />
        <button
          type="button" // Importante para não dar submit se estiver dentro de um <form>
          onClick={() => setShowPassword(!showPassword)}
          className="absolute left-260 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
          aria-label="Alternar visibilidade da senha"
        >
          {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
        </button>

        <FormBotton>Cadastrar</FormBotton>
      </form>
    </>
  );
}
