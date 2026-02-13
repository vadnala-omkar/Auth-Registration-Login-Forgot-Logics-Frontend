import axios from 'axios'
const axiosclient = axios.create({
    baseURL : 'https://auth-registration-login-forgot-logics.onrender.com'
})
export default axiosclient;