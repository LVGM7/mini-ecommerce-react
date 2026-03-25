function DiscountFilter({ onlyDiscount, setOnlyDiscount }) {
  return (
    <label className="checkbox">
      <input
        type="checkbox"
        checked={onlyDiscount}
        onChange={() => setOnlyDiscount(!onlyDiscount)}
      />
      High discounts
    </label>
  );
}

export default DiscountFilter;