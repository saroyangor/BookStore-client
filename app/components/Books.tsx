import Card from "antd/es/card/Card";
import Button from "antd/es/button/Button";
import { CardTitle } from "@/app/components/CardTitle";
import { Book } from "@/app/models/Book";

interface Props {
    books: Book[]
    handleDelete: (id: string) => void
    handleOpen: (book: Book) => void
}

export const Books = ({ books, handleOpen, handleDelete }: Props) => {
    return (
        <div className="cards">
            {books.map((book) => (
                <Card
                    key={book.id}
                    title={<CardTitle title={book.title} price={book.price}/>}
                    variant="borderless"
                >
                    <p>{book.description}</p>
                    <div className="card__buttons">
                        <Button onClick={() => handleOpen(book)} style={{ flex: 1 }}>Редактировать</Button>
                        <Button onClick={() => handleDelete(book.id)} style={{ flex: 1 }} danger>Удалить</Button>
                    </div>
                </Card>
            ))}
        </div>
    )
}
