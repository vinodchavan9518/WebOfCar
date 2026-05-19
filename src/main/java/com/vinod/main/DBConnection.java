package com.vinod.main;



import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.SQLException;

public class DBConnection {

    // ── CHANGE THESE 3 VALUES ──
    private static final String URL      = "jdbc:oracle:thin:@localhost:1521:xe";
    private static final String USERNAME = "MYVINOD";
    private static final String PASSWORD = "SYSTEM";

    public static Connection getConnection() {
        Connection con = null;
        try {
            Class.forName("oracle.jdbc.driver.OracleDriver");
            con = DriverManager.getConnection(URL, USERNAME, PASSWORD);
            System.out.println("✅ Oracle DB Connected!");
        } catch (ClassNotFoundException e) {
            System.out.println("❌ Driver not found: " + e.getMessage());
        } catch (SQLException e) {
            System.out.println("❌ Connection failed: " + e.getMessage());
        }
        return con;
    }

    // Test connection
    public static void main(String[] args) {
        Connection con = getConnection();
        if (con != null) {
            System.out.println("Connection SUCCESS!");
        } else {
            System.out.println("Connection FAILED!");
        }
    }
}