package com.example.practice.Service;

import com.example.practice.Model.Student;
import com.example.practice.Repository.JPArepo;
import com.example.practice.Repository.StudentRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;

@Service
@RestController
public class StudentService {
    @Autowired
    JPArepo jpa;

    @Autowired
    StudentRepo repo1;



    public void addstudent( @RequestBody Student b1) {
        if(b1.getId()==0){
            System.out.println("No id to be stored in zero");
        }
        else{
            repo1.save(b1);
        }


    }


    public List<Student> getstudents() {
        return repo1.findall();
    }


    public void delstudent(int b) {
        repo1.delete(b);
    }


    public void change(String name,int age,int id) {

        repo1.update(name,age,id);
    }
    public Page<Student> getbyjpa(int page, int size){
        Pageable pageable=PageRequest.of(page,size);
        return jpa.findAll(pageable);
    }


    public Student getstudent(int id){
       return repo1.getsbike(id);

    }

    public List<Student> serachStudent(String name) {
        return jpa.findByName(name);
    }

    public List<Student> Contains(String Keyword) {
        return jpa.findByNameContaining(Keyword);
    }

    public Student addimage(Student s1, MultipartFile imagefile) throws IOException {
        s1.setImageType(imagefile.getContentType());
        s1.setImageName(imagefile.getOriginalFilename());
        s1.setImageData(imagefile.getBytes());
        return jpa.save(s1);

    }
}
