package com.example.practice.Service;

import com.example.practice.Model.Student;
import com.example.practice.Repository.StudentRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class StudentService {

    @Autowired
    StudentRepo repo1;


    public void addstudent(Student b1) {
        repo1.save(b1);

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
    public Student getstudent(int id){
       return repo1.getsbike(id);
    }
}
