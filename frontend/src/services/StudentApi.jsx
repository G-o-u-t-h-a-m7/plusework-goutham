import axios from "axios"

const API_BASE_URL = (import.meta.env.VITE_API_URL || "http://localhost:5000").replace(/\/+$/, "")
const API_URL = `${API_BASE_URL}/api/students`
const apiError=(error,message)=>new Error(error.response?.data?.message || message,{cause:error})

export const getAllStudents=async()=>{
    try{const response=await axios.get(API_URL,{withCredentials:true})
        return response.data}
    catch(error) {throw apiError(error,"Cannot fetch students")}}

export const createStudent=async(studentData)=>{
    try{const response=await axios.post(API_URL,studentData,{withCredentials:true})
        return response.data}
    catch(error) {throw apiError(error,"Cannot create student")}}

export const getStudentById=async(id)=>{
    try{const response=await axios.get(`${API_URL}/${id}`,{withCredentials:true})
        return response.data}
    catch(error) {throw apiError(error,"Cannot fetch student by ID")}}

export const updateStudentById=async(id,studentData)=>{
    try{const response=await axios.put(`${API_URL}/${id}`,studentData,{withCredentials:true})
        return response.data}
    catch(error) {throw apiError(error,"Cannot update student by ID")}}

export const deleteStudentById=async(id)=>{
    try{const response=await axios.delete(`${API_URL}/${id}`,{withCredentials:true})
        return response.data}
    catch(error) {throw apiError(error,"Cannot delete student by ID")}}

export const registerStudent=async(studentData)=>{
    try{const response=await axios.post(`${API_URL}/register`,studentData,{withCredentials:true})
        return response.data}
    catch(error) {throw apiError(error,"Cannot register student")}}

export const loginStudent=async(data)=>{
    try{const response=await axios.post(`${API_URL}/login`,data,{withCredentials:true})
        return response.data}
    catch(error) {throw apiError(error,"Cannot login student")}}

export const logoutStudent=async()=>{
    try{const response=await axios.post(`${API_URL}/logout`,{},{withCredentials:true})
        return response.data}
    catch(error) {throw apiError(error,"Cannot logout student")}}

export const getProfile=async()=>{
    try{const response=await axios.get(`${API_URL}/profile`,{withCredentials:true})
        return response.data}
    catch(error) {throw apiError(error,"Cannot fetch profile")}}

export const askAi=async(question)=>{
    try{const response=await axios.post(`${API_URL}/ai`,{question},{withCredentials:true})
        return response.data}
    catch(error) {throw apiError(error,"Cannot get AI response")}}
