import { useEffect, useState } from "react";
import { Book } from "@/app/models/Book";
import { BookRequest } from "@/app/services/books";
import Modal from "antd/es/modal/Modal";
import Input from "antd/es/input/Input";
import TextArea from "antd/es/input/TextArea";

interface Props {
    mode: Mode
    value: Book
    isModalOpen: boolean
    handelCancel: () => void
    handleCreate: (book: BookRequest) => void
    handleUpdate: (id: string, book: BookRequest) => void
}

export enum Mode {
    Create,
    Edit
}

export const CreateUpdateBook = ({
     mode,
     value,
     isModalOpen,
     handelCancel,
     handleCreate,
     handleUpdate
}: Props) => {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [price, setPrice] = useState(1);

    useEffect(() => {
        setTitle(value.title);
        setDescription(value.description);
        setPrice(value.price);
    }, [value])

    const handleOk = () => {
        const bookRequest = { title, description, price }

        mode === Mode.Create
            ? handleCreate(bookRequest)
            : handleUpdate(value.id, bookRequest);
    }

    return (
        <Modal
            title={mode === Mode.Create ? 'Добавить книгу' : 'Редактировать книгу'}
            open={isModalOpen}
            cancelText={"Отмена"}
            onOk={handleOk}
            onCancel={handelCancel}
        >
            <div className="book__modal">
                <Input
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Название книги"
                />
                <TextArea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    autoSize={{ minRows: 3, maxRows: 3 }}
                    placeholder="Описание книги"
                />
                <Input
                    value={price}
                    onChange={(e) => setPrice(Number(e.target.value))}
                    placeholder="Цена книги"
                />
            </div>
        </Modal>
    )
}
