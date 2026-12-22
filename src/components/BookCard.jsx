function BookCard({ book, onChange }) {
    const handleQtyChange = (delta) => {
        const newQty = Math.max(0, book.qty + delta);
        onChange({ qty: newQty });
    };

    const handleTypeChange = (type) => {
        onChange({ type });
        // Если переключено на ebook - убрать обложку
        if (type === 'ebook') {
            onChange({ type, cover: undefined });
        }
    };

    return (
        <div style={{ border: '1px solid #aaa', padding: '12px', margin: '8px 0' }}>
            <h3>{book.title}</h3>
            <p>Автор: {book.author}</p>
            <p>Цена: {book.price} ₽</p>

            <div>
                <button onClick={() => handleQtyChange(-1)}>-</button>
                <span style={{ margin: '0 10px' }}>{book.qty}</span>
                <button onClick={() => handleQtyChange(1)}>+</button>
            </div>

            <div>
                <label>
                    <input
                    type="radio"
                    checked={book.type === 'paper'}
                    onChange={() => handleTypeChange('paper')}
                    /> Бумажная
                </label>
                <label style={{ marginLeft: '10px'}}>
                    <input
                    type="radio"
                    checked={book.type === 'ebook'}
                    onChange={() => handleTypeChange('ebook')}
                    /> Электронная
                </label>
            </div>

            {book.type === 'paper' && (
                <div>
                    Обложка:
                    <label>
                        <input 
                        type="radio"
                        checked={book.cover === 'soft'}
                        onChange={() => onChange({ cover: 'soft'})}
                        /> Мягкая
                    </label>
                    <label style={{ marginLeft: '10px' }}>
                        <input
                        type="radio"
                        checked={book.cover === 'hard'}
                        onChange={() => onChange({ cover: 'hard'})}
                        /> Твёрдая (+200 ₽)
                    </label>
                    </div>
                )}
        </div>
    );
}

export default BookCard;