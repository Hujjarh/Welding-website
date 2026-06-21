function PortfolioCard({ title, description, image }) {
    return (
        <div className="bg-gray-800 p-6 rounded-xl overflow-hidden">
            <img src={image} alt={title} className="w-full h-48 object-cover mb-4 rounded-lg" />
            <div className="p-4">
                <h3 className="text-xl font-bold text-white">{title}</h3>
                <p className="text-gray-400">{description}</p>
            </div>
        </div>
    );
}

export default PortfolioCard;