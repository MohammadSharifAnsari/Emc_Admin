

import axios from "axios";

export const uploads = async (url, data) => {

    try {
        // const response = await axios.post(url, data,{headers : {"Content-Type" : 'multipart/form-data'}}, { timeout: 80000});
        const response = await axios.post(url, data,{
            withCredentials : true
        });
        return response;
    } catch (error) {
        throw error;
    }
}
export const create = async (url, data) => {

    try {
        // const response = await axios.post(url, data,{headers : {"Content-Type" : 'application/json'}}, { timeout: 80000});
        const response = await axios.post(url, data, {
            headers: {
                'Content-Type': 'application/json'
            },
            withCredentials: true,
            timeout: 80000
        });
        return response;
    } catch (error) {
        throw error;// Throwing the error to handle it where the function is called
    }
}

export const getAll = async (url) => {

    try {
        const response = await axios.get(url,{
            withCredentials : true
        });
        return response;
    } catch (error) {
        throw error;// Throwing the error to handle it where the function is called
    }
}

export const deletes = async (url) => {
    try {
        const response = await axios.delete(url,{
            withCredentials : true
        });
        return response;
    } catch (error) {
        throw error;
    }
}

export const get = async (url) => {
    try {
        const response = await axios.get(url, { withCredentials: true });
        return response;
    } catch (error) {
        throw error;
    }
}

export const update = async (url, data) => {
    if (data.category === '' || data.subcategory === '') {
        throw 'error';
    }
    try {
        const response = await axios.put(url, data,{
            withCredentials : true
        });
        return response;
    } catch (error) {
        throw error;
    }
}