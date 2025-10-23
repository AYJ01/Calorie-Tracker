import axios from 'axios';

const LOGIN_URL = `http://127.0.0.1:8000/login/`; 

const AxiosLogin = async (username, password) => {
    try {
        const response = await axios.post(LOGIN_URL, { 
            username: username,    
            password: password,
        });
        
        const userData = response.data;
        if (userData.access) {
            localStorage.setItem('accessToken', userData.access);
        }
        console.log(response,"<-- user")
        const userId = userData.id || 'UNKNOWN'; 
        localStorage.setItem('userIdSession', userId); 
        return { success: true, userId: userId, data: userData };

    } catch (error) {
        if (error.response) {
            console.error("Login API Error:", error.response.data);
            return { success: false, errors: error.response.data };
        } 
        console.error("Network or Request Error:", error.message);
        return { success: false, errors: { detail: "Network request failed. Please check your connection." } };
    }
};

export default AxiosLogin;