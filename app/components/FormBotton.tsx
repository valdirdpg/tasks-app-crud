import { PropsWithChildren, } from "react";


export const FormBotton = ({ children }: PropsWithChildren) => (
  <button className="bg-black text-white py-2 px-24 cursor-pointer shadow-mg rounded-lg hover:shadow-amber-700">
    { children }
  </button>
);
