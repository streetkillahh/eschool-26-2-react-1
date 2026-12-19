function Greeting({ name, wasChanged}) {
    if (wasChanged) {
        return <h2>Привет, у тебя поменялось имя, теперь ты {name}!</h2>;
    }
    return <h2>Привет, {name}!</h2>;
}

export default Greeting;