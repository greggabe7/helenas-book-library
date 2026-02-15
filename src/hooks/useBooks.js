import { useState, useEffect } from 'react'
import { db } from '../utils/firebase'
import {
  collection,
  doc,
  addDoc,
  updateDoc,
  deleteDoc,
  onSnapshot,
} from 'firebase/firestore'

const booksCollection = collection(db, 'books')

function useBooks() {
  const [books, setBooks] = useState([])
  const [loading, setLoading] = useState(true)

  // Real-time listener — keeps books in sync across devices
  useEffect(() => {
    const unsubscribe = onSnapshot(booksCollection, (snapshot) => {
      const booksData = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }))
      setBooks(booksData)
      setLoading(false)
    })
    return unsubscribe
  }, [])

  async function addBook(bookData) {
    const newBook = {
      type: bookData.type || 'book',
      title: bookData.title,
      author: bookData.author,
      illustrator: bookData.illustrator || '',
      seriesName: bookData.seriesName || '',
      seriesNumber: bookData.seriesNumber || '',
      rating: bookData.rating,
      coverPhoto: bookData.coverPhoto || '',
      defaultFields: {
        favoritePart: bookData.defaultFields?.favoritePart || '',
        summary: bookData.defaultFields?.summary || '',
        whyThisRating: bookData.defaultFields?.whyThisRating || '',
        favoriteCharacter: bookData.defaultFields?.favoriteCharacter || '',
      },
      customFields: [],
      dateAdded: new Date().toISOString().split('T')[0],
    }
    await addDoc(booksCollection, newBook)
  }

  async function updateBook(id, updates) {
    const bookRef = doc(db, 'books', id)
    await updateDoc(bookRef, updates)
  }

  async function deleteBook(id) {
    const bookRef = doc(db, 'books', id)
    await deleteDoc(bookRef)
  }

  async function addCustomField(bookId, fieldName) {
    const book = books.find((b) => b.id === bookId)
    if (!book) return
    const bookRef = doc(db, 'books', bookId)
    await updateDoc(bookRef, {
      customFields: [
        ...book.customFields,
        { id: crypto.randomUUID(), name: fieldName, value: '' },
      ],
    })
  }

  async function updateCustomField(bookId, fieldId, value) {
    const book = books.find((b) => b.id === bookId)
    if (!book) return
    const bookRef = doc(db, 'books', bookId)
    await updateDoc(bookRef, {
      customFields: book.customFields.map((f) =>
        f.id === fieldId ? { ...f, value } : f
      ),
    })
  }

  async function deleteCustomField(bookId, fieldId) {
    const book = books.find((b) => b.id === bookId)
    if (!book) return
    const bookRef = doc(db, 'books', bookId)
    await updateDoc(bookRef, {
      customFields: book.customFields.filter((f) => f.id !== fieldId),
    })
  }

  // Sort: highest rating first, then alphabetically by title for ties
  const sortedBooks = [...books].sort((a, b) => {
    if (b.rating !== a.rating) return b.rating - a.rating
    return a.title.localeCompare(b.title)
  })

  return {
    books: sortedBooks,
    loading,
    addBook,
    updateBook,
    deleteBook,
    addCustomField,
    updateCustomField,
    deleteCustomField,
  }
}

export default useBooks
