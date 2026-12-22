function DeliveryOptions({ delivery, onChange }) {
    return (
        <div style={{ margin: '16px 0' }}>
            <h4>Способ получения</h4>
            <label>
                <input 
                type="radio"
                checked={delivery.type === 'pickup'}
                onChange={() => onChange({ type: 'pickup' })}
                /> Самовывоз
            </label>
            <label style={{ marginLeft: '10px' }}>
                <input
                type="radio"
                checked={delivery.type === 'courier'}
                onChange={() => onChange({ type: 'courier' })}
                /> Курьер
            </label>
            <br />
            
            {delivery.type === 'pickup' && (
                <select
                value={delivery.point || ''}
                onChange={(e) => onChange({ point: e.target.value })}
                >
                    <option value="">Выберите пункт</option>
                    <option value="ТЦ Мега">ТЦ Мега</option>
                    <option value="ул. Ленина 10">ул. Ленина 10</option>
                    <option value="пр. Мира 25">пр. Мира 25</option>
                </select>
            )}

            {delivery.type === 'courier' && (
                <div>
                    <input 
                    type="text"
                    placeholder="Адрес доставки"
                    value={delivery.address || ''}
                    onChange={(e) => onChange({ address: e.target.value })}
                    />
                    <label>
                        <input 
                        type="checkbox"
                        checked={delivery.giftWrap || false}
                        onChange={(e) => onChange({ giftWrap: e.target.checked })}
                        /> Подарочная упаковка (+100 ₽)
                    </label>
                </div>
            )}
        </div>
    );
}

export default DeliveryOptions; 