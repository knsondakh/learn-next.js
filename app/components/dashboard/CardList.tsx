import { Children } from "react";

const CardList = ({ children }:any) => {
  return <div className="flex items-center flex-col text-center justify-center bg-gray-200 text-black  w-full h-[200px] p-2 rounded-2xl gap-2 mb-4">{children}
  </div>;
};

export default CardList;
