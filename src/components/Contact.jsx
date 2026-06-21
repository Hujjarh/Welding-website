import { useState } from 'react'
import {db} from '../firebase'
import {collection, addDoc} from 'firebase/firestore'
function Contact(){
    const [formData, setFormData] = useState({
        name: "",
        phone: "",
        email: "",
        message: ""
    })
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(false)

    function handleChange(e){
        setFormData({
            ...formData, [e.target.name]: e.target.value
        })
    }

    async function handleSubmit(e){
        e.preventDefault()
        if (
            !formData.name || 
            !formData.phone||
            !formData.email||
            !formData.message
        ) {
            setError(true)
            return;
        }
        setError(false)
        setLoading(true)

        
        try {
            await addDoc(collection(db, "requests"), {
                ...formData, 
                createdAt: new Date()
            })

            console.log("Data saved successfully")

            setFormData({
                name: "",
                phone: "",
                email: "",
                message: ""
            })
        } catch (error) {
            console.error("Error saving data: ", error)
        } finally{
            setLoading(false)
        }
    }

    return (
        <section id='contact' className="bg-gray-900 py-20 px-6">
            <div className="max-w-4xl mx-auto">
                <h2 className="text-4xl font-bold text-white text-center mb-12">
                    Request a Quote
                </h2>

                <form className='space-y-6' onSubmit={handleSubmit}>
                    <input 
                        type="text"
                        placeholder = "Full Name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full p-4 rounded-lg bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-yellow-500"/>
                    <input 
                        type="tel"
                        placeholder="Phone Number"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full p-4 rounded-lg bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-yellow-500"/>
                    <input
                        type="email"
                        placeholder="Email Address"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full p-4 rounded-lg bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-yellow-500"/>

                    <textarea
                        placeholder="Describe the work you need"
                        rows="5"
                        value={formData.message}
                        name="message"
                        onChange={handleChange}
                        className="w-full p-4 rounded-lg bg-gray-900 text-white outline-none focus:ring-2 focus:ring-yellow-500"></textarea>


                    {
                        error && <p className='text-red-500 text-2xl mb-3'>Please fill in all fields</p>
                    }

                    <button type='submit' disabled={loading} className="bg-yellow-500 text-black px-8 py-3 rounded-lg font-semibold hover:bg-yellow-400 transition cursor-pointer ">
                        {loading ? "Submitting..." : "Submit Request"}
                    </button>
                </form>
            </div>

        </section>
    )
}

export default Contact