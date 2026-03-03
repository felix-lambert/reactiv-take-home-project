export interface OptionSelectorProps {
  label: string;
  options: string[];
  selectedValue: string;
  onSelect: (value: string) => void;
  disabledValues?: Set<string>;
}
