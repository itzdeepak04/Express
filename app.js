// import express from 'express';
// import cookieParser from 'cookie-parser';

const express=require('express');
const cookieParser=require('cookie-parser');
const path=require('path');

const server=express();
server.use(cookieParser());
server.use(express.json());
// server.get('/',(request,response)=>{
//     console.log(server==request.app);
//     return response.json({message:"Server is started"});
// })

// server.post('/add',(request,response)=>{
//     console.log(request.body);
//     return response.json({message:'Data added successfully'});
// })

// server.get('/',(request,response)=>{
//     console.log(request.hostname);
//     return response.json({message:"Server is started",hostname:request.hostname});
// })

// server.get('/cookie',(request,response)=>{
//     console.log(request.cookies);
//     return response.json({message:"Cookies received"});
// })
// server.use('/',(request,response)=>{
//     console.log(request.method);
//     return response.json({message:"Method"});
// })

// server.get('/user/:id',(request,response)=>{
//     console.log(request.params);
//     return response.json({message:"Params received"});
// })

// server.get('/',(request,response)=>{
//     console.log(request.protocol);
//     return response.json({message:"Protocol printed in server"});
// })

// server.get('/',(request,response)=>{
//     console.log(request.query);
//     return response.json({message:"Query response"});
// })

// server.get('/',(request,response)=>{
//     return response.download('./Deepak passphoto.jpg','deepak.jpg');
// })

// server.post('/user',(request,response)=>{
//     const token='deepak';
//     response.cookie('token',token);
//     response.json({message:'cookie sent successfully'})
// })

// server.post('/logout',(request,response)=>{
//     response.clearCookie('token');
//     response.json({message:'cookie deleted sent successfully'})
// })

// server.get('/',(request,response)=>{
//     response.sendFile(path.join(__dirname,'htmlpages/home.html'));
// }) 

// server.post('/signup',(request,response)=>{
//     return response.status(201).json({message:'User Created'})
// })

// server.post('/signup',(request,response)=>{
//     return response.sendStatus(201)
// })

server.get('/',(request,response)=>{
    console.log(request.headers);
    return response.json({message:'Header received'});
})
server.listen(8000, 'localhost', ()=>{
    console.log('Server started at http://localhost:8000')
})