export interface BookRequest {
    title: string;
    description: string;
    price: number;
}

export const getAllBooks = async () => {
    const response = await fetch('http://localhost:5297/Books')

    return response.json()
}

export const createBook = async (book: BookRequest) => {
    await fetch('http://localhost:5297/Books', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(book),
    })
}

export const updateBook = async (id: string, book: BookRequest) => {
    await fetch(`http://localhost:5297/Books/${id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(book),
    })
}

export const deleteBook = async (id: string) => {
    await fetch(`http://localhost:5297/Books/${id}`, {
        method: 'DELETE',
    })
}
