import { motion, AnimatePresence } from 'framer-motion'

type Props = {
  isOpen: boolean
  onClose(): void
  message?: string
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

const SuccessModal = ({ isOpen, onClose, message = "Operation Successful!" }: Props) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
          variants={backdropVariants}
          initial="hidden"
          animate="visible"
          exit="hidden"
          onClick={onClose} // close when clicking outside
        >
          <motion.div
            className="bg-white rounded-lg p-6 w-full max-w-md text-center"
            variants={modalVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={e => e.stopPropagation()} // prevent closing when clicking inside
          >
            <h2 className="text-2xl font-semibold mb-4">Success!</h2>
            <p className="mb-6">{message}</p>
            <button
              onClick={onClose}
              className="bg-green-600 text-white px-4 py-2 rounded"
            >
              OK
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default SuccessModal
