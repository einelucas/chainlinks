"use client";

import OutlinedInput from "@mui/material/OutlinedInput";
import NativeSelect from "@mui/material/NativeSelect";
import type { InputHTMLAttributes, TextareaHTMLAttributes, SelectHTMLAttributes, ChangeEventHandler, FocusEventHandler } from "react";

type NativeProps = Omit<InputHTMLAttributes<HTMLInputElement>, "onChange" | "onBlur"> & Pick<TextareaHTMLAttributes<HTMLTextAreaElement>, "rows"> & { onChange?: ChangeEventHandler<HTMLInputElement | HTMLTextAreaElement>; onBlur?: FocusEventHandler<HTMLInputElement | HTMLTextAreaElement> };

export function EditorInput({ className, value, onChange, onBlur, onKeyDown, type, rows, disabled, ...nativeProps }: NativeProps) {
  return (
    <OutlinedInput
      className={`editor-mui-input ${className ?? ""}`}
      fullWidth
      size="small"
      value={value}
      type={type}
      disabled={disabled}
      multiline={rows !== undefined}
      rows={rows}
      onChange={onChange}
      onBlur={onBlur}
      inputProps={{ ...nativeProps, onKeyDown }}
      error={nativeProps["aria-invalid"] === true}
    />
  );
}

export function EditorSelect({ children, value, onChange, className, ...nativeProps }: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <NativeSelect
      className={`editor-mui-input ${className ?? ""}`}
      fullWidth
      value={value}
      onChange={onChange}
      input={<OutlinedInput size="small" />}
      inputProps={nativeProps}
    >
      {children}
    </NativeSelect>
  );
}
