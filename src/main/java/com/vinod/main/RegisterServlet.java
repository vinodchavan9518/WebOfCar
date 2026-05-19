package com.vinod.main;

import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;

import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
@WebServlet("/RegisterServlet")
public class RegisterServlet extends HttpServlet {

    protected void doPost(HttpServletRequest request,
                          HttpServletResponse response)
            throws ServletException, IOException {

        response.setHeader("Access-Control-Allow-Origin",  "*");
        response.setHeader("Access-Control-Allow-Methods", "POST,GET,OPTIONS");
        response.setContentType("application/json");
        response.setCharacterEncoding("UTF-8");

        PrintWriter out = response.getWriter();

        String name  = request.getParameter("name");
        String email = request.getParameter("email");
        String phone = request.getParameter("phone");
        String pass  = request.getParameter("password");

        System.out.println("=== REGISTER CALLED ===");
        System.out.println("Name: " + name + " | Email: " + email);

        if (name  == null || name.trim().isEmpty()  ||
            email == null || email.trim().isEmpty()  ||
            pass  == null || pass.trim().isEmpty()) {
            out.print("{\"status\":\"error\"," +
                      "\"message\":\"Name, email and password required\"}");
            return;
        }

        Connection        con = null;
        PreparedStatement ps  = null;

        try {
            con = DBConnection.getConnection();

            // Check email already exists
            String checkSQL = "SELECT COUNT(*) FROM users WHERE email = ?";
            ps = con.prepareStatement(checkSQL);
            ps.setString(1, email.trim());
            ResultSet rs = ps.executeQuery();
            rs.next();
            if (rs.getInt(1) > 0) {
                out.print("{\"status\":\"error\"," +
                          "\"message\":\"Email already registered!\"}");
                return;
            }
            ps.close();

            // Insert user
            String sql = "INSERT INTO users (fullname, email, phone, password) " +
                         "VALUES (?, ?, ?, ?)";
            ps = con.prepareStatement(sql);
            ps.setString(1, name.trim());
            ps.setString(2, email.trim());
            ps.setString(3, phone != null ? phone.trim() : "");
            ps.setString(4, pass);

            int rows = ps.executeUpdate();
            System.out.println("✅ User registered, rows: " + rows);

            out.print("{\"status\":\"success\"," +
                      "\"message\":\"Account created successfully!\"}");

        } catch (SQLException e) {
            System.out.println("❌ Register DB Error: " + e.getMessage());
            e.printStackTrace();
            out.print("{\"status\":\"error\"," +
                      "\"message\":\"DB Error: " + e.getMessage() + "\"}");
        } finally {
            try { if (ps  != null) ps.close();  } catch (Exception ignored) {}
            try { if (con != null) con.close(); } catch (Exception ignored) {}
        }
    }

    protected void doOptions(HttpServletRequest req,
                             HttpServletResponse res)
            throws ServletException, IOException {
        res.setHeader("Access-Control-Allow-Origin",  "*");
        res.setHeader("Access-Control-Allow-Methods", "POST,GET,OPTIONS");
        res.setStatus(200);
    }
}