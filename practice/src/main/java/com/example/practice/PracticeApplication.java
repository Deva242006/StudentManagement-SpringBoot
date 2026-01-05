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

		System.out.println("     MENU:    " );
		System.out.println("1:Adding new student");
		System.out.println("2:Updating existing student");
		System.out.println("3:Deleting a Student");
		System.out.println("4:Displaying all Student");
		System.out.println("Enter option:");;
		int option= sc.nextInt();

		Student b1 = new Student(1, "Deva", 15);
		Student b2 = new Student(2, "Karthik", 15);

//		service.addstudent(b2);


		int id=1;
		switch (option){
			case 1:
				System.out.print("Enter the Student id:");
				int newid= sc.nextInt();
				System.out.print("Enter the Student name:");
				String newname=sc.next();
				System.out.print("Enter the Student Age:");
				int newage= sc.nextInt();

				service.addstudent(new Student(newid,newname,newage));
				System.out.println("Student Added successfully");
				break;
			case 2:
				System.out.print("Enter the Student id:");
				int cid= sc.nextInt();
				System.out.print("Enter the Student Name to be changed:");
				String cname= sc.next();
				System.out.print("Enter the Student age to be changed:");
				int cage= sc.nextInt();

				service.change(cname,cage,cid);
				System.out.println("Student Updated successfully");
				break;
			case 3:
				System.out.print("Enter the Student id to be deleted:");
				int did= sc.nextInt();
				service.delstudent(did);
				System.out.println("Student Deleted successfully");
				break;
			case 4:
				System.out.println("The Student List");
				List<Student>stud=service.getstudents();
				System.out.println(stud);
				break;
		}






	}


}
