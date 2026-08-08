import { create } from "axios";

const BASE_URL = 'http://localhost:3000/';

export const api = create({
    baseURL: BASE_URL,
    headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json'
    }
});
