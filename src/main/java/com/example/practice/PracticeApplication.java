package com.example.practice;

import com.example.practice.Model.Student;
import com.example.practice.Service.StudentService;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.ApplicationContext;

import java.util.List;
import java.util.Scanner;

@SpringBootApplication

public class PracticeApplication {

	public static void main(String[] args) {
		Scanner sc=new Scanner(System.in);

	 ApplicationContext context=SpringApplication.run(PracticeApplication.class, args);
		StudentService service = context.getBean(StudentService.class);




	}


}
