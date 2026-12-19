import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tasks",
};
export default function Tasks() {

  return (
    <div className="grid gap-y-4 px-14 py-16 min-w-150 bg-amber-50 rounded-lg shadow-mx">
      <h1 className="text-4xl text-center font-bold">Cadastro de Tasks</h1>


    </div>
  );
}
