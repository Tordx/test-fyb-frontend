import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import api from '../../../api/axios'
import { Product } from '..'

const ProductDetail = () => {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const [product, setProduct] = useState<Product | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await api.get(`/products/${id}`)
        setProduct(res.data)
      } catch (err) {
        console.error('Failed to fetch product:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchProduct()
  }, [id])

  if (loading)
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <p className="text-gray-500 animate-pulse">Loading product details...</p>
      </div>
    )

  if (!product)
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <p className="text-red-500 text-lg">Product not found.</p>
      </div>
    )

  return (
    <div className="flex justify-center py-10 px-4">
      <div className="max-w-2xl w-full bg-white shadow-lg rounded-2xl p-6 border border-gray-100">
        <button
          onClick={() => navigate('/')}
          className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 transition"
        >
          ← Back
        </button>
        <h1 className="text-3xl font-semibold text-gray-800 my-3">{product.name}</h1>

        <div className="text-gray-600 mb-4">
          <p className="mb-2">
            <span className="font-medium text-gray-700">Description:</span>{' '}
            {product.description || 'No description available.'}
          </p>
        </div>

        <div className="flex items-center justify-between mt-6">
          <p className="text-2xl font-bold text-green-600">
            ₱{product.price.toLocaleString()}
          </p>
        </div>
      </div>
    </div>
  )
}

export default ProductDetail
