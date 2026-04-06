const SummaryCard = ({ title, value }) => {
  return (
   <div className="bg-white p-4 rounded-2xl shadow-md hover:shadow-lg transition">
  <h3 className="text-gray-500">{title}</h3>
  <p className="text-2xl font-bold text-blue-600">₹ {value}</p>
</div>
  );
};

export default SummaryCard;