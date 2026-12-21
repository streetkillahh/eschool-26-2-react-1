import { useState } from "react";
import Greeting from './Greeting';
import NameChangeButton from './NameChangeButton';
import Card from './Card';

const names = ['Алексей', 'Мария', 'Иван', 'Анна', 'Дмитрий', 'Елена'];

function Container() {
    const [name, setName] = useState(() => {
        // случайное имя при первом рендере
        return names[Math.floor(Math.random() * names.length)];
    });
    const [wasChanged, setWasChanged] = useState(false);

const changeName = () => {
    let newName;
    do {
        newName = names[Math.floor(Math.random() * names.length)];
    }   while (newName === name);
        setName(newName);
        setWasChanged(true);
    };

    return (
        <div style={{border: '1px solid #ccc', padding: '20px', margin: '20px' }}>
            <Greeting name={name} wasChanged={wasChanged} />
            <NameChangeButton onNameChange={changeName} />

            <div style={{ display: 'flex', flexWrap: 'wrap', marginTop: '20px' }}>
                <Card title="Карточка 1" description="Обычная карточка" bgColor="#e3f2fd">
                    <p>Есть children</p>
                </Card>

                <Card title="Карточка 2" bgColor="#fff3e0">
                    {/* без description */}
                </Card>

                <Card description="Только описание" bgColor="#e8f5e9" />

                <Card title="Карточка 4" description="С детьми" bgColor="#fce4ec">
                    <button>Кнопка внутри</button>
                </Card>

                <Card bgColor="#f3e5f5">
                    <strong>Только children, без title и description</strong>
                </Card>

                <Card title="Карточка 6" description="Последняя" />
            </div>
        </div>
    );
}

export default Container;