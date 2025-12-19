"use client"

import { useEffect, useState } from "react";
import Button from "antd/es/button/Button";
import Title from "antd/es/typography/Title";
import { Book } from "@/app/models/Book";
import { BookRequest, createBook, deleteBook, getAllBooks, updateBook } from "@/app/services/books";
import { Books } from "@/app/components/Books";
import { CreateUpdateBook, Mode } from "@/app/components/CreateUpdateBook";

export default function BookPage() {
    const defaultBook: Book = {
        title: '',
        description: '',
        price: 1
    } as Book;

    const [value, setValue] = useState<Book>(defaultBook);

    const [books, setBooks] = useState<Book[]>([]);
    const [loading, setLoading] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [mode, setMode] = useState<Mode>(Mode.Create);

    useEffect(() => {
        const getBooks = async () => {
            const books = await getAllBooks()
            setLoading(false)
            setBooks(books)
        }

        getBooks()
    }, [])

    const handleCreateBook = async (request: BookRequest) => {
        await createBook(request)
        closeModal();

        const books = await getAllBooks()
        setBooks(books)
    }

    const handleUpdateBook = async (id: string, request: BookRequest) => {
        await updateBook(id, request)
        closeModal();

        const books = await getAllBooks()
        setBooks(books)
    }

    const handleDeleteBook = async (id: string) => {
        await deleteBook(id)
        closeModal()

        const books = await getAllBooks()
        setBooks(books)
    }

    const openModal = () => {
        setIsModalOpen(true);
    }

    const closeModal = () => {
        setValue(defaultBook);
        setIsModalOpen(false);
    }

    const openEditModal = (book: Book) => {
        setMode(Mode.Edit);
        setValue(book);
        setIsModalOpen(true);
    }

    return (
        <div>
            <Button onClick={() => openModal()}>Добавить книгу</Button>

            <CreateUpdateBook
                mode={mode}
                value={value}
                isModalOpen={isModalOpen}
                handelCancel={closeModal}
                handleCreate={handleCreateBook}
                handleUpdate={handleUpdateBook}
            />

            {loading
                ? <Title>Loading...</Title>
                : <Books books={books} handleOpen={openEditModal} handleDelete={handleDeleteBook}/>
            }
        </div>
    )
}
