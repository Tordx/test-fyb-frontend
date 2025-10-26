import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Product } from '..';
import TextInput from '../../../shared/inputs/text-input';

type Props = {
  onSubmit(event: React.FormEvent): void;
  data: Partial<Product>;
  onChange(key: string, e: string | number, ): void;
  editing: boolean;
  isOpen: boolean; // new prop to control modal visibility
  onClose(): void; // close modal handler
}

const backdropVariants = {
  visible: { opacity: 1 },
  hidden: { opacity: 0 }
}

const modalVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 0.8 }
}

const FormModal = (props: Props) => {
  const { onSubmit, onChange, data: { name, description, price }, editing, isOpen, onClose } = props;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div 
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
          variants={backdropVariants}
          initial="hidden"
          animate="visible"
          exit="hidden"
          onClick={onClose} // close when clicking outside modal
        >
          <motion.div 
            className="bg-white rounded-lg p-6 w-full max-w-md"
            variants={modalVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={e => e.stopPropagation()} // prevent closing when clicking inside
          >
            <form onSubmit={onSubmit} className="space-y-3">
              <h1 className='font-bold text-xl'>{editing ? 'Update' : 'Add New'} Product</h1>
              <TextInput type='text' placeholder="Name" required
                value={name || ''} onChange={e => onChange('name', e.target.value)}
              />
              <TextInput type='text' placeholder="Description" required
                value={description || ''} onChange={e => onChange('description', e.target.value)}
                className="border px-3 py-2 rounded w-full" 
              />
              <TextInput type="number" placeholder="Price" required
                value={price || ''} onChange={e => onChange('price', e.target.value)}
                className="border px-3 py-2 rounded w-full" 
              />
              <div className="flex justify-end gap-2 mt-4">
                <button type="button" onClick={onClose} className="px-4 py-2 rounded border">
                  Cancel
                </button>
                <button type="submit" className="bg-orange-600 text-white px-4 py-2 rounded">
                  {editing ? 'Update' : 'Add'}
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default FormModal
