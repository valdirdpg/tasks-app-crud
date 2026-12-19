import Link from "next/link";
import FormRegister from "../components/FormRegister";
import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cadastro",
};

export default function Cadastro() {
  const handleRegister = async (_: string, formData: FormData) => {
    "use server";

    //console.log("initialState", initialState);
    const username = formData.get("username")?.toString();
    const email = formData.get("email")?.toString();
    const password = formData.get("password")?.toString();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      return "Digite um e-mail válido.";
    }

    if (password.length < 6) {
      return "A senha precisa ter no mínimo 6 caracters";
    }

    if (!username || !email || !password) {
      return "Preencha todos os campos!";
    }

    try {
      const body = {
        username,
        email,
        password,
      };

      const res = await fetch("http://localhost:4000/auth/register", {
        method: "POST",
        body: JSON.stringify(body),
        headers: {
          "content-type": "application/json",
        },
      });
      const {token, message} = await res.json();

      if (!token) {
        return message;

      } else {
        const cookieStore = await cookies();
        cookieStore.set('token', token, {
          httpOnly: true,
          secure: true,
          path: "/",
          maxAge: 60 * 60 * 24,
        })

        console.log("Sucesso no Cadastro", token);
      }

      console.log(token);

    } catch {
      console.error("handleRegister filed");

      return "Erro no cadastro";
    }

    redirect("/tasks");

  };
  return (
    <div className="grid gap-y-4 px-14 py-16 min-w-150 bg-amber-50 rounded-lg shadow-mx">
      <h1 className="text-4xl text-center font-bold">Cadastro</h1>

      <FormRegister action={handleRegister} />

      <Link href="/login" className="text-center underline">
        Já tenho Login
      </Link>
      <Link href="/">Retornar</Link>
    </div>
  );
}
