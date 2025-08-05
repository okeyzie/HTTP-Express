const express = require('express');

const{v4: uuid} = require('uuid')
const fs = require('fs')

const studentDB = require('./studentDB.json')
const PORT = 3000;

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
    res.send("Welcome to the Student Management System");
});

const writeTODB = (content) => {
    fs.writeFile('./studentDB.js',JSON.stringify(content, null, 2), 'utf-8', (err, data)=>{
  if(err){  
    console.log('Error writing file, error');
  } else{
    console.log(data, 'File written successfully')
  }
})
}

app.post('/create-student', (req, res) => {
    const { name, role, age,  gender , isMarried} = req.body;
    console.log(req.body)
   const student = {
        id: uuid(),
        name,
        role, 
       gender,
        age,
      isMarried
   };

   studentDB.push(student);
   writeTODB(studentDB)
   res.status(201).json({message:'student created successfully', data: student});

});

app.listen(PORT, () => {
    console.log(`server is running on PORT: ${PORT}`, studentDB)
});


app.get('/read', (req, res)=>{
    if(studentDB.length > 0 ){
       res.status(200).send({message: 'Student created successfully', total: studentDB, data: studentDB})
    } else {
        res.status(200).json({
            message: 'No student available',
        })
    }

});
 

app.get('/read/:id', (req, res)=> {
    const studentId = req.params.id;

    const student = studentDB.find((student) => student.id === studentId)
    if(!student) {
        res.status(404).json( {
            message: ' student Not found'
        })
    } else{
        res.status(200).json({
            message: 'Student found',
            data: student
        })
    }
})
app.listen(PORT, ()=> {
    console.log(`server is running on PORT: ${PORT}`)
})

app.put('/student/:id', (req, res)=> {
    const studentId = req.params.id;
      const { name, role, age,  gender , isMarried} = req.body;
      const studentsIndex = studentDB.findIndex((student) => student.id === studentId)
      if(studentsIndex === -1) {
        res.status(404).json({
            message: "student Not Found"
        })
      } else{
         const student = {
        id: uuid(),
        name,
        role, 
       gender,
        age,
      isMarried
   };
   const update = {...studentDB[studentsIndex], ...updatedData};

   console.log(studentDB[studentsIndex])
   res.status(200).json({
    message: 'students updated successfully'
   })
      }
})


app.delete('/delete/:id', (req, res)=> {
    const studentId = req.params.id
    const indexNumber = studentDB.findIndex(student => student.id === studentId);
    if(indexNumber === -1) {
        res.status(404).json({
            message: 'student Not Found'
        })
    } 

    const deleted = studentDB.splice(indexNumber, 1)
    writeTODB(studentDB);
    res.status(200).json({
        message: 'Student deleted successfully',
        
    })
    }
)

app.listen(PORT, () => {
    console.log(`server is running on PORT: ${PORT}`)
});