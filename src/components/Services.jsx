import ServiceCard from "./ServiceCard";

function Services(){
    const services = [
        {
            title: "Gates",
            description: "Custom-designed gates that combine functionality and aesthetics, crafted with precision and attention to detail."
        },
        {
            title: "Railings",
            description: "Durable and stylish railings that enhance safety and add a touch of elegance to any space."
        },
        {
            title: "Stainless Steel Works",
            description: "High-quality stainless steel fabrication for a wide range of applications, ensuring durability and corrosion resistance."
        },
        {
            title: "Structural Fabrication",
            description: "Expert structural fabrication services that provide strong and reliable solutions for various construction and industrial needs."
        },
        {
            title: "Roller Shutter",
            description: "Custom roller shutters designed for security and convenience, offering protection while maintaining aesthetic appeal."
        }
    ];
    
    return (
        <section id="services" className="bg-gray-800 py-20 px-6">
            <div className="max-w-6xl mx-auto">
                <h2 className="text-4xl font-bold text-white text-center mb-12">
                    Our Services
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {services.map((service) =>(
                        <ServiceCard
                            key={service.title}
                            title={service.title}
                            description={service.description}
                        /> 

                    ))}

                </div>

            </div>

        </section>
    );
}

export default Services;