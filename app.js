// const { log } = require('console');
const http=require('http');
const fs= require('fs');
const path=require('path');
const filePath=path.join(process.cwd(),'data.txt')

const server=http.createServer((req,res)=>{
    if(req.url==="/") {

        res.write("hello world form server");
        res.end() 
       
     } else if (req.url==="/form"){
        res.setHeader("Content-type","text/html");
         res.write("<form action='/submit' method='post'><input name='data'><button>submit</button></form>");
        res.end();
  
        
     }else if (req.url === "/submit"){
        let data =''
        req.on("data",chunk => data += chunk);
        req.on('end',()=> {
            fs.readFile(filePath,'utf-8',(err,fileData)=>{
                const newData=fileData + "\n"+ data; 
                fs.writeFile(filePath,newData,()=>{
                    res.write("data recived")

                    res.end();
           
                    
                
            })

            })

        }); 
     }


      else {
            res.write("404 not found");
            res.end()
        
    }
});
server.listen(4000)


// video 36