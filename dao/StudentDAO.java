package dao;

import java.sql.*;
import model.*;

public class StudentDAO {

    Connection con;

    public StudentDAO() throws Exception {
        con = DriverManager.getConnection(
            "jdbc:mysql://localhost:3306/studentdb", "root", "raghava@2004");
    }

    public void addFullTimeStudent(FullTimeStudent s) throws Exception {
        String q = "INSERT INTO students(name,age,type,fees) VALUES(?,?,?,?)";
        PreparedStatement ps = con.prepareStatement(q);
        ps.setString(1, s.getName());
        ps.setInt(2, s.getAge());
        ps.setString(3, s.getType());
        ps.setDouble(4, s.getFees());
        ps.executeUpdate();
    }

    public void addPartTimeStudent(PartTimeStudent s) throws Exception {
        String q = "INSERT INTO students(name,age,type,hours) VALUES(?,?,?,?)";
        PreparedStatement ps = con.prepareStatement(q);
        ps.setString(1, s.getName());
        ps.setInt(2, s.getAge());
        ps.setString(3, s.getType());
        ps.setInt(4, s.getHours());
        ps.executeUpdate();
    }

    public void removeStudent(int id) throws Exception {
        String q = "DELETE FROM students WHERE id=?";
        PreparedStatement ps = con.prepareStatement(q);
        ps.setInt(1, id);
        ps.executeUpdate();
    }

    public void viewStudents() throws Exception {
        Statement st = con.createStatement();
        ResultSet rs = st.executeQuery("SELECT * FROM students");

        while (rs.next()) {
            System.out.println(
                rs.getInt("id") + " " +
                rs.getString("name") + " " +
                rs.getInt("age") + " " +
                rs.getString("type") + " " +
                rs.getDouble("fees") + " " +
                rs.getInt("hours")
            );
        }
    }

    public void sortByName() throws Exception {
        Statement st = con.createStatement();
        ResultSet rs = st.executeQuery(
            "SELECT * FROM students ORDER BY name");

        while (rs.next()) {
            System.out.println(rs.getInt("id")+" "+rs.getString("name"));
        }
    }
}
