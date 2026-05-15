import axios from "axios";

const API_URL =
  "http://192.168.178.199:5000/api/auth";


// ==========================
// REGISTER USER
// ==========================

export const registerUser = async (

  name: string,

  email: string,

  password: string

) => {

  const response = await axios.post(

    `${API_URL}/register`,

    {
      name,
      email,
      password,
    }

  );

  return response.data;

};


// ==========================
// LOGIN USER
// ==========================

export const loginUser = async (

  email: string,

  password: string

) => {

  const response = await axios.post(

    `${API_URL}/login`,

    {
      email,
      password,
    }

  );

  return response.data;

};


// ==========================
// VERIFY EMAIL
// ==========================

export const verifyEmail = async (

  email: string,

  code: string

) => {

  const response = await axios.post(

    `${API_URL}/verify-email`,

    {
      email,
      code,
    }

  );

  return response.data;

};