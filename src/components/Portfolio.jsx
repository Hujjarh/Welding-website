import PortfolioCard from "./PortfolioCard";
function Portfolio(){
    const projects = [
        {
            title: "Custom Gates",
            image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80",
            description: "Custom-designed gates that combine functionality and aesthetics, crafted with precision and attention to detail."
        },
        {
            title: "Railings",
            image: "https://images.unsplash.com/photo-1616628180680-1e3f5c8b6f4d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80",
            description: "Durable and stylish railings that enhance safety and add a touch of elegance to any space."
        },
        {
            title: "Stainless Steel Works",
            image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80",
            description: "High-quality stainless steel fabrication for a wide range of applications, ensuring durability and corrosion resistance."
        },

        {
            title:"Roller Shutter",
            image: "https://images.unsplash.com/photo-1616628180680-1e3f5c8b6f4d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80",
            description: "Custom roller shutters designed for security and convenience, offering protection while maintaining aesthetic appeal."
        }
    ];

    return (
        <section id="portfolio" className="bg-gray-900 py-20 px-6">
            <div className="max-w-6xl mx-auto">
                <h2 className = "text-4xl font-bold text-white text-center mb-12">Our Portfolio</h2>


                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {projects.map((project) =>(
                        <PortfolioCard
                            key={project.title}
                            title={project.title}
                            image={project.image}
                            description={project.description}
                        />
                    
                    ))}

                </div>
            </div>

        </section>
    )

}

export default Portfolio;