package controller;

import dao.StudentDAO;
import model.*;

public class StudentController {

    StudentDAO dao;

    public StudentController() throws Exception {
        dao = new StudentDAO();
    }

    public void addFullTime(String name, int age, double fees) throws Exception {
        dao.addFullTimeStudent(new FullTimeStudent(name, age, fees));
    }

    public void addPartTime(String name, int age, int hours) throws Exception {
        dao.addPartTimeStudent(new PartTimeStudent(name, age, hours));
    }

    public void removeStudent(int id) throws Exception {
        dao.removeStudent(id);
    }

    public void viewStudents() throws Exception {
        dao.viewStudents();
    }

    public void sortStudents() throws Exception {
        dao.sortByName();
    }
}
