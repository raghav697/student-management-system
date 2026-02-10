import java.util.Scanner;
import controller.StudentController;
import view.StudentView;

public class Main {

    public static void main(String[] args) throws Exception {

        Scanner sc = new Scanner(System.in);
        StudentController controller = new StudentController();

        while (true) {
            StudentView.showMenu();
            int choice = sc.nextInt();

            switch (choice) {

                case 1:
                    System.out.print("Name Age Fees: ");
                    controller.addFullTime(
                        sc.next(), sc.nextInt(), sc.nextDouble());
                    break;

                case 2:
                    System.out.print("Name Age Hours: ");
                    controller.addPartTime(
                        sc.next(), sc.nextInt(), sc.nextInt());
                    break;

                case 3:
                    System.out.print("Enter ID: ");
                    controller.removeStudent(sc.nextInt());
                    break;

                case 4:
                    controller.viewStudents();
                    break;

                case 5:
                    controller.sortStudents();
                    break;

                case 6:
                    System.exit(0);
            }
        }
    }
}
