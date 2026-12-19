import { useState } from "react";
import Greeting from './Greeting';
import NameChangeButton from './NameChangeButton';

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
        </div>
    );
}

export default Container;