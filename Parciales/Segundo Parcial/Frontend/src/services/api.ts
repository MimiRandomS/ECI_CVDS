import axios from 'axios';

const api = axios.create({
    baseURL: 'https://parcialecicredit-cnfxd0b0f3c4aabz.brazilsouth-01.azurewebsites.net',
    headers: { "Content-Type": "application/json" }
});

export default api;