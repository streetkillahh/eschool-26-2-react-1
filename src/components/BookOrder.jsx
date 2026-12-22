import { useState } from "react"; 
import BookCard from './BookCard';
import DeliveryOptions from './DeliveryOptions';
import GiftSection from './GiftSection';
import OrderSummary from './OrderSummary';

const initialBooks = [
    {id: 1, title: 'Дюна', author: 'Фрэнк Герберт', price: 900, qty: 0, type: 'paper', cover: 'soft' },
    {id: 2, title: 'Мастер и Маргарита', author: 'Михаил Булгаков', price: 400, qty: 0, type: 'ebook' },
    {id: 3, title: 'Атомные привычки', author: 'Джеймс Клир', price: 650, qty: 0, type: 'paper', cover: 'soft' },
];

function BookOrder() {
    const [books, setBooks] = useState(initialBooks);
    const [delivery, setDelivery] = useState({ type: 'pickup', point: '', address: '', giftWrap: false });
    const [isGift, setIsGift] = useState(false);
    const [giftNote, setGiftNote] = useState('');
    const [sent, setSent] = useState(false);

    // Производные значения (считаются при рендере, не хранятся в state)
    const booksCount = books.reduce((sum, book) => sum + book.qty, 0);
    const total = books.reduce((sum, book) => {
        const coverExtra = book.type === 'paper' && book.cover === 'hard' ? 200 : 0;
        return sum + book.qty * (book.price + coverExtra);
    }, 0) + (delivery.giftWrap ? 100 : 0);
    
    const handleBookChange = (id, patch) => {
        setBooks(books.map(book => 
            book.id === id ? { ...book, ...patch } : book
        ));
        setSent(false); // Любое изменение сбросит статус отправки
    };

    return (
        <div style={{ border: '2px solid #333', padding: '20px', margin: '20px' }}>
            <h2>Заказ книг</h2>

            {books.map(book => (
                <BookCard
                key={book.id}
                book={book}
                onChange={(patch) => handleBookChange(book.id, patch)}
                />
            ))}

            <DeliveryOptions
            delivery={delivery}
            onChange={(patch) => { setDelivery({ ...delivery, ...patch});
        setSent(false); }}
            />

            <GiftSection
            isGift={isGift}
            giftNote={giftNote}
            onChange={(patch) => {
                if (patch.isGift !== undefined) setIsGift(patch.isGift);
                if (patch.giftNote !== undefined) setGiftNote(patch.giftNote);
                setSent(false);
            }}
            />

            <OrderSummary booksCount={booksCount} total={total} />

            <button
            disabled={booksCount === 0}
            onClick={() => setSent(true)}
            >
                Оформить заказ
            </button>

            {sent && (
                <pre>{JSON.stringify({ books, delivery, isGift, giftNote }, null, 2)}</pre>
            )}
        </div>
    );
}

export default BookOrder;