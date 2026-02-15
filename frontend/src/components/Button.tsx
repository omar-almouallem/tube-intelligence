import React from 'react';
import { text } from 'stream/consumers';

interface ButtonProps {
  text: string;
  image?: any;
}

const Button = ({ text, image }: ButtonProps) => {
  return (
    <button
      type="submit"
      className="cursor-pointer relative p-[10px] bottom-0 flex justify-center items-center gap-2 border border-[#000] rounded-[10px] text-[#FFF] font-black bg-[#000] uppercase px-8 py-4 z-10 overflow-hidden ease-in-out duration-700 group hover:text-[#000] hover:bg-[#FFF] active:scale-95 active:duration-0 focus:bg-[#FFF] focus:text-[#000] isolation-auto before:absolute before:w-full before:transition-all before:duration-700 before:hover:w-full before:-left-full before:hover:left-0 before:rounded-full before:bg-[#FFF] before:-z-10 before:aspect-square before:hover:scale-150 before:hover:duration-700"
    >
      <span className="truncate eaes-in-out duration-300 group-active:-translate-x-96 group-focus:translate-x-96">
        {text}
      </span>
      <div className="absolute flex flex-row justify-center items-center gap-2 -translate-x-96 eaes-in-out duration-300 group-active:translate-x-0 group-focus:translate-x-0">
        <div className="animate-spin size-4 border-2 border-[#000] border-t-transparent rounded-full" />
      </div>

      {image}
    </button>
  );
};

export default Button;
