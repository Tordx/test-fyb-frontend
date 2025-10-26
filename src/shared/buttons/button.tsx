import React from 'react'

type Props = {
  type: "submit" | "reset" | "button" | undefined;
  disabled?: boolean;
  children: React.ReactNode;
  onClick(): void;
  className?: string;
}

const Button = (props: Props) => {
  const { type, disabled, children, onClick, className } = props;
  return (
    <button type={type} disabled={disabled} onClick={onClick}
      className={`bg-orange-600 text-white p-2 my-2 rounded hover:bg-orange-700 disabled:opacity-60 ${className}`}>
      {children}
    </button>
  )
}

export default Button