
function Card({ title, desc }) {
  return (
    <div className="border p-4 rounded shadow hover:shadow-lg transition">
      <h2 className="text-xl font-semibold text-blue-600">{title}</h2>
      <p className="mt-2 text-slate-600">{desc}</p>
    </div>
  );
}

export default Card;
