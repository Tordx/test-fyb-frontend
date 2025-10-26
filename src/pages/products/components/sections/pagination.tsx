import React from 'react'

type Props = {
  page: number;
  prev(): void;
  next(): void
}

const Pagination = (props: Props) => {
  const {page, prev, next} = props;
  return (
    <div className="flex justify-center mt-4 space-x-2">
        <button disabled={page === 1} onClick={prev} className="px-3 py-1 border rounded">Prev</button>
        <span className="px-3 py-1">{page}</span>
        <button onClick={next} className="px-3 py-1 border rounded">Next</button>
      </div>
  )
}

export default Pagination