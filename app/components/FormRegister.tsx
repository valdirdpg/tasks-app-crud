"use client";
import { useActionState, useState } from "react";
import { Eye, EyeOff } from "lucide-react";

interface FormRegisterProps{
  action: (prevState: string, formData: FormData) => Promise<void> | void;
}

export default function FormRegister({action}:FormRegisterProps) {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [errorMessage, formAction, isPending] = useActionState(action, "")

  console.log(errorMessage);
  return (
    <>
      <div className="text-red-600">{!isPending && (errorMessage) }</div>
      <form className="grid gap-y-6" action={formAction}>
        <fieldset className="grid gap-y-1">
          <label htmlFor="username">Usuário</label>
          <input
            autoComplete="none"
            id="username"
            className="px-2 py-2 border outline-none ring-offset-fuchsia-950 hover:via-zinc-500 text-cyan-950 focus:ring-2 focus:ring-blue-500 shadow-black rounded-lg"
            type="text"
            name="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </fieldset>
        <fieldset className="grid gap-y-1">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            className="px-2 py-2 border outline-none ring-offset-fuchsia-950 hover:via-zinc-500 text-cyan-950 focus:ring-2 focus:ring-blue-500 shadow-black rounded-lg"
            type="text"
            name="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </fieldset>
        <fieldset className="flex flex-col gap-1">
          <label htmlFor="password">Senha</label>
          <div className="relative w-full max-w-sm">
            <input
              id="password"
              className="rounded-md border border-gray-300 px-2 py-2 pr-70 focus:outline-none focus:ring-2 focus:ring-blue-500"
              type={showPassword ? "text" : "password"}
              name="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button
              type="button" // Importante para não dar submit se estiver dentro de um <form>
              onClick={() => setShowPassword(!showPassword)}
              className="absolute left-110 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
              aria-label="Alternar visibilidade da senha"
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>
        </fieldset>
        <fieldset className="grid gap-y-1">
          <button className="bg-black text-white py-2 px-24 cursor-pointer shadow-mg rounded-lg hover:shadow-amber-700">
            Cadastrar
          </button>
        </fieldset>
      </form>
    </>

  );
}
