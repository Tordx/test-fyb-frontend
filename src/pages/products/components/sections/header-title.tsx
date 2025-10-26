import React from 'react'

type Props = {
  title: string
  onClick(): void;
}

const HeaderTitle = (props: Props) => {
  const {title, onClick} = props;
  return (
    <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">{title}</h1>
        <button className="bg-red-500 text-white px-3 py-1 rounded" onClick={onClick}>Logout</button>
      </div>
  )
}

export default HeaderTitle