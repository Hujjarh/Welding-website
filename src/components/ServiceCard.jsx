function ServiceCard({ title, description}) {
    return (
        <div className="bg-gray-900 p-6 rounded-xl">
            <h3 className="text-2xl text-yellow-500 font-semibold mb-4">{title}</h3>
            <p className="text-gray-300">{description}</p>
        </div>
    );
}

export default ServiceCard;