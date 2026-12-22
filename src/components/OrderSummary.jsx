function OrderSummary({ booksCount, total }) {
    return(
        <div style={{ margin: '16px 0', padding: '10px', background: '#f5f5f5' }}>
            <p>Книг: {booksCount}</p>
            <p>Итого: {total} ₽</p>
        </div>
    );
}

export default OrderSummary;