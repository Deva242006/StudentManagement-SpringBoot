import axios from 'axios';

const API_BASE = '/c';

export const studentAPI = {
    // ----- CRUD -----
    getAll: () => axios.get(`${API_BASE}/get`).then(r => r.data),

    getById: (id) => axios.get(`${API_BASE}/${id}`).then(r => r.data),

    add: (student) => axios.post(`${API_BASE}/add`, student).then(r => r.data),

    update: (student) => axios.put(`${API_BASE}/update`, student).then(r => r.data),

    delete: (id) => axios.delete(`${API_BASE}/del/${id}`).then(r => r.data),

    // ----- Search -----
    searchByName: (name) => axios.get(`${API_BASE}/search/${name}`).then(r => r.data),

    searchByKeyword: (kw) => axios.get(`${API_BASE}/Keyword/${kw}`).then(r => r.data),

    // ----- Paginated -----
    getPaginated: (page, size) =>
        axios.get(`/jpa/get`, { params: { page, size } }).then(r => r.data),

    // ----- Image upload (multipart) -----
    uploadImage: (student, imageFile) => {
        const form = new FormData();
        // Spring expects @RequestPart "s1" as JSON and "imagefile" as file
        form.append('s1', new Blob([JSON.stringify(student)], { type: 'application/json' }));
        form.append('imagefile', imageFile);
        return axios.post('/Student', form, {
            headers: { 'Content-Type': 'multipart/form-data' },
        }).then(r => r.data);
    },
};
