package model;

public class PartTimeStudent extends Student {
    private int hours;

    public PartTimeStudent(String name, int age, int hours) {
        super(name, age, "PART_TIME");
        this.hours = hours;
    }

    public int getHours() {
        return hours;
    }
}
