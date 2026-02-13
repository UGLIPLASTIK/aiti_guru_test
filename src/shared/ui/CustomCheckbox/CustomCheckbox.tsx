type Props = {
  checked: boolean;
  indeterminate?: boolean;
  onChangefn: (event?: unknown) => void;
};

const CustomCheckbox = ({ checked, indeterminate, onChangefn }: Props) => {
  return (
    <div
      onClick={onChangefn}
      className={`
        w-5 h-5 rounded border-2 border-border
        flex items-center justify-center
        cursor-pointer select-none
        hover:border-textgray
        transition
        ${checked ? 'bg-checkbox-color' : 'bg-white'}
      `}
    >
      {indeterminate && <div className="w-3 h-[2px] bg-white" />}
    </div>
  );
};

export default CustomCheckbox;
