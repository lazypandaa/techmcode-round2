export default function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-white py-4 text-center text-sm text-gray-500 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-400">
      © {new Date().getFullYear()} AI Assistant — Built with React + FastAPI
    </footer>
  )
}
