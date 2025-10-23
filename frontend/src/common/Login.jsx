import React, { useState } from 'react';
import Navhome from '../components/navbars/navhome'; 
import AxiosLogin from './AxiosLogin'; 

const Login = () => {
   
    const [loginObj, setLoginObj] = useState({ 
        email: "", 
        password: "" 
    });
    

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(false);
    const handleChange = (e) => {
        setLoginObj({
            ...loginObj,
            [e.target.name]: e.target.value 
        });
    };
    
    const handleSubmit = async (e) => {
        e.preventDefault(); 
        
        setError(null);    
        setSuccess(false); 
        setLoading(true);  

        try {
            const result = await AxiosLogin(loginObj.email, loginObj.password);
            
            if (result.success) {
                setSuccess(true);
                console.log("Login successful! User data/tokens:", result.data);
                // location.href="/user/";
            } else {
                setError(result.errors); 
            }
        } catch (err) {
            console.error("Login Component: Catch block error:", err);
            setError({ detail: "An unexpected error occurred. Please try again." });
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
                        <strong>{field.charAt(0).toUpperCase() + field.slice(1)}:</strong> {messages.join(', ')}
                    </li>
                ))}
            </ul>
        );
    };

    return (
        <>
            <Navhome />
            <div className='w-fit mx-auto'>
                {success && <p className="text-green-600 font-bold mb-4">Login Successful! Redirecting...</p>}
                
                <form onSubmit={handleSubmit} className="p-6 border rounded-lg shadow-lg">
                    <h2 className='text-2xl font-bold mb-4 text-center'>Login</h2>
                    
                    {renderError()}

                    <input 
                        className='block bg-gray-100 border-1 my-2 p-2 w-full' 
                        onChange={handleChange} 
                        type="email" 
                        placeholder='Email' 
                        name="email" 
                        value={loginObj.email}
                        disabled={loading} 
                        required
                    />
                    <input 
                        className='block bg-gray-100 border-1 my-2 p-2 w-full' 
                        onChange={handleChange} 
                        type="password" 
                        placeholder='Password' 
                        name="password" 
                        value={loginObj.password}
                        disabled={loading} 
                        required
                    />
                    
                    <button 
                        className={`block my-2 mx-auto p-2 w-full text-white font-bold rounded ${loading ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'}`} 
                        type="submit" 
                        disabled={loading} 
                    >
                        {loading ? 'Logging In...' : 'Login'}
                    </button>
                </form>
            </div>
        </>
    );
};

export default Login;