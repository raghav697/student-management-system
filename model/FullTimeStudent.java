package model;

public class FullTimeStudent extends Student {
    private double fees;

    public FullTimeStudent(String name, int age, double fees) {
        super(name, age, "FULL_TIME");
        this.fees = fees;
    }

    public double getFees() {
        return fees;
    }
}
