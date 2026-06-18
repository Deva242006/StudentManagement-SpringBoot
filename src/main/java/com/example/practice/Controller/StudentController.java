package com.example.practice.Controller;

import com.example.practice.Model.Student;
import com.example.practice.Service.StudentService;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.data.domain.Page;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.HttpStatusCode;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;

@RestController
public class StudentController {
    @Autowired
    StudentService api1;

    @ApiResponses(value = {
            @ApiResponse(responseCode = "200",description = "Fetched Successfully"),
            @ApiResponse(responseCode = "500",description = "Server Error")
    })
    @GetMapping("/c/get")
    public ResponseEntity<List<Student>> display() {
       return new ResponseEntity<List<Student>>(api1.getstudents(), HttpStatus.OK);
    }


    @PutMapping("/c/update")
    @CrossOrigin(origins = "*")
    public ResponseEntity<Student> update(@RequestBody Student stud){
        api1.change(stud.getName(), stud.getage(), stud.getId());
        return new ResponseEntity<>(stud, HttpStatus.OK);
    }

    @PostMapping("/c/add")
    public void addstudent( @RequestBody Student b1) {
        api1.addstudent(b1);

    }
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200",description = "Created"),
            @ApiResponse(responseCode = "500",description = "No Student is Found")
    })
    @GetMapping("/c/{id}")
    public Student getstudent(@PathVariable int id){
        return api1.getstudent(id);
    }


    @GetMapping("/c/search/{name}")
    public List<Student> SerachByName(@PathVariable String name){
        return  api1.serachStudent(name);
    }

    @DeleteMapping("/c/del/{b1}")
    public void del(@PathVariable int b1){
        api1.delstudent(b1);
    }

    @GetMapping("/jpa/get")
    public Page<Student > jpaget(@RequestParam int page, @RequestParam int size){
        return api1.getbyjpa(page,size);
    }
    @GetMapping("/c/Keyword/{Keyword}")
    public List<Student> checkcontains(@PathVariable String Keyword){
        return  api1.Contains(Keyword);
    }
    @PostMapping("/Student")
    public Student addimage(@RequestPart Student s1,@RequestPart MultipartFile imagefile) throws IOException {
        return api1.addimage(s1,imagefile);
    }

    @GetMapping("/Student/{id}/image")
    public ResponseEntity<byte[]> getStudentImage(@PathVariable int id) {
        Student student = api1.getstudent(id);
        if (student == null || student.getImageData() == null) {
            return ResponseEntity.notFound().build();
        }
        HttpHeaders headers = new HttpHeaders();
        String contentType = student.getImageType() != null ? student.getImageType() : "image/jpeg";
        headers.setContentType(MediaType.parseMediaType(contentType));
        return new ResponseEntity<>(student.getImageData(), headers, HttpStatus.OK);
    }

}
