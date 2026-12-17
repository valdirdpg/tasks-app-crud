import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="grid gap-y-4">
      <h1 className="text-4xl">Bem vindo!</h1>
      <p className="font-bold">Páginas disponíveis:</p>
      <ul className="list-disc ml-6 underline">
        <li>
          <Link href="/register">Cadastro</Link>
        </li>
        <li>
          <Link href="/login"></Link>Login
        </li>
        <li>
          <Link href="/tasks"></Link>Tasks
        </li>
      </ul>
    </div>
  );
}
