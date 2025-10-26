import React from 'react'

type Props = {
  className?: string;
  value: string | number;
  onChange(event: React.ChangeEvent<HTMLInputElement>): void;
  type: string;
  placeholder: string;
  required: boolean;
}

const TextInput = (props: Props) => {
  const { value, onChange, type, placeholder, className } = props;
  return (
    <input type={type} placeholder={placeholder} required
      value={value} onChange={onChange}
      className={`w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500 ${className}`}
    />
  )
}

export default TextInput