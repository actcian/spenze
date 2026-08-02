"use client";

import { ListBox, Select } from "@heroui/react";
import type { Key } from "react";

type Option = {
  id: string;
  label: string;
};

export function FieldSelect({
  "aria-label": ariaLabel,
  className,
  onChange,
  options,
  placeholder,
  value,
}: {
  "aria-label": string;
  className?: string;
  onChange: (value: string) => void;
  options: Option[];
  placeholder?: string;
  value: string;
}) {
  return (
    <Select
      aria-label={ariaLabel}
      className={className}
      fullWidth
      placeholder={placeholder}
      selectedKey={value || null}
      onSelectionChange={(key: Key | null) => {
        onChange(key == null ? "" : String(key));
      }}
    >
      <Select.Trigger>
        <Select.Value />
        <Select.Indicator />
      </Select.Trigger>
      <Select.Popover>
        <ListBox>
          {options.map((option) => (
            <ListBox.Item id={option.id} key={option.id} textValue={option.label}>
              {option.label}
            </ListBox.Item>
          ))}
        </ListBox>
      </Select.Popover>
    </Select>
  );
}
