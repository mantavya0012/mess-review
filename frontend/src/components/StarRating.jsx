export default function StarRating({ value, onChange, label }) {
  return (
    <div>
      <label className="font-medium mb-2 block">{label}</label>
      <div className="flex gap-2">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            type="button"
            key={star}
            onClick={() => onChange(star)}
            className={`text-2xl transition ${star <= value ? 'text-yellow-400 scale-110' : 'text-slate-300 dark:text-slate-600'}`}
          >
            ★
          </button>
        ))}
      </div>
    </div>
  );
}
