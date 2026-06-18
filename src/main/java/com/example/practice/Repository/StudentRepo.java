package com.example.practice.Repository;

import com.example.practice.Model.Student;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.jdbc.core.BeanPropertyRowMapper;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.RowMapper;
import org.springframework.stereotype.Repository;

import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.List;

@Repository
public class StudentRepo  {
    @Autowired
    private JdbcTemplate jdbc;

    public void save(Student b1){
        String sql = "INSERT INTO student (id, name, age) VALUES (?, ?, ?)";
        jdbc.update(sql, b1.getId(), b1.getName(), b1.getage());

    }



    public List<Student> findall() {
        String sql = "SELECT * FROM student";

        RowMapper<Student> mapper = new RowMapper<Student>() {
            @Override
            public Student mapRow(ResultSet rs, int rowNum) throws SQLException {
                Student s = new Student();
                s.setId(rs.getInt("id"));
                s.setName(rs.getString("name"));
                s.setage(rs.getInt("age"));
                s.setImageName(rs.getString("image_name"));
                s.setImageType(rs.getString("image_type"));
                // Note: imageData intentionally excluded from list view (keeps response small)
                return s;
            }
        };
        return jdbc.query(sql, mapper);
    }

    public void delete(int id) {
        String sql = "DELETE FROM student WHERE id = ?";
        jdbc.update(sql,id);
    }

    public void update(String name,int age,int id) {
                String sql = "UPDATE student SET name = ?, age = ? WHERE id = ?";
             jdbc.update(sql,name,age,id);
          }
          public Student getsbike(int id) {
              String sql = "SELECT * FROM student WHERE id = ?";
              return jdbc.queryForObject(
                      sql,
                      new BeanPropertyRowMapper<>(Student.class),
                      id
              );
          }

    public Student SearchStudent(String name) {
        String sql="SELECT * FROM student WHERE name= ?";
      return   jdbc.queryForObject(
              sql,
              new BeanPropertyRowMapper<>(Student.class),
              name

      );
    }
}
