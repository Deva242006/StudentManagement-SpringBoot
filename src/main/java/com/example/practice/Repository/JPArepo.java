package com.example.practice.Repository;

import com.example.practice.Model.Student;
import org.springframework.data.jpa.repository.JpaRepository;
import org.yaml.snakeyaml.events.Event;

import java.util.List;

public interface JPArepo extends JpaRepository<Student, Integer> {

    public List<Student> findByName(String name);
    public List<Student> findByNameContaining(String keyword);
}
