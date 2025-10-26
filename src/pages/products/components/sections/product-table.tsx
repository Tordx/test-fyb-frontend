import React from 'react'
import { Product } from '../..'
import EditIcon from '../icons/edit';
import DeleteIcon from '../icons/delete';
import { useNavigate } from 'react-router-dom';

type Props = {
  products: Product[]
  handleEdit(product: Product): void;
  handleDelete(product: Product): void;
}

const ProductTable = (props: Props) => {
  const { products, handleEdit, handleDelete } = props;

  const navigate = useNavigate()

  return (
    <table className="w-full border">
      <thead>
        <tr className="bg-gray-100">
          <th className="border px-3 py-1">Name</th>
          <th className="border px-3 py-1">Description</th>
          <th className="border px-3 py-1">Price</th>
          <th className="border px-3 py-1">Actions</th>
        </tr>
      </thead>
      <tbody>
        {products.map(p => (
          <tr key={p.id}>
            <td
              className="border px-3 py-1 text-blue-600 cursor-pointer hover:underline"
              onClick={() => navigate(`/products/${p.id}`)}
            >
              {p.name}
            </td>
            <td className="border px-3 py-1">{p.description}</td>
            <td className="border px-3 py-1">{p.price}</td>
            <td className="border px-3 py-1 space-x-2 w-1/6">
              <button className="bg-black px-2 py-1 rounded" onClick={() => handleEdit(p)}><EditIcon /></button>
              <button className="bg-red-500 px-2 py-1 rounded text-white" onClick={() => handleDelete(p)}><DeleteIcon /></button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export default ProductTable