function GiftSection({isGift, giftOptions, onChange }) {
    return (
        <div style={{ margin: '16px 0' }}>
            <label>
                <input 
                type="checkbox"
                checked={isGift}
                onChange={(e) => onChange({ isGift: e.target.checked })}
                /> Это подарок
            </label>

            {isGift && (
                <div>
                    <textarea 
                    placeholder="Подпись на открытке"
                    value={giftNote}
                    onChange={(e) => onChange({ giftNote: e.target.value })}
                    />
                </div>
            )}
        </div>
    );
}

export default GiftSection;