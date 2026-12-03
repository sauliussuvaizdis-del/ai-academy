import { createContext, useContext } from 'react'

/** True when content is rendered inside the printable book (/book), so interactive pieces can render a print version. */
export const BookContext = createContext(false)
export const useInBook = () => useContext(BookContext)
