// Example of the necessary change in AxiosRegister.js
import axios from 'axios';

const AxiosRegister = async (firstname, lastname, email, password) => {
    try {
        const response = await axios.post("http://127.0.0.1:8000/user/", {
            "first_name": firstname,
            "last_name": lastname,
            "username": email,
            "email": email,
            "password": password
        });
        return { success: true, data: response.data };
    } catch (error) {
        if (error.response) {
            return { success: false, errors: error.response.data };
        }
        return { success: false, errors: { detail: "Network request failed." } };
    }
}

export default AxiosRegister;