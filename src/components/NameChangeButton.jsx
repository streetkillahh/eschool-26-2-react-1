function NameChangeButton({ onNameChange }) {
    return(
        <button onClick={onNameChange}>
            Сменить имя
        </button>
    );
}

export default NameChangeButton;