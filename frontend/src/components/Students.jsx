import React, { useState,useEffect } from 'react'
import axios from 'axios'
import { Button } from '../components/ui/button'
import {getAllStudents,createStudent,getStudentById,updateStudentById,deleteStudentById} from '../services/StudentApi'

// const allowedDomain="https://jsonplaceholder.typicode.com";

function Students() {
    const [students,setStudents]=useState([])
    const [formData,setFormData]=useState({name:"",email:"",department:"",age:"",password:"",role:"student"})
    const [editId,setEditId]=useState(null)
    const [error,setError]=useState("")

    const fetchStudents=async()=>{
    try{
        const data=await getAllStudents()
        setStudents(data)
    }catch(error){
        console.error("Error fetching students:",error)}}
    
    useEffect(()=>{
    fetchStudents();},[])    

    const handleChange=(e)=>{
        setFormData({...formData,[e.target.name]:e.target.value})
    }

    const handleSubmit=async(e)=>{
        e.preventDefault()
        setError("")
        try{
            const studentData={...formData, age:Number(formData.age)}
            if(editId){
                await updateStudentById(editId,studentData)
                console.log("Student updated successfully")}
            else{
                await createStudent(studentData)
                console.log("Student created successfully")}
            setFormData({name:"",email:"",department:"",age:"",password:"",role:"student"})
            setEditId(null)
            fetchStudents()}
        catch(error){
            setError(error.message)
            console.error("Error submitting form:",error)}}

    const handleCancel=()=>{
        setFormData({name:"",email:"",department:"",age:"",password:"",role:"student"})
        setEditId(null)}        

    const handleEdit=(s)=>{
        setFormData({name:s.name,email:s.email,department:s.department,age:s.age,password:"",role:s.role||"student"})
        setEditId(s._id)}
    
    const handleDelete = async(id)=>{
        try{
            await deleteStudentById(id)
            console.log("Deleted Successfully")
            fetchStudents()}
        catch(error){
            console.error("Error in deleting")}
    }

    return(
        <div className='container p-5'>
            <h1> Enter Student Values </h1>
            <h2>{editId? "Update Student":"Add Student"}</h2>
            <form onSubmit={handleSubmit}>
            <input type="text" name="name" placeholder='Name' value={formData.name} onChange={handleChange} required/>
            <br/>
            <input type="email" name="email" placeholder='Email' value={formData.email} onChange={handleChange} required/>
            <br/>
            <input type="text" name="department" placeholder='Department' value={formData.department} onChange={handleChange} required/>
            <br/>
            <input type="number" name="age" placeholder='Age' value={formData.age} onChange={handleChange} min="18" max="50" required/>
            <br/>
            <input type="password" name="password" placeholder='Password' value={formData.password} onChange={handleChange} required={!editId}/>
            <br/>
            <select name="role" value={formData.role} onChange={handleChange}>
                <option value="student">Student</option>
                <option value="admin">Admin</option>
            </select>
            <br/>
            <Button type="submit">{editId? "Update Student":"Add Student"}</Button>
            {editId && (<Button variant="secondary" onClick={handleCancel}>Cancel</Button>)}
            {error && <p className='text-red-500 text-sm mt-2'>{error}</p>}
            </form>
            <hr/>
            <h2>Students List</h2>
            <table border="1" cellPadding="10">
                <thead>
                    <tr>
                        <th>Name</th>   
                        <th>Email</th>
                        <th>Department</th>
                        <th>Age</th>
                        <th>Role</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {students.map((s)=>(
                        <tr key={s._id}>
                            <td>{s.name}</td>
                            <td>{s.email}</td>
                            <td>{s.department}</td>
                            <td>{s.age}</td>
                            <td>{s.role || "student"}</td>
                            <td> <Button variant="primary" onClick={() => handleEdit(s)}>Edit</Button> </td>
                            <td> <Button variant="danger" onClick={() => handleDelete(s._id)}>Delete</Button></td>
                         </tr>))}       
                </tbody>
            </table>
        </div>)
    }
export default Students