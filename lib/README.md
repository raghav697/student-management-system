This folder holds the MySQL JDBC driver for the project.

How to download the driver (PowerShell):

```powershell
powershell -ExecutionPolicy Bypass -File .\lib\download_mysql_driver.ps1
```

The script downloads `mysql-connector-java-8.0.33.jar` into this `lib` folder. To compile and run the project on Windows after downloading, use (from project root):

```powershell
# Compile
javac -cp "lib\mysql-connector-java-8.0.33.jar;." Main.java Controller\StudentController.java DB\StudentDAO.java model\*.java view\StudentView.java

# Run
java -cp "lib\mysql-connector-java-8.0.33.jar;." Main
```

If you prefer a different version, pass `-Version 'X.Y.Z'` to the PowerShell script, e.g.:

```powershell
powershell -ExecutionPolicy Bypass -File .\lib\download_mysql_driver.ps1 -Version '8.0.33'
```
