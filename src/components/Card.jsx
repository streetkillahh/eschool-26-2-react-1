function Card({ title, description, bgColor, children }) {
    const style = {
        backgroundColor: bgColor || '#f0f0f0',
        border: '1px solid #ddd',
        borderRadius: '8px',
        padding: '16px',
        margin: '8px',
        width: '200px',
        minHeight: '120px',
    };

    return (
        <div style={style}>
        {title && <h3>{title}</h3>}
        {description && <p>{description}</p>}
        {children}
        </div>
    );
}

export default Card;