import axios from 'axios';
const baseURL = 'http://localhost:3001/persons';

const getAll = () => {
  const request = axios.get(baseURL);
  return request.then((response) => response.data);
};

const addContact = (personObject) => {
  const request = axios.post(baseURL, personObject);
  return request.then((response) => response.data);
};

const deletePerson = (id) => {
  const request = axios.delete(`${baseURL}/${id}`);
  return request.then((response) => response.data);
};

const updatePerson = (personObject) => {
  const request = axios.put(`${baseURL}/${personObject.id}`, personObject);
  return request.then((response) => response.data);
};

export default { getAll, addContact, deletePerson, updatePerson };
