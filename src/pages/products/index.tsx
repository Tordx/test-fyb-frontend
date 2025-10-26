import React, { useEffect, useState, useContext, useCallback } from 'react'
import api from '../../api/axios'
import { AuthContext } from '../../auth/auth-context'
import FormModal from './components/form-modal'
import Button from '../../shared/buttons/button'
import Pagination from './components/sections/pagination'
import ProductTable from './components/sections/product-table'
import SuccessModal from './components/success-modal'
import HeaderTitle from './components/sections/header-title'
import DeleteConfirmationModal from './components/delete-modal'

export interface Product {
  id: number
  name: string
  description: string
  price: number
}

export default function Products() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(false)
  const [page, setPage] = useState(1)
  const [form, setForm] = useState<Partial<Product>>({})
  const [editingId, setEditingId] = useState<number | null>(null)
  const [isFormOpen, setIsFormOpen] = useState<boolean>(false)
  const [isSuccess, setIsSuccess] = useState<boolean>(false)
  const [isDeleteOpen, setIsDeleteOpen] = useState<boolean>(false)
  const auth = useContext(AuthContext)

  const fetchProducts = useCallback(async () => {
    setLoading(true)
    const res = await api.get(`/products?page=${page}&limit=10`)
    setProducts(res.data)
    setLoading(false)
  }, [page])

  useEffect(() => { fetchProducts() }, [fetchProducts, page])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      if (editingId) {
        const res = await api.put(`/products/${editingId}`, form)
        if (res) {

          setEditingId(null)
          setIsFormOpen(false);
          setTimeout(() => {
            setIsSuccess(true);
          }, 50);
        }
      } else {
        const res = await api.post('/products', form)
        if (res) {
          setIsFormOpen(false);
          setTimeout(() => {
            setIsSuccess(true);
          }, 50);
        }
      }
      setForm({})
      fetchProducts()
    } catch (err) {
      alert(err)
    }
  }

  const handlePagination = (isNext: boolean) => {

    if (isNext) {
      return setPage(p => p + 1)
    } else {
      return setPage(p => p - 1)
    }

  }

  const handleSetForm = (key: string, value: string | number) => {
    setForm(prev => ({
      ...prev,
      [key]: value
    }))
  }

  const handleEdit = (p: Product) => {
    setIsFormOpen(true)
    setEditingId(p.id)
    setForm({ name: p.name, description: p.description, price: p.price })
  }

  const handleDelete = async (id: number) => {
    await api.delete(`/products/${id}`)
    fetchProducts()
  }

  const handleOpenFormModal = () => setIsFormOpen(true);

  const handleOpenDeleteModal = (product: Product) => {
    setForm(product)
    setIsDeleteOpen(true);
  }
  const handleCloseModal = () => {
    setForm({ name: '', description: '', price: 0 })
    setEditingId(null)
    setIsFormOpen(false);
  };

  const handleCloseIsSuccess = () => setIsSuccess(false);

  const renderLoading = () => {
    if (loading) return <p>Loading...</p>
    return <ProductTable products={products} handleDelete={handleOpenDeleteModal} handleEdit={handleEdit} />

  }

  return (
    <div className="p-6">
      <HeaderTitle
        title='product'
        onClick={() => auth?.logout}
      />
      <Button
        type='button'
        onClick={handleOpenFormModal}>
        Add New Product
      </Button>
      {renderLoading()}
      <Pagination
        page={page}
        prev={() => handlePagination(false)}
        next={() => handlePagination(true)} />
      <FormModal
        editing={editingId !== null}
        data={form}
        onChange={handleSetForm}
        onSubmit={handleSubmit}
        isOpen={isFormOpen}
        onClose={handleCloseModal} />
      <SuccessModal
        isOpen={isSuccess}
        onClose={handleCloseIsSuccess} />
      <DeleteConfirmationModal
        isOpen={isDeleteOpen}
        onClose={() => setIsDeleteOpen(false)}
        onConfirm={() => {
          if (form.id) {
            handleDelete(form.id)
          }
        }}
        title="Delete Product"
        message="Are you sure you want to permanently delete this product?"
      />
    </div>
  )
}
