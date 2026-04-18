import type { TUiInputProps } from "./types";

const UiInput = ({ setter, label }: TUiInputProps) => {
  return (
    <div className=" relative w-full p-2 rounded-md border border-orange-500">
      <p className=" absolute -top-2.5 left-2 text-orange-500 text-xs font-semibold bg-gray-200 px-2">
        {label}
      </p>
      <input
        className="w-full outline-none border-none bg-transparent"
        placeholder={label}
        onChange={(e) => {
          setter(Number(e.target.value));
        }}
      />
    </div>
  );
};

export default UiInput;
