import React, { useState } from 'react';
import Navhome from '../components/navbars/navhome';
import AxiosRegister from './AxiosRegister'; 

const Register = () => {
    const [registerObj, setRegisterObj] = useState({ 
        firstname: "", 
        lastname: "", 
        email: "", 
        password: "" 
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(false);

    const handleChange = (e) => {
        setRegisterObj({ 
            ...registerObj, 
            [e.target.type === 'email' ? 'email' : e.target.placeholder.toLowerCase().replace(' ', '')]: e.target.value 
        });
    };
    
    const handleSubmit = async (e) => {
        e.preventDefault(); 
        
        setError(null);
        setSuccess(false);
        setLoading(true); 
        try {
            const result = await AxiosRegister(
                registerObj.firstname,
                registerObj.lastname,
                registerObj.email,
                registerObj.password
            );
            
            if (result.success) {
            } else {
                setError(result.errors); 
            }
        } catch (err) {
            setError({ detail: "An unexpected error occurred. Please try again." });
            console.error("Catastrophic Registration Error:", err);
        } finally {
            setLoading(false); 
        }
    };

    const renderError = () => {
        if (!error) return null;

        if (error.detail) {
            return <p className="text-red-500 text-sm mt-2">{error.detail}</p>;
        }

        return (
            <ul className="text-red-500 text-sm mt-2 list-disc list-inside">
                {Object.entries(error).map(([field, messages]) => (
                    <li key={field}>
                        **{field.toUpperCase()}:** {messages.join(', ')}
                    </li>
                ))}
            </ul>
        );
    };

    return (
        <>
            <Navhome />
            <div className='w-fit mx-auto'>
                {success && <p className="text-green-600 font-bold mb-4">Registration Successful! 🎉</p>}

                <form onSubmit={handleSubmit} className="p-6 border rounded-lg shadow-lg">
                    <h2 className='text-2xl font-bold mb-4 text-center'>Register</h2>
                    
                    {renderError()}

                    <input 
                        className='block bg-gray-100 border-1 my-2 p-2 w-full' 
                        onChange={handleChange} 
                        type="text" 
                        placeholder='First name' 
                        name="firstname"
                        value={registerObj.firstname}
                        disabled={loading}
                    />
                    <input 
                        className='block bg-gray-100 border-1 my-2 p-2 w-full' 
                        onChange={handleChange} 
                        type="text" 
                        placeholder='Last name' 
                        name="lastname"
                        value={registerObj.lastname}
                        disabled={loading}
                    />
                    <input 
                        className='block bg-gray-100 border-1 my-2 p-2 w-full' 
                        onChange={handleChange} 
                        type="email" 
                        placeholder='Email' 
                        name="email"
                        value={registerObj.email}
                        disabled={loading}
                    />
                    <input 
                        className='block bg-gray-100 border-1 my-2 p-2 w-full' 
                        onChange={handleChange} 
                        type="password" 
                        placeholder='Password' 
                        name="password"
                        value={registerObj.password}
                        disabled={loading}
                    />
                    
                    <button 
                        className={`block my-2 mx-auto p-2 w-full text-white font-bold rounded ${loading ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'}`} 
                        type="submit" 
                        disabled={loading}
                    >
                        {loading ? 'Signing In...' : 'Sign Up'}
                    </button>
                </form>
            </div>
        </>
    );
};

export default Register;