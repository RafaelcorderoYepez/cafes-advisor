import { OptionPicker } from "@/components/survey-kit";

export function toggleItem(list: string[], value: string) {
  return list.includes(value) ? list.filter((v) => v !== value) : [...list, value];
}

/** Selector de varias opciones (aspecto unificado de veterinarias). */
export function BadgePicker({
  options,
  value,
  onChange,
}: {
  options: string[];
  value: string[];
  onChange: (next: string[]) => void;
}) {
  return <OptionPicker options={options} value={value} onChange={onChange} multiple />;
}

export function CheckGrid({
  options,
  value,
  onChange,
  columns,
}: {
  options: string[];
  value: string[];
  onChange: (next: string[]) => void;
  columns?: 1 | 2;
}) {
  return (
    <OptionPicker options={options} value={value} onChange={onChange} multiple cols={columns === 1 ? 1 : undefined} />
  );
}
